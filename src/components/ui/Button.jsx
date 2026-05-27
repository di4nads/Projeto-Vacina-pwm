import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../styles/colors';

export default function Button({ variant, onPress, disabled, style, children }) {
  const isGhost = variant === 'ghost';
  const isSecondary = variant === 'secondary';
  const isSm = variant === 'sm';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[
        styles.base,
        isGhost && styles.ghost,
        isSecondary && styles.secondary,
        isSm && styles.sm,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          isGhost && styles.textGhost,
          isSecondary && styles.textSecondary,
          isSm && styles.textSm,
          disabled && styles.textDisabled,
        ]}
      >
        {children}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingVertical: 10,
  },
  secondary: {
    backgroundColor: COLORS.secondaryContainer,
  },
  sm: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  disabled: {
    opacity: 0.45,
  },
  text: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  textGhost: {
    color: COLORS.primary,
  },
  textSecondary: {
    color: COLORS.onSecondaryContainer,
  },
  textSm: {
    fontSize: 12,
  },
  textDisabled: {},
});
