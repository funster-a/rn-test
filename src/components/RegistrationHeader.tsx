import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

interface Props {
  onBackPress?: () => void;
  onClosePress?: () => void;
  title?: string;
}

export const RegistrationHeader: React.FC<Props> = ({ 
  onBackPress, 
  onClosePress, 
  title = "Регистрация" 
}) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBackPress}>
        <Image source={require('../assets/icons/Icon.png')} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>{title}</Text>
      <TouchableOpacity onPress={onClosePress}>
        <Image source={require('../assets/icons/x-03.png')} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  headerTitle: {
    flex: 1,
    fontFamily: 'Geologica-Medium',
    fontWeight: '500',
    fontSize: 16,
    color: '#1B1631',
    textAlign: 'left',
    marginLeft: 16,
  },
});
