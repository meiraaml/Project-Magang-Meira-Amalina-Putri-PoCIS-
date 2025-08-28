import React, { useState } from "react";
import styles from "./ForgotPassword.module.css";
import logo from "./Assets/ks.png";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Password reset email sent to: ${email}`);
  };

  return (
    <div className={styles.forgotContainer}>
      <div className={styles.forgotCard}>
        <img src={logo} alt="Krakatau Logo" className={styles.logo} />

        <h2 className={styles.title}>
          Please provide your registered email within our system
        </h2>
        <p className={styles.subtitle}>
          We will send you an email with your current password
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className={styles.sendBtn}>
            Send Password
          </button>
        </form>

        <p className={styles.footer}>© 2020 - PT Krakatau Bandar Samudera</p>
      </div>
    </div>
  );
}

export default ForgotPassword;
