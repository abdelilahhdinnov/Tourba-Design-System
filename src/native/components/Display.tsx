import * as React from 'react';
import { Image, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { color, radius, shadow, space, type ColorToken } from '../tokens';
import { CloseMark, Typography, type NativeIcon } from './shared';

export type BadgeColor = 'gray' | 'brand' | 'error' | 'warning' | 'success' | 'blue' | 'orange';
const tint = (c: BadgeColor, step: 50 | 200 | 500 | 700) => color[`utility-${c}-${step}` as ColorToken];

export interface BadgeProps {
  children: React.ReactNode;
  /** Default 'gray'. Status: success, warning, error. Categories: brand, blue, orange. */
  color?: BadgeColor;
  /** Default 'sm'. */
  size?: 'sm' | 'md' | 'lg';
  /** 'pill' (default) is fully round; 'badge' has small corners. */
  type?: 'pill' | 'badge';
  dot?: boolean;
  icon?: NativeIcon;
  style?: StyleProp<ViewStyle>;
}

/** Short status or category label. Never colour alone: the word carries the meaning. */
export function Badge({ children, color: c = 'gray', size = 'sm', type = 'pill', dot, icon: Icon, style }: BadgeProps) {
  const h = { sm: 22, md: 24, lg: 28 }[size];
  return (
    <View style={[{
      flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: space[1], height: h,
      paddingHorizontal: size === 'lg' ? space[3] : space[2], borderWidth: 1,
      borderRadius: type === 'pill' ? radius.full : radius.sm,
      backgroundColor: tint(c, 50), borderColor: tint(c, 200),
    }, style]}>
      {dot && <View style={{ width: 6, height: 6, borderRadius: radius.full, backgroundColor: tint(c, 500) }} />}
      {Icon && <Icon size={12} color={tint(c, 500)} />}
      <Typography size={size === 'sm' ? 'xs' : 'sm'} weight="medium" style={{ color: tint(c, 700) }} numberOfLines={1}>{children}</Typography>
    </View>
  );
}

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
const avatarPx: Record<AvatarSize, number> = { xs: 24, sm: 32, md: 40, lg: 48, xl: 56, '2xl': 64 };
const avatarText = { xs: 'xs', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl', '2xl': 'display-xs' } as const;

export interface AvatarProps {
  /** Image URL. Without one, the initials of `name` are shown. */
  src?: string;
  name?: string;
  initials?: string;
  /** Default 'md' (40). */
  size?: AvatarSize;
  status?: 'online' | 'offline';
  style?: StyleProp<ViewStyle>;
}

const initialsOf = (name = '') => name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

/** A person: photo or initials, with an optional online dot. */
export function Avatar({ src, name, initials, size = 'md', status, style }: AvatarProps) {
  const d = avatarPx[size];
  const dot = Math.max(8, Math.round(d / 4));
  return (
    <View accessibilityRole="image" accessibilityLabel={name} style={[{ width: d, height: d }, style]}>
      <View style={{
        width: d, height: d, borderRadius: radius.full, overflow: 'hidden', alignItems: 'center', justifyContent: 'center',
        backgroundColor: color['avatar-bg-neutral'], borderWidth: 0.5, borderColor: color['border-secondary_alt'],
      }}>
        {src
          ? <Image source={{ uri: src }} style={{ width: d, height: d }} />
          : <Typography size={avatarText[size]} weight="semibold" color="text-quaternary">{initials ?? initialsOf(name)}</Typography>}
      </View>
      {status && (
        <View style={{
          position: 'absolute', right: 0, bottom: 0, width: dot, height: dot, borderRadius: radius.full, borderWidth: 1.5,
          borderColor: color['bg-primary'], backgroundColor: status === 'online' ? color['fg-success-secondary'] : color['fg-disabled_subtle'],
        }} />
      )}
    </View>
  );
}

export interface CardProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Top-right: a badge or a small button. */
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  /** Makes the whole card pressable (opens a detail screen). */
  onPress?: () => void;
  accessibilityLabel?: string;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Group of related content on a white surface with a 16 corner. Padding 16 on phones. */
export function Card({ title, description, actions, footer, onPress, accessibilityLabel, children, style }: CardProps) {
  const body = (
    <>
      {(title != null || description != null || actions != null) && (
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: space[3] }}>
          <View style={{ flex: 1, gap: space[1] }}>
            {title != null && <Typography size="md" weight="semibold" accessibilityRole="header">{title}</Typography>}
            {description != null && <Typography size="sm" color="text-tertiary">{description}</Typography>}
          </View>
          {actions}
        </View>
      )}
      {children}
      {footer != null && <View style={{ borderTopWidth: 1, borderTopColor: color['border-secondary'], paddingTop: space[3] }}>{footer}</View>}
    </>
  );
  const box: ViewStyle = { backgroundColor: color['bg-primary'], borderWidth: 1, borderColor: color['border-secondary'], borderRadius: radius.lg, padding: space[4], gap: space[4], ...shadow.xs };
  if (!onPress) return <View style={[box, style]}>{body}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress}
      style={({ pressed }) => [box, pressed && { backgroundColor: color['bg-primary_hover'] }, style]}>
      {body}
    </Pressable>
  );
}

export type AlertTone = 'gray' | 'brand' | 'success' | 'warning' | 'error';
const toneFg: Record<AlertTone, ColorToken> = {
  gray: 'fg-quaternary', brand: 'fg-brand-primary', success: 'fg-success-secondary', warning: 'fg-warning-secondary', error: 'fg-error-secondary',
};

export interface AlertProps {
  /** Default 'gray'. */
  tone?: AlertTone;
  title: React.ReactNode;
  children?: React.ReactNode;
  icon?: NativeIcon;
  /** Links or small buttons under the text. */
  actions?: React.ReactNode;
  onDismiss?: () => void;
}

/** A message about the current screen: saved, needs attention, or failed. */
export function Alert({ tone = 'gray', title, children, icon: Icon, actions, onDismiss }: AlertProps) {
  const hue = tone === 'gray' ? 'gray' : tone;
  return (
    <View
      accessibilityRole={tone === 'error' || tone === 'warning' ? 'alert' : 'summary'}
      style={{ flexDirection: 'row', gap: space[3], padding: space[4], borderRadius: radius.lg, borderWidth: 1, borderColor: color['border-primary'], backgroundColor: color['bg-primary_alt'], ...shadow.xs }}
    >
      <View style={{ width: 32, height: 32, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', backgroundColor: color[`utility-${hue}-50` as ColorToken] }}>
        {Icon ? <Icon size={20} color={color[toneFg[tone]]} /> : <View style={{ width: 8, height: 8, borderRadius: radius.full, backgroundColor: color[toneFg[tone]] }} />}
      </View>
      <View style={{ flex: 1, gap: space[1], paddingTop: space[1] }}>
        <Typography size="sm" weight="semibold" color="text-secondary">{title}</Typography>
        {children != null && <Typography size="sm" color="text-tertiary">{children}</Typography>}
        {actions != null && <View style={{ flexDirection: 'row', gap: space[3], marginTop: space[2] }}>{actions}</View>}
      </View>
      {onDismiss && (
        <Pressable accessibilityRole="button" accessibilityLabel="Dismiss" onPress={onDismiss} hitSlop={12}
          style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
          <CloseMark size={12} />
        </Pressable>
      )}
    </View>
  );
}

export interface ProgressBarProps {
  /** 0 to 100. */
  value: number;
  /** Where the percentage goes. Default 'right'. */
  label?: 'right' | 'bottom' | 'none';
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** How far a task has got. */
export function ProgressBar({ value, label = 'right', accessibilityLabel, style }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  const text = <Typography size="sm" weight="medium" color="text-secondary">{v}%</Typography>;
  return (
    <View
      accessibilityRole="progressbar" accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: v }}
      style={[{ flexDirection: label === 'right' ? 'row' : 'column', alignItems: label === 'right' ? 'center' : 'flex-end', gap: space[3] }, style]}
    >
      <View style={{ height: 8, borderRadius: radius.full, backgroundColor: color['bg-quaternary'], overflow: 'hidden', flex: label === 'right' ? 1 : undefined, alignSelf: label === 'right' ? 'center' : 'stretch' }}>
        <View style={{ width: `${v}%`, height: 8, borderRadius: radius.full, backgroundColor: color['fg-brand-primary'] }} />
      </View>
      {label !== 'none' && text}
    </View>
  );
}

export interface ButtonGroupItem { value: string; label: string; icon?: NativeIcon; disabled?: boolean }

export interface ButtonGroupProps {
  items: ButtonGroupItem[];
  value?: string | null;
  onChange?: (value: string) => void;
  /** Stretch to the full width with equal segments (default true on phones). */
  fullWidth?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Segmented control: switch between views or filters of the same content. */
export function ButtonGroup({ items, value, onChange, fullWidth = true, accessibilityLabel, style }: ButtonGroupProps) {
  return (
    <View
      accessibilityRole="tablist" accessibilityLabel={accessibilityLabel}
      style={[{ flexDirection: 'row', alignSelf: fullWidth ? 'stretch' : 'flex-start', borderWidth: 1, borderColor: color['border-primary'], borderRadius: radius.md, overflow: 'hidden', backgroundColor: color['bg-primary'] }, style]}
    >
      {items.map((it, i) => {
        const on = it.value === value;
        const Icon = it.icon;
        return (
          <Pressable
            key={it.value}
            accessibilityRole="tab" accessibilityState={{ selected: on, disabled: !!it.disabled }}
            disabled={it.disabled}
            onPress={() => onChange?.(it.value)}
            style={({ pressed }) => ({
              flex: fullWidth ? 1 : undefined, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2],
              height: 40, paddingHorizontal: space[4],
              borderLeftWidth: i === 0 ? 0 : 1, borderLeftColor: color['border-primary'],
              backgroundColor: on ? color['bg-active'] : pressed ? color['bg-primary_hover'] : 'transparent',
            })}
          >
            {Icon && <Icon size={20} color={on ? color['fg-secondary'] : color['fg-quaternary']} />}
            <Typography size="sm" weight="semibold" color={it.disabled ? 'text-disabled' : on ? 'text-secondary_hover' : 'text-secondary'} numberOfLines={1}>{it.label}</Typography>
          </Pressable>
        );
      })}
    </View>
  );
}

export interface TabsProps {
  items: { id: string; label: string; badge?: React.ReactNode }[];
  value: string;
  onChange: (id: string) => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/** Underlined tabs for sections of one screen. Keep to two to four short labels. */
export function Tabs({ items, value, onChange, accessibilityLabel, style }: TabsProps) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel}
      style={[{ flexDirection: 'row', gap: space[4], borderBottomWidth: 1, borderBottomColor: color['border-secondary'] }, style]}>
      {items.map((t) => {
        const on = t.id === value;
        return (
          <Pressable
            key={t.id}
            accessibilityRole="tab" accessibilityState={{ selected: on }}
            onPress={() => onChange(t.id)}
            style={{ flexDirection: 'row', alignItems: 'center', gap: space[2], height: 44, marginBottom: -1, borderBottomWidth: 2, borderBottomColor: on ? color['fg-brand-primary'] : 'transparent' }}
          >
            <Typography size="sm" weight="semibold" color={on ? 'text-brand-secondary' : 'text-quaternary'}>{t.label}</Typography>
            {t.badge != null && <Badge size="sm" color={on ? 'brand' : 'gray'} style={{ alignSelf: 'center' }}>{t.badge}</Badge>}
          </Pressable>
        );
      })}
    </View>
  );
}
