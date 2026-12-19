import * as React from 'react';
import { Text, View, type StyleProp, type TextProps, type ViewStyle } from 'react-native';
import { color, space, type ColorToken, type TextToken } from '../tokens';
import { font, type FontWeightToken } from '../font';

/**
 * An icon component from any React Native icon set that takes size and color,
 * such as lucide-react-native or a react-native-svg icon. Icons are not bundled.
 */
export type NativeIcon = React.ComponentType<{ size?: number; color?: string }>;

export interface TypographyProps extends TextProps {
  /** Type size, as in Figma: 'md', 'sm', 'display-xs' ... Default 'md'. */
  size?: TextToken;
  /** Default: semibold for display sizes, regular otherwise. */
  weight?: FontWeightToken;
  /** Colour token. Default 'text-primary'. */
  color?: ColorToken;
}

/** Text in Tourba type: Inter at a token size, weight and colour. */
export function Typography({ size = 'md', weight, color: c = 'text-primary', style, ...rest }: TypographyProps) {
  return <Text style={[font(size, weight), { color: color[c] }, style]} {...rest} />;
}

/** A chevron drawn with borders, so components need no icon library. */
export function Chevron({ direction = 'down', size = 8, tint = color['fg-quaternary'] }: { direction?: 'down' | 'up' | 'right'; size?: number; tint?: string }) {
  const rotate = { down: '45deg', up: '-135deg', right: '-45deg' }[direction];
  return (
    <View
      style={{
        width: size, height: size, borderRightWidth: 1.5, borderBottomWidth: 1.5, borderColor: tint,
        transform: [{ rotate }], marginTop: direction === 'down' ? -size / 2 : direction === 'up' ? size / 2 : 0,
      }}
    />
  );
}

/** A check mark drawn with borders, sized for a box of `box` dp. */
export function CheckMark({ box, tint = color['fg-white'] }: { box: number; tint?: string }) {
  return (
    <View
      style={{
        width: box * 0.3, height: box * 0.55, borderRightWidth: 2, borderBottomWidth: 2, borderColor: tint,
        transform: [{ rotate: '45deg' }], marginTop: -box * 0.12,
      }}
    />
  );
}

/** An × drawn with two bars. */
export function CloseMark({ size = 12, tint = color['fg-quaternary'] }: { size?: number; tint?: string }) {
  const bar: ViewStyle = { position: 'absolute', width: size * 1.2, height: 1.5, backgroundColor: tint, borderRadius: 1 };
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={[bar, { transform: [{ rotate: '45deg' }] }]} />
      <View style={[bar, { transform: [{ rotate: '-45deg' }] }]} />
    </View>
  );
}

export interface FieldProps {
  label?: React.ReactNode;
  required?: boolean;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/** Label, control, then hint or error: the frame around every form control. */
export function Field({ label, required, hint, error, style, children }: FieldProps) {
  return (
    <View style={[{ gap: space[2] }, style]}>
      {label != null && (
        <Typography size="sm" weight="medium" color="text-secondary">
          {label}
          {required && <Typography size="sm" weight="medium" color="text-brand-tertiary"> *</Typography>}
        </Typography>
      )}
      {children}
      {error != null ? (
        <Typography size="sm" color="text-error-primary" accessibilityLiveRegion="polite">{error}</Typography>
      ) : hint != null ? (
        <Typography size="sm" color="text-tertiary">{hint}</Typography>
      ) : null}
    </View>
  );
}

/** Plain text for accessibility labels when a label is a string. */
export const labelText = (n: React.ReactNode) => (typeof n === 'string' ? n : undefined);
