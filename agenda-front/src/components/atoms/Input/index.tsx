import React from 'react';
import { Input as AntInput, InputProps as AntInputProps } from 'antd';

export type InputProps = AntInputProps;

const Input: React.FC<InputProps> = (props) => <AntInput {...props} />;

export default Input;