import { connect } from "react-redux";
import styles from "../styles/User.module.css";

const User = ({ name, status }) => {
  return (
    <div className={styles.userContainer}>
      <h2 className={styles.userTitle}>Информация о пользователе:</h2>
      <p className={styles.userInfo}>Имя: {name}</p>
      <p className={styles.userInfo}>Статус: {status}</p>
    </div>
  );
};

const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
});

export default connect(mapStateToProps)(User);
