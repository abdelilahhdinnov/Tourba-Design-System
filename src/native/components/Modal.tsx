import * as React from 'react';
import { Modal as RNModal, Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { color, radius, shadow, space } from '../tokens';
import { CloseMark, Typography } from './shared';

export interface ModalProps {
  open: boolean;
  /** Called on the backdrop, the close button and Android's back button. */
  onClose: () => void;
  /** 'sheet' slides up from the bottom (default, best on phones); 'dialog' is centred. */
  variant?: 'sheet' | 'dialog';
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons, stacked full width. Put the main action first. */
  footer?: React.ReactNode;
  /** Hide the × button (the backdrop and back button still close). */
  hideClose?: boolean;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/** Bottom sheet or centred dialog. Confirmations, pickers and short forms. */
export function Modal({ open, onClose, variant = 'sheet', title, description, footer, hideClose, children, style }: ModalProps) {
  const sheet = variant === 'sheet';
  return (
    <RNModal visible={open} transparent animationType={sheet ? 'slide' : 'fade'} onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: sheet ? 'flex-end' : 'center', padding: sheet ? 0 : space[4] }}>
        <Pressable
          accessibilityRole="button" accessibilityLabel="Close"
          onPress={onClose}
          style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: color['bg-overlay'], opacity: 0.7 }}
        />
        <View
          accessibilityViewIsModal
          style={[
            {
              backgroundColor: color['bg-primary'], gap: space[4], maxHeight: '90%',
              paddingHorizontal: space[4], paddingTop: space[6], paddingBottom: sheet ? space[8] : space[6],
              borderRadius: radius.xl, alignSelf: 'center', width: '100%', maxWidth: sheet ? undefined : 400,
            },
            sheet && { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
            shadow.xl,
            style,
          ]}
        >
          {sheet && <View style={{ position: 'absolute', top: space[2], alignSelf: 'center', width: 36, height: 4, borderRadius: radius.full, backgroundColor: color['bg-quaternary'] }} />}
          {(title != null || description != null) && (
            <View style={{ gap: space[1], paddingRight: hideClose ? 0 : space[8] }}>
              {title != null && <Typography size="lg" weight="semibold" accessibilityRole="header">{title}</Typography>}
              {description != null && <Typography size="sm" color="text-tertiary">{description}</Typography>}
            </View>
          )}
          {!hideClose && (
            <Pressable
              accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} hitSlop={8}
              style={({ pressed }) => ({ position: 'absolute', top: space[4], right: space[3], width: 36, height: 36, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? color['bg-primary_hover'] : 'transparent' })}
            >
              <CloseMark size={14} />
            </Pressable>
          )}
          {children != null && <ScrollView bounces={false} style={{ flexGrow: 0 }}>{children}</ScrollView>}
          {footer != null && <View style={{ gap: space[3] }}>{footer}</View>}
        </View>
      </View>
    </RNModal>
  );
}
