import React from "react";
import styles from "./MyAccount.module.css";
import { FaUserCircle, FaLock, FaSignOutAlt } from "react-icons/fa";

export default function MyAccount({ onBack, onUserInfo, onChangePassword, onLogout }) {
  return (
    <div className={styles.myaccountContainer}>
      <div className={styles.myaccountHeader}>
        <button className={styles.backBtn} onClick={onBack}>←</button>
        <h2>My Account</h2>
      </div>

      <div className={styles.myaccountMenu}>
        <div className={styles.menuItem} onClick={onUserInfo}>
            <FaUserCircle className={styles.icon} />
          <span>User Info</span>
        </div>

        <div className={styles.menuItem} onClick={onChangePassword}>
            <FaLock className={styles.icon} />
          <span>Change Password</span>
        </div>

        <div className={`${styles.menuItem} ${styles.logout}`} onClick={onLogout}>
          <FaSignOutAlt className={styles.icon} />
          <span>Logout</span>
        </div>
      </div>

      <div className={styles.myaccountFooter}>
        <small>App Version 1.0</small>
      </div>
    </div>
  );
}
