import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Typography } from './Typography';

interface OrderCardProps {
  status: 'in-progress' | 'completed' | string;
}

/**
 * Senior Refactor: Extracted OrderCard into a standalone component.
 * Uses Typography for shared text styles and consistent scaling.
 */
export const OrderCard: React.FC<OrderCardProps> = ({ status }) => {
  const { t } = useTranslation();
  
  return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Typography variant="body" weight="light" color="#1B1631">№ 18900</Typography>
        <View style={styles.orderHeaderRight}>
          {status === 'in-progress' ? (
            <View style={styles.statusChip}>
              <Typography variant="tiny" color="#2B7FFF" weight="light">
                {t('home.status_searching')}
              </Typography>
            </View>
          ) : (
            <View style={styles.statusChip2}>
              <Typography variant="tiny" color="#00C950" weight="light">
                {t('home.status_completed')}
              </Typography>
            </View>
          )}
          <TouchableOpacity>
            <Typography variant="h3" color="#787884">⋮</Typography>
          </TouchableOpacity>
        </View>
      </View>

      <Typography variant="h3" weight="semibold" color="#1B1631" style={{ marginBottom: 4 }}>
        Металл конструкция
      </Typography>
      <Typography variant="tiny" weight="light" color="#787884" style={{ marginBottom: 8 }}>
        0.004т * 40 м3
      </Typography>
      <Typography variant="body" weight="medium" color="#05C0E6" style={{ marginBottom: 16 }}>
        700 000 ₸
      </Typography>

      <View style={styles.timeline}>
        <View style={styles.timelineItem}>
          <View style={styles.dotContainer}>
            <View style={styles.blueDot} />
            <View style={styles.timelineLine} />
          </View>
          <View style={styles.timelineContent}>
            <Typography variant="caption" weight="light" color="#1B1631">Астана, Проспект Богенбай батыр 48Б</Typography>
            <Typography variant="tiny" weight="light" color="#787884">14.09.25 | 10:00</Typography>
          </View>
        </View>

        <View style={styles.timelineItem}>
          <View style={styles.dotContainer}>
            <View style={styles.darkDot} />
          </View>
          <View style={styles.timelineContent}>
            <Typography variant="caption" weight="light" color="#1B1631">г.Караганда, просп.Женис, 61</Typography>
            <Typography variant="tiny" weight="light" color="#787884">15.09.25 | 18:00</Typography>
          </View>
        </View>
      </View>
      <Typography variant="caption" weight="light" color="#1B1631">5 предложений</Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  orderCard: {
    borderWidth: 1,
    borderColor: '#E1E1E1',
    borderRadius: 24,
    padding: 16,
    marginBottom: 0,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  orderHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  statusChip: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#2B7FFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusChip2: {
    backgroundColor: '#F0FDF4',
    borderWidth: 1,
    borderColor: '#00C950',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  timeline: {
    marginBottom: 16,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 12,
  },
  dotContainer: {
    alignItems: 'center',
    width: 12,
  },
  blueDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2B7FFF',
    marginTop: 4,
  },
  darkDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#00C950',
    marginTop: 4,
  },
  timelineLine: {
    width: 1,
    height: 30,
    borderColor: '#E1E1E1',
    marginVertical: 4,
    borderLeftWidth: 1,
    borderStyle: 'dashed',
  },
  timelineContent: {
    flex: 1,
  },
});
