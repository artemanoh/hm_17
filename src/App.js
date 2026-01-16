import {useEffect, useState} from 'react';
import './App.css';
import PhoneContacts from './components/PhoneContacts';
import PhoneInput from './components/PhoneInput';
import { nanoid } from 'nanoid';
import Filter from './components/Filter';

function App() {
  // state = {
  //   contacts: [
  //     { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
  //     { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
  //     { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
  //     { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' }
  //   ],
  //   filter: '',
  //   name: '',
  //   number: ''
  // }
const [contacts,setContacts] = useState(() => {
  const savedContacts = localStorage.getItem('contacts');
    return savedContacts ? JSON.parse(savedContacts) : [
      { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
       { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
       { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' }
    ];
});

    const [filter, setFilter] = useState('');

    useEffect(() => {
      localStorage.setItem('contacts', JSON.stringify(contacts))
    }, [contacts]);

const handleFilterChange = (event) => {
  setFilter(event.target.value);
};

  const handleDeleteContact = (id) => {
    setContacts(prevContacts => prevContacts.filter(contact => contact.id !== id));
    };

const handleAddContact = (name, number) => {
  const isDuplicate = contacts.some(
    contact => contact.name.toLowerCase() === name.toLowerCase()
  );

  if (isDuplicate) {
    alert(`Contact ${name} is already in contacts!`);
    return;
  }

  const newContact = { id: nanoid(), name, number };
  setContacts(prevContacts => [...prevContacts, newContact]);
};

  
    const normalisedFilter = filter.toLowerCase();
    const filteredContacts = contacts.filter(contact => contact.name.toLowerCase().includes(normalisedFilter));
    return (
      <div className="App">
        <h1>Phonebook</h1>
        <PhoneInput onAddContact={handleAddContact} />
        <h2>Contacts</h2>
        <Filter value={filter} onChange={handleFilterChange} />
        <PhoneContacts contacts={filteredContacts}  onDeleteContact={handleDeleteContact}  />
      </div>
    );
  }
// тяжко тяжко:(
export default App;
