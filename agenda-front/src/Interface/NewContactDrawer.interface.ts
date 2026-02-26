export interface NewContactDrawerProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export interface ContactFormValues {
  name: string;
  description: string;
  photo: string;
}
