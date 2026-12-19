import * as React from 'react';
import { TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';
import { color, radius, shadow, space } from '../tokens';
import { font } from '../font';
import { Field, Typography, labelText, type NativeIcon } from './shared';

export interface InputProps extends Omit<TextInputProps, 'style' | 'editable'> {
  label?: React.ReactNode;
  required?: boolean;
  hint?: React.ReactNode;
  /** Shown instead of the hint, with a red border. */
  error?: React.ReactNode;
  disabled?: boolean;
  /** Default 'md' (44 high). */
  size?: 'sm' | 'md';
  icon?: NativeIcon;
  /** Fixed text before the value, such as '+234' or 'https://'. */
  leadingText?: string;
  /** Anything after the value, such as a unit or a button. */
  trailing?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  inputStyle?: TextInputProps['style'];
}

/** Text field for React Native. Pass multiline for a text area. */
export const Input = React.forwardRef<TextInput, InputProps>(function Input(
  { label, required, hint, error, disabled, size = 'md', icon: Icon, leadingText, trailing, multiline, style, inputStyle, onFocus, onBlur, accessibilityLabel, ...rest },
  ref,
) {
  const [focused, setFocused] = React.useState(false);
  const borderColor = disabled ? color['border-disabled'] : error ? (focused ? color['border-error'] : color['border-error_subtle']) : focused ? color['border-brand'] : color['border-primary'];
  const height = size === 'sm' ? 40 : 44;
  const px = size === 'sm' ? space[3] : space[4];
  return (
    <Field label={label} required={required} hint={hint} error={error} style={style}>
      <View
        style={[
          {
            flexDirection: 'row', alignItems: multiline ? 'flex-start' : 'center', minHeight: multiline ? 128 : height,
            borderWidth: 1, borderColor, borderRadius: radius.md,
            backgroundColor: disabled ? color['bg-disabled_subtle'] : color['bg-primary'],
          },
          shadow.xs,
        ]}
      >
        {leadingText != null && (
          <View style={{ alignSelf: 'stretch', justifyContent: 'center', paddingHorizontal: px, borderRightWidth: 1, borderRightColor: color['border-primary'] }}>
            <Typography color="text-tertiary">{leadingText}</Typography>
          </View>
        )}
        {Icon && <View style={{ paddingLeft: px, paddingTop: multiline ? space[3] : 0 }}><Icon size={20} color={color['fg-quaternary']} /></View>}
        <TextInput
          ref={ref}
          editable={!disabled}
          multiline={multiline}
          placeholderTextColor={color['text-placeholder']}
          accessibilityLabel={accessibilityLabel ?? labelText(label)}
          accessibilityState={{ disabled: !!disabled }}
          onFocus={(e) => { setFocused(true); onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
          style={[
            font('md'),
            {
              flex: 1, color: disabled ? color['text-disabled'] : color['text-primary'],
              paddingHorizontal: Icon ? space[2] : px, paddingVertical: multiline ? space[3] : 0,
              textAlignVertical: multiline ? 'top' : 'center',
            },
            inputStyle,
          ]}
          {...rest}
        />
        {trailing != null && <View style={{ paddingRight: px }}>{trailing}</View>}
      </View>
    </Field>
  );
});
