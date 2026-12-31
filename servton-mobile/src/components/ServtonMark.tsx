import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens';

interface ServtonMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
  subtitle?: string;
}

export const ServtonMark: React.FC<ServtonMarkProps> = ({
  size = 38,
  variant = 'light',
  subtitle,
}) => {
  const isLight = variant === 'light';

  return (
    <View style={styles.row}>
      <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <Rect
          width={100}
          height={100}
          rx={22}
          fill={isLight ? '#0A495E' : '#073B4C'}
          stroke={isLight ? 'rgba(242,78,41,0.45)' : 'rgba(7,59,76,0.2)'}
          strokeWidth={2.5}
        />
        <Path
          d="M36.5 52.5C25.5 49.2 19 42.6 19 33.8C19 22.8 28.4 16 42.5 16H57V9.5L74 23.2L57 37V30.5H42.2C36.6 30.5 33.5 32.8 33.5 36.2C33.5 39.6 36.8 41.8 43.2 41.8H49.2L36.5 52.5Z"
          fill="#F24E29"
        />
        <Path
          d="M71.5 12.2C77.5 13.6 82.2 18.2 83.6 24.2"
          stroke="#F24E29"
          strokeWidth={4.2}
          strokeLinecap="round"
        />
        <Path
          d="M72.8 5.2C82.4 7.2 89.8 14.5 91.8 24.1"
          stroke="#F24E29"
          strokeWidth={4.2}
          strokeLinecap="round"
        />
        <Path
          d="M61.5 47.5C72.5 50.8 79 57.4 79 66.2C79 77.2 69.6 84 55.5 84H41V90.5L24 76.8L41 63V69.5H55.8C61.4 69.5 64.5 67.2 64.5 63.8C64.5 60.4 61.2 58.2 54.8 58.2H48.8L61.5 47.5Z"
          fill="#FFFFFF"
        />
      </Svg>
      <View>
        <Text
          style={[
            styles.wordmark,
            { color: isLight ? colors.white : colors.petrolDeep },
          ]}
        >
          Serv
          <Text style={{ color: isLight ? colors.coralTextDark : colors.coralTextLight }}>
            ton
          </Text>
        </Text>
        {subtitle ? (
          <Text
            style={[
              styles.subtitle,
              { color: isLight ? '#C8E0E8' : colors.inkMuted },
            ]}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  wordmark: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1,
  },
});
