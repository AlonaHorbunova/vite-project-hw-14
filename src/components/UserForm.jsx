import React, { useState } from "react";
import { connect } from "react-redux";
import { setUserInfo } from "../redux/actions";
import styles from "../styles/UserForm.module.css";

const UserForm = ({ setUserInfo }) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !status.trim()) {
      alert("Пожалуйста, заполните все поля!");
      return;
    }
    setUserInfo(name, status);
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <input
        className={styles.formInput}
        type="text"
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className={styles.formInput}
        type="text"
        placeholder="Статус"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />
      <button className={styles.formButton} type="submit">
        Обновить
      </button>
    </form>
  );
};

export default connect(null, { setUserInfo })(UserForm);
