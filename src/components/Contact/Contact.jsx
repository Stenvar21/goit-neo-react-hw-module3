import styles from "./Contact.module.css";
import { AiFillPhone } from "react-icons/ai";
import { BsFillPersonFill } from "react-icons/bs";

const Contact = ({ name, number, id, onDelete }) => {
  return (
    <div className={styles.contact}>
      <div className={styles.contactInfo}>
        <p>
          <BsFillPersonFill className={styles.icon} />
          {name}
        </p>
        <p>
          <AiFillPhone className={styles.icon} />
          {number}
        </p>
      </div>
      <button
        type="button"
        className={styles.button}
        onClick={() => onDelete(id)}
      >
        Delete
      </button>
    </div>
  );
};

export default Contact;
