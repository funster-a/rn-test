import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Typography } from './Typography';

const { width } = Dimensions.get('window');

interface ActionCardProps {
  title: string;
  icon: any;
  isSoon?: boolean;
}

/**
 * Senior Refactor: Extracted ActionCard into a standalone component.
 * Uses Typography for consistent text rendering.
 */
export const ActionCard: React.FC<ActionCardProps> = ({ title, icon, isSoon = false }) => {
  const { t } = useTranslation();
  
  return (
    <View style={styles.actionCardWrapper}>
      <TouchableOpacity 
        style={[styles.actionCard, isSoon && styles.actionCardDisabled]}
        activeOpacity={0.7}
        disabled={isSoon}
      >
        {isSoon && (
          <View style={styles.soonBadge}>
            <Typography variant="tiny" weight="light" color="#05C0E6">
              {t('home.soon')}
            </Typography>
          </View>
        )}
        <View style={styles.actionIconContainer}>
          <Image source={icon} style={styles.actionIconImage} />
        </View>
        <Typography variant="caption" weight="regular" align="center">
          {title}
        </Typography>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  actionCardWrapper: {
    width: (width - 32 - 16) / 3,
    aspectRatio: 1,
    marginBottom: 8,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCardDisabled: {
    // Visual feedback for disabled/soon state can be added here
  },
  soonBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#E5F8FD',
    height: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  actionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F4F5F4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  actionIconImage: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
  },
});
