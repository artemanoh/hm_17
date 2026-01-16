import { useState } from "react";
import styles from './PhoneInput.module.css';

function PhoneInput({onAddContact}) {
  const [number, setNumber] = useState({name: '',
    number: ''})

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNumber(prev => ({...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddContact(number.name, number.number);
    setNumber({ name: '', number: '' });
  };

 

    return (
      <form onSubmit={handleSubmit} className={styles.phoneForm}>
        <input
          type="text"
          name="name"
          value={number.name}
          onChange={handleChange}
          pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я]+)*)*$"
          title="Name may contain only letters, apostrophe, dash and spaces"
          required
          placeholder="Enter name"
          className={styles.inputField}
        />
        <input
          type="tel"
          name="number"
          value={number.number}
          onChange={handleChange}
          pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required
          placeholder="Enter number"
          className={styles.inputField}
        />
        <button type="submit" className={styles.submitBtn}>Add contact</button>
      </form>
    );
  }

export default PhoneInput;
