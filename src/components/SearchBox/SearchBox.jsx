import styles from "./SearchBox.module.css";

const SearchBox = ({ value, onFilter }) => {
  return (
    <div>
      <p className={styles.find}>Find contact by name</p>
      <input
        type="text"
        value={value}
        onChange={(e) => onFilter(e.target.value)}
        className={styles.input}
      />
    </div>
  );
};

export default SearchBox;
