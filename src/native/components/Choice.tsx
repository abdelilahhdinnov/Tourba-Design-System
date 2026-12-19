import * as React from 'react';
import { Animated, Easing, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { color, motion, radius, shadow, space } from '../tokens';
import { CheckMark, Typography, labelText } from './shared';

interface ChoiceBase {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  disabled?: boolean;
  /** Default 'sm' (16 box); 'md' is 20. */
  size?: 'sm' | 'md';
  style?: StyleProp<ViewStyle>;
}

function Row({ control, label, hint, size, style }: { control: React.ReactNode; label?: React.ReactNode; hint?: React.ReactNode; size: 'sm' | 'md'; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'flex-start', gap: size === 'sm' ? space[2] : space[3] }, style]}>
      <View style={{ paddingTop: size === 'sm' ? 2 : 2 }}>{control}</View>
      {(label != null || hint != null) && (
        <View style={{ flex: 1 }}>
          {label != null && <Typography size={size === 'sm' ? 'sm' : 'md'} weight="medium" color="text-secondary">{label}</Typography>}
          {hint != null && <Typography size={size === 'sm' ? 'sm' : 'md'} color="text-tertiary">{hint}</Typography>}
        </View>
      )}
    </View>
  );
}

export interface CheckboxProps extends ChoiceBase {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** Some, not all, children are checked. */
  indeterminate?: boolean;
}

/** Checkbox with optional label and hint. The whole row is pressable. */
export function Checkbox({ checked, onChange, indeterminate, label, hint, disabled, size = 'sm', style }: CheckboxProps) {
  const box = size === 'sm' ? 16 : 20;
  const on = checked || indeterminate;
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={labelText(label)}
      accessibilityState={{ checked: indeterminate ? 'mixed' : checked, disabled: !!disabled }}
      aria-checked={indeterminate ? 'mixed' : checked}
      disabled={disabled}
      onPress={() => onChange?.(!checked)}
      hitSlop={8}
      style={style}
    >
      <Row size={size} label={label} hint={hint} control={
        <View style={{
          width: box, height: box, borderRadius: radius.sm, borderWidth: 1, alignItems: 'center', justifyContent: 'center',
          borderColor: disabled ? color['border-disabled'] : on ? color['bg-brand-solid'] : color['border-primary'],
          backgroundColor: disabled ? color['bg-disabled_subtle'] : on ? color['bg-brand-solid'] : color['bg-primary'],
        }}>
          {indeterminate
            ? <View style={{ width: box * 0.5, height: 2, borderRadius: 1, backgroundColor: disabled ? color['fg-disabled_subtle'] : color['fg-white'] }} />
            : checked ? <CheckMark box={box} tint={disabled ? color['fg-disabled_subtle'] : color['fg-white']} /> : null}
        </View>
      } />
    </Pressable>
  );
}

export interface RadioOption { value: string; label: React.ReactNode; hint?: React.ReactNode; disabled?: boolean }

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string | null;
  onChange?: (value: string) => void;
  /** Read by screen readers as the group name. */
  accessibilityLabel?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** One choice from a short list, shown as radio buttons. For long lists use Select. */
export function RadioGroup({ options, value, onChange, accessibilityLabel, size = 'sm', disabled, style }: RadioGroupProps) {
  const d = size === 'sm' ? 16 : 20;
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={[{ gap: size === 'sm' ? space[3] : space[4] }, style]}>
      {options.map((o) => {
        const on = o.value === value, off = disabled || o.disabled;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityLabel={labelText(o.label)}
            accessibilityState={{ checked: on, disabled: !!off }}
            aria-checked={on}
            disabled={off}
            onPress={() => onChange?.(o.value)}
            hitSlop={6}
          >
            <Row size={size} label={o.label} hint={o.hint} control={
              <View style={{
                width: d, height: d, borderRadius: radius.full, borderWidth: 1, alignItems: 'center', justifyContent: 'center',
                borderColor: off ? color['border-disabled'] : on ? color['bg-brand-solid'] : color['border-primary'],
                backgroundColor: off ? color['bg-disabled_subtle'] : on ? color['bg-brand-solid'] : color['bg-primary'],
              }}>
                {on && <View style={{ width: d * 0.375, height: d * 0.375, borderRadius: radius.full, backgroundColor: off ? color['fg-disabled_subtle'] : color['fg-white'] }} />}
              </View>
            } />
          </Pressable>
        );
      })}
    </View>
  );
}

export interface ToggleProps extends ChoiceBase {
  value: boolean;
  onValueChange?: (value: boolean) => void;
}

/** On/off switch for settings that apply at once. */
export function Toggle({ value, onValueChange, label, hint, disabled, size = 'sm', style }: ToggleProps) {
  const w = size === 'sm' ? 36 : 44, h = size === 'sm' ? 20 : 24, k = h - 4;
  const x = React.useRef(new Animated.Value(value ? 1 : 0)).current;
  React.useEffect(() => {
    Animated.timing(x, { toValue: value ? 1 : 0, duration: motion.duration.base, easing: Easing.bezier(...motion.easing), useNativeDriver: true }).start();
  }, [value, x]);
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={labelText(label)}
      accessibilityState={{ checked: value, disabled: !!disabled }}
      aria-checked={value}
      disabled={disabled}
      onPress={() => onValueChange?.(!value)}
      hitSlop={8}
      style={style}
    >
      <Row size={size} label={label} hint={hint} control={
        <View style={{
          width: w, height: h, borderRadius: radius.full, padding: 2, marginTop: -2,
          backgroundColor: disabled ? color['bg-disabled'] : value ? color['bg-brand-solid'] : color['bg-tertiary'],
        }}>
          <Animated.View style={[
            { width: k, height: k, borderRadius: radius.full, backgroundColor: color['bg-primary'] },
            shadow.sm,
            { transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: [0, w - k - 4] }) }] },
          ]} />
        </View>
      } />
    </Pressable>
  );
}
