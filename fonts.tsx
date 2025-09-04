import React from 'react';
import { Text, TextProps } from 'react-native';

export default function Fonts({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
export const PText = (props: TextProps) => {
  return <Text {...props} style={[{ fontFamily: "p-reg" }, props.style]} />;
};
