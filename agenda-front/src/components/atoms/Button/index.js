import React from 'react';
import { Button as AntButton } from 'antd';
import './Button.css';

/**
 * Button component with predefined color variants
 * @param {string} color - Color variant: 'gray' (default), 'blue', 'red'
 * @param {React.ReactNode} children - Button text/content
 * @param {object} rest - Other props to pass to Ant Design Button
 */
const Button = ({ color = 'gray', children, ...rest }) => {
  const colorClass = `btn-${color}`;

  return (
    <AntButton className={`app-btn ${colorClass}`} {...rest}>
      {children}
    </AntButton>
  );
};

export default Button;