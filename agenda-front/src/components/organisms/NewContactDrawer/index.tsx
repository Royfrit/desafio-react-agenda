import React, { useState } from 'react';
import { Drawer, Form, Input, Button, message } from 'antd';
import { createUser } from '../../../services/users';
import {
  DRAWER_TITLE,
  DRAWER_CANCEL_BUTTON,
  DRAWER_SAVE_BUTTON,
  CREATE_SUCCESS_MESSAGE,
  CREATE_ERROR_MESSAGE,
  PHOTO_LABEL,
  PHOTO_PLACEHOLDER,
  PHOTO_REQUIRED_MESSAGE,
  COLUMN_NAME,
  NAME_PLACEHOLDER,
  NAME_REQUIRED_MESSAGE,
  COLUMN_DESCRIPTION,
  DESCRIPTION_PLACEHOLDER,
  DESCRIPTION_REQUIRED_MESSAGE,
} from '../../../constants/texts';
import './NewContactDrawer.css';

interface NewContactDrawerProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface ContactFormValues {
  name: string;
  description: string;
  photo: string;
}

const NewContactDrawer: React.FC<NewContactDrawerProps> = ({ open, onClose, onSuccess }) => {
  const [form] = Form.useForm<ContactFormValues>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: ContactFormValues) => {
    setLoading(true);
    try {
      await createUser(values);
      message.success(CREATE_SUCCESS_MESSAGE);
      form.resetFields();
      onSuccess();
      onClose();
    } catch (err) {
      message.error(CREATE_ERROR_MESSAGE);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Drawer
      title={DRAWER_TITLE}
      open={open}
      onClose={handleClose}
      extra={
        <div className="drawer-actions">
          <Button onClick={handleClose}>{DRAWER_CANCEL_BUTTON}</Button>
          <Button type="primary" loading={loading} onClick={() => form.submit()}>
            {DRAWER_SAVE_BUTTON}
          </Button>
        </div>
      }
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          label={PHOTO_LABEL}
          name="photo"
          rules={[{ required: true, message: PHOTO_REQUIRED_MESSAGE }]}
        >
          <Input placeholder={PHOTO_PLACEHOLDER} />
        </Form.Item>

        <Form.Item
          label={COLUMN_NAME}
          name="name"
          rules={[{ required: true, message: NAME_REQUIRED_MESSAGE }]}
        >
          <Input placeholder={NAME_PLACEHOLDER} />
        </Form.Item>

        <Form.Item
          label={COLUMN_DESCRIPTION}
          name="description"
          rules={[{ required: true, message: DESCRIPTION_REQUIRED_MESSAGE }]}
        >
          <Input placeholder={DESCRIPTION_PLACEHOLDER} />
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default NewContactDrawer;
