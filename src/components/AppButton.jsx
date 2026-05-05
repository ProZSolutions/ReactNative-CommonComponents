// src/components/AppButton.jsx
import React from 'react';
import { StyleSheet, TouchableOpacity, ActivityIndicator, View, Platform } from 'react-native';
import { Text } from 'react-native-paper';
import { AppColors } from '../theme/theme';

/**
 * AppButton
 * Props:
 *  - label     (string)   required — button text
 *  - variant   (string)   'contained' | 'outlined' | 'text' | 'tonal'  (default: 'contained')
 *  - size      (string)   'sm' | 'md' | 'lg'  (default: 'md')
 *  - status    (string)   'primary' | 'success' | 'error' | 'warning' | 'info'  (default: 'primary')
 *  - fullWidth (bool)     stretch to parent width
 *  - onPress   (func)     tap handler
 *  - disabled  (bool)
 *  - loading   (bool)     shows ActivityIndicator instead of label
 *  - icon      (node)     React element shown left of label
 *  - style     (object)   extra TouchableOpacity style
 *
 * Examples:
 *  // Screenshot — "Login" button
 *  <AppButton label="Login" onPress={handleLogin} size="lg" fullWidth />
 *
 *  // "Forgot Password?" link style
 *  <AppButton label="Forgot Password?" variant="text" onPress={onForgot} />
 *
 *  // Error / destructive
 *  <AppButton label="Delete" status="error" onPress={onDelete} />
 *
 *  // Loading state
 *  <AppButton label="Saving…" loading />
 */
export function AppButton({
  label,
  variant = 'contained',
  size = 'md',
  status = 'primary',
  fullWidth = false,
  onPress,
  disabled = false,
  loading = false,
  icon,
  style,
}) {
  // ── Colour map by status ──────────────────────────────────────────────────
  const statusBase = {
    primary: AppColors.primary,
    success: AppColors.success,
    error:   AppColors.error,
    warning: AppColors.warning,
    info:    AppColors.info,
  }[status] ?? AppColors.primary;

  const statusLight = {
    primary: AppColors.primaryLight,
    success: AppColors.successLight,
    error:   AppColors.errorContainer,
    warning: AppColors.warningLight,
    info:    AppColors.infoLight,
  }[status] ?? AppColors.primaryLight;

  const isDisabled = disabled || loading;

  // ── Size map ──────────────────────────────────────────────────────────────
  const sizeMap = {
    sm: { height: 36, fontSize: 13, paddingH: 14, radius: 10 },
    md: { height: 46, fontSize: 15, paddingH: 20, radius: 12 },
    lg: { height: 54, fontSize: 16, paddingH: 24, radius: 12 },
  };
  const sz = sizeMap[size] ?? sizeMap.md;

  // ── Derived colours ───────────────────────────────────────────────────────
  const bgColor = isDisabled
    ? AppColors.neutral200
    : variant === 'contained' ? statusBase
    : variant === 'tonal'     ? statusLight
    : AppColors.transparent;

  const textColor = isDisabled
    ? AppColors.neutral400
    : variant === 'contained' ? AppColors.white
    : statusBase;

  const borderColor =
    variant === 'outlined' && !isDisabled ? statusBase : AppColors.transparent;

  // Subtle teal glow on primary contained only
  const shadowStyle =
    variant === 'contained' && !isDisabled && status === 'primary'
      ? styles.shadowPrimary
      : {};

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.82}
      accessibilityRole="button"
      style={[
        styles.base,
        {
          height:          sz.height,
          paddingHorizontal: sz.paddingH,
          backgroundColor: bgColor,
          borderRadius:    sz.radius,
          borderWidth:     variant === 'outlined' ? 1.5 : 0,
          borderColor,
        },
        shadowStyle,
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'contained' ? AppColors.white : statusBase}
        />
      ) : (
        <View style={styles.inner}>
          {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
          <Text
            style={[
              styles.label,
              { fontSize: sz.fontSize, color: textColor },
            ]}
          >
            {label}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
  },
  fullWidth: { width: '100%' },
  inner:     { flexDirection: 'row', alignItems: 'center' },
  iconWrap:  { marginRight: 8 },
  label: {
    fontWeight:    '600',
    letterSpacing: 0.5,
    textAlign:     'center',
  },
  shadowPrimary: Platform.select({
    ios: {
      shadowColor:   '#1A9E96',
      shadowOffset:  { width: 0, height: 4 },
      shadowOpacity: 0.30,
      shadowRadius:  10,
    },
    android: { elevation: 5 },
    default: {},
  }),
});
