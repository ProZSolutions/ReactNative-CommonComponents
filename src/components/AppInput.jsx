// src/components/AppInput.jsx
import React, { useState } from 'react';
import {
  StyleSheet, View, TextInput as RNInput,
  TouchableOpacity, Platform, Text,
} from 'react-native';
import { AppColors } from '../theme/theme';

/**
 * AppInput
 * Props:
 *  - label           (string)  label above the field (matches screenshot)
 *  - value           (string)
 *  - onChangeText    (func)
 *  - placeholder     (string)
 *  - secureTextEntry (bool)    shows SHOW / HIDE toggle automatically
 *  - keyboardType    (string)  'default' | 'email-address' | 'numeric' …
 *  - returnKeyType   (string)
 *  - error           (string)  red helper text below
 *  - hint            (string)  grey helper text below
 *  - disabled        (bool)
 *  - multiline       (bool)
 *  - numberOfLines   (number)
 *  - maxLength       (number)
 *  - showCharCount   (bool)    display x / maxLength counter
 *  - left            (node)    element rendered left inside box
 *  - right           (node)    element rendered right inside box (overrides show/hide)
 *  - containerStyle  (object)  wraps the whole component
 *  - style           (object)  RNInput text style override
 *  - ...rest         forwarded to RNInput (onBlur, onFocus, autoCapitalize …)
 *
 * Examples:
 *  // Screenshot 2 — Employee ID
 *  <AppInput label="Employee ID" value={id} onChangeText={setId}
 *    placeholder="Enter your Employee ID" />
 *
 *  // Screenshot 2 — Password
 *  <AppInput label="Password" value={pw} onChangeText={setPw}
 *    placeholder="••••••••" secureTextEntry />
 *
 *  // With validation error
 *  <AppInput label="Full Name" value={name} onChangeText={setName}
 *    error="Name is required" />
 *
 *  // Multiline
 *  <AppInput label="Notes" value={notes} onChangeText={setNotes}
 *    multiline numberOfLines={4} showCharCount maxLength={200} />
 */
export function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType    = 'default',
  returnKeyType,
  error,
  hint,
  disabled   = false,
  multiline  = false,
  numberOfLines = 1,
  maxLength,
  showCharCount = false,
  left,
  right,
  containerStyle,
  style,
  ...rest
}) {
  const [focused,    setFocused]    = useState(false);
  const [pwVisible,  setPwVisible]  = useState(false);

  const borderColor = error
    ? AppColors.error
    : focused
    ? AppColors.primary
    : AppColors.border;

  const labelColor = error
    ? AppColors.error
    : focused
    ? AppColors.primary
    : AppColors.textSecondary;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {/* Label above the box — matches screenshot exactly */}
      {label ? (
        <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      ) : null}

      <View
        style={[
          styles.box,
          {
            borderColor,
            backgroundColor: disabled ? AppColors.neutral100 : AppColors.surface,
          },
        ]}
      >
        {left ? <View style={styles.sideIcon}>{left}</View> : null}

        <RNInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={AppColors.neutral400}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          secureTextEntry={secureTextEntry && !pwVisible}
          editable={!disabled}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
          maxLength={maxLength}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            styles.input,
            multiline && {
              minHeight:        numberOfLines * 22,
              textAlignVertical:'top',
              paddingTop:       Platform.OS === 'ios' ? 14 : 10,
            },
            style,
          ]}
          {...rest}
        />

        {/* Right slot: show/hide toggle OR custom right node */}
        {secureTextEntry && !right ? (
          <TouchableOpacity
            onPress={() => setPwVisible(v => !v)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.sideIcon}
          >
            <Text style={styles.showHide}>
              {pwVisible ? 'HIDE' : 'SHOW'}
            </Text>
          </TouchableOpacity>
        ) : right ? (
          <View style={styles.sideIcon}>{right}</View>
        ) : null}
      </View>

      {/* Helper row */}
      <View style={styles.helperRow}>
        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : hint ? (
          <Text style={styles.hintText}>{hint}</Text>
        ) : (
          <View />
        )}
        {showCharCount && maxLength != null ? (
          <Text style={styles.counter}>
            {(value ?? '').length}/{maxLength}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  label: {
    fontSize:      12,
    fontWeight:    '500',
    letterSpacing: 0.2,
    marginBottom:  6,
    marginLeft:    2,
  },
  box: {
    flexDirection: 'row',
    alignItems:    'center',
    borderWidth:   1.5,
    borderRadius:  10,
    paddingHorizontal: 14,
    minHeight:     40,
    // subtle card shadow matching screenshots
    ...Platform.select({
      ios: {
        shadowColor:   '#000',
        shadowOffset:  { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius:  4,
      },
      android: { elevation: 1 },
    }),
  },
  input: {
    flex:          1,
    fontSize:      12,
    fontWeight:    '400',
    color:         '#1A1D23',
    letterSpacing: 0.1,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
  },
  sideIcon:  { marginHorizontal: 4 },
  showHide: {
    fontSize:      11,
    fontWeight:    '600',
    color:         '#1A9E96',
    letterSpacing: 0.6,
  },
  helperRow: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    marginTop:      4,
    paddingHorizontal: 2,
  },
  errorText: { fontSize: 12, color: '#DC2626', flex: 1 },
  hintText:  { fontSize: 12, color: '#9CA3AF', flex: 1 },
  counter:   { fontSize: 11, color: '#9CA3AF' },
});
