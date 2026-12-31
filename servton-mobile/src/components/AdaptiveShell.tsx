import React from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, useResponsive } from '../theme/tokens';
import { ServtonMark } from './ServtonMark';

export interface NavTab {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  badgeCount?: number;
}

interface AdaptiveShellProps {
  title: string;
  roleBadge: string;
  tabs: NavTab[];
  activeTab: string;
  onSelectTab: (key: string) => void;
  onToggleRole?: () => void;
  toggleRoleLabel?: string;
  children: React.ReactNode;
}

/**
 * Universal responsive container:
 * - iPhone & Android phones (<768px): Top header + native-feeling bottom tab bar
 * - iPad & Android tablets (>=768px): Persistent left navigation rail + wide workspace canvas
 */
export const AdaptiveShell: React.FC<AdaptiveShellProps> = ({
  title,
  roleBadge,
  tabs,
  activeTab,
  onSelectTab,
  onToggleRole,
  toggleRoleLabel,
  children,
}) => {
  const { isTablet } = useResponsive();

  if (isTablet) {
    return (
      <SafeAreaView style={styles.tabletRoot}>
        {/* Persistent iPad / Tablet Left Sidebar */}
        <View style={styles.sidebar}>
          <View style={styles.sidebarBrand}>
            <ServtonMark size={36} variant="light" subtitle={roleBadge} />
          </View>

          <View style={styles.sidebarNav}>
            {tabs.map((tab) => {
              const active = tab.key === activeTab;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => onSelectTab(tab.key)}
                  style={[styles.sidebarItem, active && styles.sidebarItemActive]}
                >
                  <Ionicons
                    name={tab.icon}
                    size={20}
                    color={active ? colors.white : '#C8E0E8'}
                  />
                  <Text
                    style={[
                      styles.sidebarLabel,
                      active && styles.sidebarLabelActive,
                    ]}
                  >
                    {tab.label}
                  </Text>
                  {tab.badgeCount ? (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{tab.badgeCount}</Text>
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          {onToggleRole && toggleRoleLabel ? (
            <Pressable onPress={onToggleRole} style={styles.roleSwitchBtn}>
              <Ionicons name="swap-horizontal" size={16} color={colors.coralTextDark} />
              <Text style={styles.roleSwitchText}>{toggleRoleLabel}</Text>
            </Pressable>
          ) : null}
        </View>

        {/* Main Tablet Content Canvas */}
        <View style={styles.tabletMain}>
          <View style={styles.tabletTopBar}>
            <Text style={styles.tabletTitle}>{title}</Text>
            <View style={styles.rolePill}>
              <Text style={styles.rolePillText}>{roleBadge}</Text>
            </View>
          </View>
          <View style={styles.contentArea}>{children}</View>
        </View>
      </SafeAreaView>
    );
  }

  // Phone Layout (iPhone & Android)
  return (
    <SafeAreaView style={styles.phoneRoot}>
      <View style={styles.phoneHeader}>
        <ServtonMark size={32} variant="light" subtitle={roleBadge} />
        {onToggleRole && toggleRoleLabel ? (
          <Pressable onPress={onToggleRole} style={styles.phoneSwitchBtn}>
            <Text style={styles.phoneSwitchText}>{toggleRoleLabel}</Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.contentArea}>{children}</View>

      <View style={styles.bottomBar}>
        {tabs.map((tab) => {
          const active = tab.key === activeTab;
          return (
            <Pressable
              key={tab.key}
              onPress={() => onSelectTab(tab.key)}
              style={styles.bottomItem}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
            >
              <View>
                <Ionicons
                  name={tab.icon}
                  size={22}
                  color={active ? colors.coralCta : colors.inkMuted}
                />
                {tab.badgeCount ? (
                  <View style={styles.mobileDot}>
                    <Text style={styles.mobileDotText}>{tab.badgeCount}</Text>
                  </View>
                ) : null}
              </View>
              <Text
                numberOfLines={1}
                style={[styles.bottomLabel, active && styles.bottomLabelActive]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  tabletRoot: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.mistBg,
  },
  sidebar: {
    width: 248,
    backgroundColor: colors.petrolDeep,
    paddingHorizontal: 16,
    paddingVertical: 20,
    justifyContent: 'space-between',
  },
  sidebarBrand: {
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.12)',
  },
  sidebarNav: {
    flex: 1,
    marginTop: 18,
    gap: 6,
  },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
  },
  sidebarItemActive: {
    backgroundColor: colors.coralCta,
  },
  sidebarLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#D4E8EE',
  },
  sidebarLabelActive: {
    color: colors.white,
    fontWeight: '700',
  },
  roleSwitchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  roleSwitchText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '700',
  },
  tabletMain: {
    flex: 1,
    backgroundColor: colors.mistBg,
  },
  tabletTopBar: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 28,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tabletTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.petrolDeep,
  },
  rolePill: {
    backgroundColor: colors.infoSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  rolePillText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.petrol,
  },
  phoneRoot: {
    flex: 1,
    backgroundColor: colors.petrolDeep,
  },
  phoneHeader: {
    backgroundColor: colors.petrolDeep,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.12)',
  },
  phoneSwitchBtn: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  phoneSwitchText: {
    color: colors.coralTextDark,
    fontSize: 12,
    fontWeight: '700',
  },
  contentArea: {
    flex: 1,
    backgroundColor: colors.mistBg,
  },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  bottomItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    minHeight: 48,
  },
  bottomLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.inkMuted,
  },
  bottomLabelActive: {
    color: colors.coralCta,
    fontWeight: '800',
  },
  badge: {
    backgroundColor: colors.petrolDark,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  badgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
  },
  mobileDot: {
    position: 'absolute',
    top: -4,
    right: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.coralCta,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  mobileDotText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '800',
  },
});
