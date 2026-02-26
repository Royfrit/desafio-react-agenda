import { createContext, useContext, useState, ReactNode } from 'react';
import { useContacts } from '../hooks/useContacts';
import { ContactsContextValue } from '../Interface/ContactsContext.interface';

const ContactsContext = createContext<ContactsContextValue | null>(null);

export function ContactsProvider({ children }: { children: ReactNode }) {
  const contacts = useContacts();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const value: ContactsContextValue = {
    ...contacts,
    drawerOpen,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
  };

  return (
    <ContactsContext.Provider value={value}>
      {children}
    </ContactsContext.Provider>
  );
}

export function useContactsContext(): ContactsContextValue {
  const context = useContext(ContactsContext);
  if (!context) throw new Error('useContactsContext must be used within ContactsProvider');
  return context;
}
