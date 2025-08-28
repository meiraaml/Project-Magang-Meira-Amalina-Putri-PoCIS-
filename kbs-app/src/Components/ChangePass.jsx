import React from "react";
import styles from "./ChangePass.module.css";
import { FaArrowLeft } from "react-icons/fa";

export default function ChangePassword({ onBack, onCancel, onSave }) {
  return (
    <div className={styles.changePassContainer}>
      <div className={styles.changePassHeader}>
        <button className={styles.backBtn} onClick={onBack}>
          <FaArrowLeft />
        </button>
        <div className={styles.changePassTitle}>
          <h2>Change Password</h2>
          <small>My Account</small>
        </div>
      </div>

      <form className={styles.changePassForm}>
        <div>
          <label htmlFor="newPassword">New Password</label>
          <input type="password" id="newPassword" />
        </div>

        <div>
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input type="password" id="confirmPassword" />
        </div>

        <div className={styles.btnGroup}>
          <button
            type="button"
            className={styles.btnCancel}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={styles.btnSave}
            onClick={onSave}
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
