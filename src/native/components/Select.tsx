import * as React from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { color, radius, shadow, space } from '../tokens';
import { Modal } from './Modal';
import { CheckMark, Chevron, Field, Typography, labelText, type NativeIcon } from './shared';

export interface SelectOption {
  value: string;
  label: string;
  supportingText?: string;
  disabled?: boolean;
}

export interface SelectProps {
  label?: React.ReactNode;
  required?: boolean;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;
  placeholder?: string;
  options: SelectOption[];
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  /** Default 'md' (44 high). */
  size?: 'sm' | 'md';
  icon?: NativeIcon;
  /** Title of the option sheet. Defaults to the label. */
  sheetTitle?: string;
  style?: StyleProp<ViewStyle>;
}

/** Choose one option from a list. Opens the options in a bottom sheet. */
export function Select({
  label, required, hint, error, disabled, placeholder = 'Select', options, value, defaultValue = null,
  onChange, size = 'md', icon: Icon, sheetTitle, style,
}: SelectProps) {
  const [inner, setInner] = React.useState<string | null>(defaultValue);
  const [open, setOpen] = React.useState(false);
  const current = value !== undefined ? value : inner;
  const selected = options.find((o) => o.value === current);
  const pick = (v: string) => { if (value === undefined) setInner(v); onChange?.(v); setOpen(false); };
  const px = size === 'sm' ? space[3] : space[4];

  return (
    <Field label={label} required={required} hint={hint} error={error} style={style}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={[labelText(label), selected?.label ?? placeholder].filter(Boolean).join(', ')}
        accessibilityHint="Opens the list of options"
        accessibilityState={{ disabled: !!disabled, expanded: open }}
        disabled={disabled}
        onPress={() => setOpen(true)}
        style={({ pressed }) => [
          {
            flexDirection: 'row', alignItems: 'center', gap: space[2], height: size === 'sm' ? 40 : 44, paddingHorizontal: px,
            borderWidth: 1, borderRadius: radius.md,
            borderColor: disabled ? color['border-disabled'] : error ? color['border-error_subtle'] : open ? color['border-brand'] : color['border-primary'],
            backgroundColor: disabled ? color['bg-disabled_subtle'] : pressed ? color['bg-primary_hover'] : color['bg-primary'],
          },
          shadow.xs,
        ]}
      >
        {Icon && <Icon size={20} color={color['fg-quaternary']} />}
        <Typography numberOfLines={1} style={{ flex: 1 }} weight={selected ? 'medium' : 'regular'}
          color={disabled ? 'text-disabled' : selected ? 'text-primary' : 'text-placeholder'}>
          {selected?.label ?? placeholder}
        </Typography>
        <Chevron tint={disabled ? color['fg-disabled_subtle'] : color['fg-quaternary']} />
      </Pressable>

      <Modal open={open} onClose={() => setOpen(false)} variant="sheet" title={sheetTitle ?? labelText(label)}>
        <View style={{ marginHorizontal: -space[2] }}>
          {options.map((o) => {
            const on = o.value === current;
            return (
              <Pressable
                key={o.value}
                accessibilityRole="radio"
                accessibilityState={{ selected: on, checked: on, disabled: !!o.disabled }}
                disabled={o.disabled}
                onPress={() => pick(o.value)}
                style={({ pressed }) => ({
                  flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: 48, paddingHorizontal: space[2], borderRadius: radius.md,
                  backgroundColor: on ? color['bg-active'] : pressed ? color['bg-primary_hover'] : 'transparent',
                })}
              >
                <View style={{ flex: 1, paddingVertical: space[2] }}>
                  <Typography weight="medium" color={o.disabled ? 'text-disabled' : 'text-primary'}>{o.label}</Typography>
                  {o.supportingText ? <Typography size="sm" color="text-tertiary">{o.supportingText}</Typography> : null}
                </View>
                {on && <CheckMark box={20} tint={color['fg-brand-primary']} />}
              </Pressable>
            );
          })}
        </View>
      </Modal>
    </Field>
  );
}
