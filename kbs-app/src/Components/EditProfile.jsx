import React from "react";
import styles from "./EditProfile.module.css";

export default function EditProfile({ onBack }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Data berhasil disimpan!");
    onBack();
  };

  return (
    <div className={styles["edit-profile-container"]}>
      <h2 className={styles.title}>Edit Profile</h2>
      <p className={styles.subtitle}>My Account • User Info</p>

      <form className={styles["edit-form"]} onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" defaultValue="BUANA INDAH GEMACA PT." />

        <label>Address</label>
        <textarea defaultValue="JL. SUNAN GUNUNG JATI NO. 1 CIGADING - CILEGON" />

        <label>Phone</label>
        <input type="text" defaultValue="0254-606254" />

        <label>E-mail</label>
        <input type="email" defaultValue="ops_big@indosat.net.id" />

        <label>Fax</label>
        <input type="text" defaultValue="0254-606504" />

        <label>NPWP</label>
        <input type="text" defaultValue="01.717.531.8-437.001" />

        <label>Contact Name</label>
        <input type="text" defaultValue="John Doe" />

        <label>Contact E-mail</label>
        <input type="email" defaultValue="ops_big@indosat.net.id" />

        <label>Contact Phone</label>
        <input type="text" defaultValue="081280185040" />

        <div className={styles["button-group"]}>
          <button
            type="button"
            className={styles["btn-cancel"]}
            onClick={onBack}
          >
            Cancel
          </button>
          <button type="submit" className={styles["btn-save"]}>
            Save
          </button>
        </div>
      </form>
    </div>
  );
}
