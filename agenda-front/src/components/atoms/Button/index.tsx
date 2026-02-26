import { Button as AntButton } from 'antd';
import './Button.css';
import { PropsButton } from '../../../Interface/Button.interface';

const Button = ({
  color = 'gray',
  children,
  ...rest
}: PropsButton) => {
  const colorClass = `btn-${color}`;

  return (
    <AntButton className={`app-btn ${colorClass}`} {...rest}>
      {children}
    </AntButton>
  );
};

export default Button;