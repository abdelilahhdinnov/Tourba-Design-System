// @tourba/design-system/native — Tourba tokens for React Native.
// No React, CSS or DOM code: safe to import in any React Native or Expo app.
import { text, type TextToken } from './tokens';

export * from './tokens';

/**
 * Inter font family names, one per weight. On Android a custom font needs one file per
 * weight, so pick the weight with fontFamily rather than fontWeight.
 * These are the names @expo-google-fonts/inter registers:
 *   useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold })
 * Loading the files under other names? Register them with these names instead.
 */
export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;
export type FontWeightToken = keyof typeof fontFamily;

/**
 * A complete text style: size, line height, letter spacing and weight.
 *   <Text style={[font('md', 'medium'), { color: color['text-secondary'] }]}>Label</Text>
 * Display sizes default to semibold, the rest to regular, as in Figma.
 */
export function font(size: TextToken, weight?: FontWeightToken) {
  const w = weight ?? (size.startsWith('display') ? 'semibold' : 'regular');
  return { ...text[size], fontFamily: fontFamily[w] };
}
