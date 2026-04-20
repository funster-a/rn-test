import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { OrderCard } from '../components/OrderCard';
import { ActionCard } from '../components/ActionCard';
import { Typography } from '../components/Typography';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');

/**
 * Senior Refactor: HomeScreen implementation.
 * - Extracts modular components for better readability.
 * - Uses AuthContext for user-related data.
 * - Utilizes Typography for consistent text rendering.
 */
export const HomeScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { profile } = useAuth();
  
  const companyName = profile?.companyName || 'Transline';

  const toggleLanguage = async () => {
    const newLang = i18n.language === 'ru' ? 'en' : 'ru';
    await i18n.changeLanguage(newLang);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView 
        style={styles.scrollView} 
        bounces={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={[styles.blueTop, { paddingTop: insets.top + 16 }]}>
          <View style={styles.mainHeader}>
            <Typography variant="body" weight="medium" color="#FFFFFF">
              {companyName}
            </Typography>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.plainBtn} onPress={toggleLanguage}>
                <Typography variant="body" weight="medium" color="#FFFFFF">
                  {i18n.language.toUpperCase()}
                </Typography>
              </TouchableOpacity>
              <TouchableOpacity style={styles.plainBtn}>
                <Image source={require('../assets/icons/operator.png')} style={styles.headerIconImg} />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.bannerList}
            snapToInterval={226 + 8}
            decelerationRate="fast"
          >
            {/* Promo Banner 1 */}
            <View style={styles.promoBanner}>
              <View style={styles.bannerTextCol}>
                <Typography variant="caption" weight="bold" color="#FFFFFF">
                  {t('home.promo_discount')}
                </Typography>
                <Typography variant="tiny" weight="light" color="#C9E1FF" style={{ marginTop: 2 }}>
                  {t('home.promo_discount_desc')}
                </Typography>
              </View>
              <Image 
                source={require('../assets/icons/golden-percentage-sign-symbol-yellow-discount-sale-promotion-concept-by-3d-render 1.png')} 
                style={styles.bannerImg}
              />
            </View>

            {/* Promo Banner 2 */}
            <View style={[styles.promoBanner, { backgroundColor: '#FFFFFF' }]}>
              <View style={styles.bannerTextCol}>
                <View style={styles.redBadge}>
                  <Typography variant="caption" weight="bold" color="#FFFFFF">
                    {t('home.promo_cashback')}
                  </Typography>
                </View>
                <Typography variant="tiny" weight="light" color="#4B495C">
                  {t('home.promo_cashback_desc')}
                </Typography>
              </View>
              <Image 
                source={require('../assets/icons/golden-percentage-sign-symbol-yellow-discount-sale-promotion-concept-by-3d-render 1.png')} 
                style={styles.bannerImg}
              />
            </View>
          </ScrollView>

          <View style={[styles.actionGrid, { marginTop: 16 }]}>
            <ActionCard title={t('home.actions.orders')} icon={require('../assets/icons/1.png')} />
            <ActionCard title={t('home.actions.users')} icon={require('../assets/icons/2.png')} />
            <ActionCard title={t('home.actions.company')} icon={require('../assets/icons/3.png')} />
            <ActionCard title={t('home.actions.insurance')} icon={require('../assets/icons/4.png')} isSoon />
            <ActionCard title={t('home.actions.credit')} icon={require('../assets/icons/5.png')} isSoon />
            <ActionCard title={t('home.actions.monitoring')} icon={require('../assets/icons/6.png')} isSoon />
          </View>
        </View>

        <View style={styles.whiteBottom}>
          <Typography variant="h3" weight="bold" color="#1B1631">
            {t('home.active_orders')}
          </Typography>
          <OrderCard status={'in-progress'}/>
          <OrderCard status={'completed'}/>
          <OrderCard status={'completed'}/>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  blueTop: {
    backgroundColor: '#05C0E6',
    paddingBottom: 48, 
  },
  mainHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16
  },
  headerRight: {
    flexDirection: 'row',
    gap: 24,
  },
  plainBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIconImg: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  bannerList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  promoBanner: {
    width: 226,
    height: 100,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#006FFD',
    overflow: 'hidden',
  },
  bannerTextCol: {
    flex: 1,
  },
  bannerImg: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
    position: 'absolute',
    right: 25,
  },
  redBadge: {
    backgroundColor: '#FF4B6F',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 8,
    justifyContent: 'space-between',
  },
  whiteBottom: {
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -36,
    gap: 16,
  },
});
