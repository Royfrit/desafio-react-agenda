import type { ButtonProps as AntButtonProps } from 'antd';

export type ButtonColor = 'gray' | 'blue' | 'red';

export interface PropsButton extends Omit<AntButtonProps, 'color'> {
  color?: ButtonColor;
  children: React.ReactNode;
}