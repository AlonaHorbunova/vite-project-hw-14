import { connect } from "react-redux";
import { setFilter } from "../redux/actions";
import styles from "../styles/Filter.module.css";

const Filter = ({ setFilter }) => {
  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  return (
    <div className={styles.filter}>
      <input
        type="text"
        placeholder="Filter by name..."
        onChange={handleChange}
      />
    </div>
  );
};

export default connect(null, { setFilter })(Filter);
