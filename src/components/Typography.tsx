import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'tiny';
  weight?: 'light' | 'regular' | 'medium' | 'semibold' | 'bold';
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

/**
 * Senior Refactor: Centralized Typography component to ensure consistent font usage
 * and reduce boilerplate styles across screens.
 */
export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  weight = 'regular',
  color = '#1B1631',
  align = 'auto',
  style,
  children,
  ...props
}) => {
  const getWeightSuffix = () => {
    switch (weight) {
      case 'light': return 'Light';
      case 'regular': return 'Regular';
      case 'medium': return 'Medium';
      case 'semibold': return 'SemiBold';
      case 'bold': return 'Bold';
      default: return 'Regular';
    }
  };

  const fontFamily = `Geologica-${getWeightSuffix()}`;

  const internalStyles = StyleSheet.create({
    text: {
      fontFamily,
      color,
      textAlign: align,
      fontSize: 
        variant === 'h1' ? 32 :
        variant === 'h2' ? 24 :
        variant === 'h3' ? 20 :
        variant === 'body' ? 16 :
        variant === 'caption' ? 14 :
        variant === 'tiny' ? 12 : 16,
    }
  });

  return (
    <Text style={[internalStyles.text, style]} {...props}>
      {children}
    </Text>
  );
};
