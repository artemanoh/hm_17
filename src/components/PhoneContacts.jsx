import { Component } from "react";
import styles from "./PhoneContact.module.css";

function PhoneContacts({contacts, onDeleteContact}) {
    return (
      <ul className={styles.contactList}>
        {contacts.map((contact) => (
          <li className={styles.contactItem} key={contact.id}>
            {contact.name} : {contact.number}
            <button onClick={() => onDeleteContact(contact.id)}>Delete</button>
          </li>
        ))}
      </ul>
    );
  }

export default PhoneContacts;
