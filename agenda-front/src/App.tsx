import { ContactsProvider } from './context/ContactsContext';
import ContactsPage from './pages/ContactsPage';

function App() {
  return (
    <ContactsProvider>
      <ContactsPage />
    </ContactsProvider>
  );
}

export default App;
