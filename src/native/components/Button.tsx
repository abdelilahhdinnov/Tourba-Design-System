import * as React from 'react';
import { ActivityIndicator, Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { color, radius, shadow, space } from '../tokens';
import { Typography, type NativeIcon } from './shared';

export type ButtonHierarchy = 'primary' | 'secondary' | 'tertiary' | 'link-color' | 'link-gray';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends Omit<PressableProps, 'children' | 'style'> {
  /** Default 'primary'. Use one primary button per screen. */
  hierarchy?: ButtonHierarchy;
  /** Default 'md' (40 high). Use 'lg' or 'xl' for the main action at the bottom of a screen. */
  size?: ButtonSize;
  destructive?: boolean;
  iconLeading?: NativeIcon;
  iconTrailing?: NativeIcon;
  /** Shows a spinner and blocks presses. */
  loading?: boolean;
  fullWidth?: boolean;
  /** For an icon-only button: the label read by screen readers. */
  accessibilityLabel?: string;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const sizes = {
  sm: { height: 36, px: space[3], gap: space[1], text: 'sm' as const },
  md: { height: 40, px: space[4], gap: space[1], text: 'sm' as const },
  lg: { height: 44, px: space[4], gap: space[2], text: 'md' as const },
  xl: { height: 48, px: space[4], gap: space[2], text: 'md' as const },
};

function look(h: ButtonHierarchy, destructive: boolean, pressed: boolean, disabled: boolean) {
  const link = h === 'link-color' || h === 'link-gray';
  if (disabled) {
    return {
      bg: h === 'primary' ? color['bg-disabled'] : h === 'secondary' ? color['bg-primary'] : 'transparent',
      border: h === 'primary' || h === 'secondary' ? color['border-disabled_subtle'] : undefined,
      text: color['fg-disabled'], icon: color['fg-disabled_subtle'], shadow: !link && h !== 'tertiary',
    };
  }
  if (destructive) {
    switch (h) {
      case 'primary': return { bg: pressed ? color['bg-error-solid_hover'] : color['bg-error-solid'], text: color['text-white'], icon: color['text-white'], shadow: true };
      case 'secondary': return { bg: pressed ? color['bg-error-primary'] : color['bg-primary'], border: color['border-error_subtle'], text: pressed ? color['text-error-primary_hover'] : color['text-error-primary'], icon: color['fg-error-secondary'], shadow: true };
      case 'tertiary': return { bg: pressed ? color['bg-error-primary'] : 'transparent', text: color['text-error-primary'], icon: color['fg-error-secondary'] };
      default: return { bg: 'transparent', text: pressed ? color['text-error-primary_hover'] : color['text-error-primary'], icon: color['text-error-primary'] };
    }
  }
  switch (h) {
    case 'primary': return { bg: pressed ? color['button-primary-bg_hover'] : color['button-primary-bg'], text: color['text-white'], icon: color['text-white'], shadow: true };
    case 'secondary': return { bg: pressed ? color['bg-primary_hover'] : color['bg-primary'], border: color['border-primary'], text: pressed ? color['text-secondary_hover'] : color['text-secondary'], icon: pressed ? color['fg-quaternary_hover'] : color['fg-quaternary'], shadow: true };
    case 'tertiary': return { bg: pressed ? color['bg-primary_hover'] : 'transparent', text: pressed ? color['text-tertiary_hover'] : color['text-tertiary'], icon: color['fg-quaternary'] };
    case 'link-color': return { bg: 'transparent', text: pressed ? color['button-primary-bg_hover'] : color['button-primary-bg'], icon: color['button-primary-bg'] };
    default: return { bg: 'transparent', text: pressed ? color['text-tertiary_hover'] : color['text-tertiary'], icon: color['fg-quaternary'] };
  }
}

/** The Tourba button for React Native. Same hierarchies, sizes and colours as the web Button. */
export function Button({
  hierarchy = 'primary', size = 'md', destructive = false, iconLeading: Leading, iconTrailing: Trailing,
  loading = false, fullWidth, disabled, children, style, accessibilityLabel, ...rest
}: ButtonProps) {
  const s = sizes[size];
  const link = hierarchy === 'link-color' || hierarchy === 'link-gray';
  const off = !!disabled || loading;
  const iconOnly = children == null && !!(Leading || Trailing);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: off, busy: loading }}
      disabled={off}
      hitSlop={link || s.height < 44 ? { top: (44 - (link ? 20 : s.height)) / 2, bottom: (44 - (link ? 20 : s.height)) / 2 } : undefined}
      style={({ pressed }) => {
        const l = look(hierarchy, destructive, pressed, !!disabled);
        return [
          {
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: s.gap,
            alignSelf: fullWidth ? 'stretch' : 'flex-start',
            backgroundColor: l.bg, borderRadius: radius.md,
          } as ViewStyle,
          !link && { height: s.height, paddingHorizontal: iconOnly ? 0 : s.px, width: iconOnly ? s.height : undefined },
          l.border ? { borderWidth: 1, borderColor: l.border } : null,
          l.shadow ? shadow.xs : null,
          style,
        ];
      }}
      {...rest}
    >
      {({ pressed }) => {
        const l = look(hierarchy, destructive, pressed, !!disabled);
        return (
          <>
            {loading ? <ActivityIndicator size="small" color={l.text} /> : Leading ? <Leading size={20} color={l.icon} /> : null}
            {children != null && (
              typeof children === 'string'
                ? <Typography size={s.text} weight="semibold" style={{ color: l.text }} numberOfLines={1}>{children}</Typography>
                : <View>{children}</View>
            )}
            {Trailing && !loading ? <Trailing size={20} color={l.icon} /> : null}
          </>
        );
      }}
    </Pressable>
  );
}
