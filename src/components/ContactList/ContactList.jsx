import Contact from "../Contact/Contact";
import styles from "./ContactList.module.css";

const ContactList = ({ contacts, onDelete }) => {
  return (
    <div className={styles.list}>
      {contacts.map((contact) => (
        <div key={contact.id} className={styles.item}>
          <Contact
            name={contact.name}
            number={contact.number}
            id={contact.id}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
};

export default ContactList;
