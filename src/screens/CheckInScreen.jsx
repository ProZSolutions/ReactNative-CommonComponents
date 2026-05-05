// src/screens/CheckInScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';
import { AppAvatar }   from '../components/AppAvatar';
import { AppBadge }    from '../components/AppBadge';
import { AppCard }     from '../components/AppCard';
import { AppListItem } from '../components/AppListItem';
import { AppButton }   from '../components/AppButton';
import { AppColors }   from '../theme/theme';

// ── Static data — replace with API / props as needed ─────────────────────────
const USER = {
  name:   'Rajan Kumar',
  role:   'QC Inspector',
  id:     '500445',
  initials: 'RK',
};

const SHIFT = {
  date:  'Mon, 24 Mar 2026',
  time:  '06:15 AM',
  label: '✓ Morning',
};

const LINES = [
  { id: 1, title: 'Line 1', description: '17254 · M&S Polo',        badge: 'Green',  color: AppColors.lineGreen  },
  { id: 2, title: 'Line 2', description: '18235 · Nike T-Shirt',     badge: 'Blue',   color: AppColors.lineBlue   },
  { id: 3, title: 'Line 3', description: '19257 · Adidas Hoodie',    badge: 'Red',    color: AppColors.lineRed    },
  { id: 4, title: 'Line 4', description: '20268 · Puma Track Pants', badge: 'Black',  color: AppColors.lineBlack  },
  { id: 5, title: 'Line 5', description: '21099 · Zara Jacket',      badge: 'Orange', color: AppColors.lineOrange },
];

export default function CheckInScreen({ navigation }) {
  const [selectedLine, setSelectedLine] = useState(null);

  const handleConfirm = () => {
    if (!selectedLine) return;
    // navigation.navigate('QCDashboard', { lineId: selectedLine });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={AppColors.primary} />

       <View style={styles.header}>
         <View style={styles.headerTop}>
          <View style={styles.headerLeft}>
          <Text style={styles.welcome}>Welcome,</Text>
            <Text style={styles.userName}>{USER.name}</Text>

            {/* Role · ID pill */}
            <AppBadge
              label={`Role: ${USER.role} · ID: ${USER.id}`}
              color={AppColors.primaryContainer}
              variant="ghost"
              style={styles.rolePill}
            />
          </View>

          <AppAvatar
            type="text"
            label={USER.initials}
            size={48}
            color={AppColors.initial}
          />
        </View>

         

        {/* Auto-Detected Shift card */}
        <AppCard
          style={styles.shiftCard}
          elevation={0}
        >
          <View style={styles.shiftRow}>
            <Text style={styles.shiftKey}>Auto-Detected Shift</Text>
            <AppBadge
              label={SHIFT.label}
              color={AppColors.primary}
              variant="ghost"
              style={{marginTop:10}}
              size={13}
            />
          </View>
        </AppCard>
      </View>

      {/* ── White Body ─────────────────────────────────────────────────── */}
      <View style={styles.body}>
        {/* Section heading */}
        <Text style={styles.sectionTitle}>Select Your Line</Text>
        <Text style={styles.sectionSubtitle}>Choose the production line to work on</Text>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        >
          {LINES.map(line => (
            <AppListItem
              key={line.id}
              index={line.id}
              title={line.title}
              description={line.description}
              rightLabel={line.badge}
              rightLabelColor={line.color}
              selected={selectedLine === line.id}
              onPress={() => setSelectedLine(line.id)}
            />
          ))}

          {/* Bottom spacing so last item clears the sticky button */}
          <View style={{ height: 90 }} />
        </ScrollView>
      </View>

      {/* ── Sticky Confirm Button ──────────────────────────────────────── */}
      <View style={styles.footer}>
        <AppButton
          label="Confirm Line"
          size="lg"
          fullWidth
          disabled={!selectedLine}
          onPress={handleConfirm}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex:            1,
    backgroundColor: AppColors.primary,
  },

  // ── Header ──────────────────────────────────────────────────────────────
  header: {
    backgroundColor: AppColors.primary,
    paddingHorizontal: 20,
    paddingTop:      Platform.OS === 'android' ? 14 : 8,
    paddingBottom:   28,
  },
  headerTop: {
    flexDirection:  'row',
    alignItems:     'flex-start',
    justifyContent: 'space-between',
    marginBottom:   12,
  },
  headerLeft: { flex: 1, marginRight: 12 },
  userName: {
    fontSize:      24,
    fontWeight:    '700',
    color:         AppColors.white,
    marginBottom:  8,
    letterSpacing: 0.2,
  },
   welcome: {
    fontSize:      12,
    fontWeight:    '400',
    color:         AppColors.white,
     letterSpacing: 0.2,
  },
  rolePill: {
    // AppBadge ghost uses color+'18' tint — override for header
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius:    20,
  },

  checkInLabel: {
    fontSize:      17,
    fontWeight:    '600',
    color:         AppColors.white,
    marginTop:     4,
    marginBottom:  4,
  },
  checkInDate: {
    fontSize:      14,
    color:         'rgba(255,255,255,0.85)',
    marginBottom:  16,
    fontWeight:    '400',
  },
  checkInSep: {
    color: 'rgba(255,255,255,0.5)',
  },

  // Shift card sits inside teal header — white card
  shiftCard: {
    marginBottom: 0,
    borderWidth:  0,
    borderRadius: 14,
    backgroundColor: AppColors.white,
    ...Platform.select({
      ios: {
        shadowColor:   '#000',
        shadowOffset:  { width: 0, height: 2 },
        shadowOpacity: 0.10,
        shadowRadius:  8,
      },
      android: { elevation: 3 },
    }),
  },
  shiftRow: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical:   2,
  },
  shiftKey: {
    fontSize:   13,
    marginTop:10,
    alignContent:'center',
    alignSelf:'center',
    alignItems:'center',
    fontWeight: '500',
    color:      AppColors.textSecondary,
  },

  // ── White body ────────────────────────────────────────────────────────────
  body: {
    flex:                1,
    backgroundColor:     AppColors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius:24,
    marginTop:           -20,
    paddingTop:          24,
    paddingHorizontal:   16,
  },
  sectionTitle: {
    fontSize:     18,
    fontWeight:   '700',
    color:        AppColors.textPrimary,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize:     13,
    color:        AppColors.textSecondary,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 8,
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    position:        'absolute',
    bottom:          0,
    left:            0,
    right:           0,
    backgroundColor: AppColors.surface,
    paddingHorizontal: 20,
    paddingTop:      12,
    paddingBottom:   Platform.OS === 'ios' ? 28 : 16,
    borderTopWidth:  1,
    borderTopColor:  AppColors.border,
    ...Platform.select({
      ios: {
        shadowColor:   '#000',
        shadowOffset:  { width: 0, height: -3 },
        shadowOpacity: 0.06,
        shadowRadius:  8,
      },
      android: { elevation: 8 },
    }),
  },
});