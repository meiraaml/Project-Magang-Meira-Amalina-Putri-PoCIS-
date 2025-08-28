import React from "react";
import styles from "./UserInfo.module.css";

function UserInfo({ onBack, onEdit }) {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <button className={styles.backButton} onClick={onBack}>
          &#8592;
        </button>
        <div className={styles.headerText}>
          <h2>User Info</h2>
          <p>My Account</p>
        </div>
      </header>

      {/* Company Name */}
      <section className={styles.companyName}>
        BUANA INDAH GEMACA PT.
      </section>

      {/* User Profile Info */}
      <section className={styles.card}>
        <h3>User Profiles Info</h3>
        <div className={styles.infoRow}>
          <div className={styles.label}>Address</div>
          <div className={`${styles.value} ${styles.address}`}>
            JL. SUNAN GUNUNG JATI NO.1 CIGADING - CILEGON
          </div>
        </div>
        <div className={styles.infoRow}>
          <div className={styles.label}>Phone</div>
          <div className={styles.value}>0254-602424</div>
        </div>
        <div className={styles.infoRow}>
          <div className={styles.label}>E-mail</div>
          <div className={styles.value}>ops_bis@indosat.net.id</div>
        </div>
        <div className={styles.infoRow}>
          <div className={styles.label}>Fax</div>
          <div className={styles.value}>0254-605604</div>
        </div>
        <div className={styles.infoRow}>
          <div className={styles.label}>NPWP</div>
          <div className={styles.value}>01.717.931.8.-417.001</div>
        </div>

        <div className={styles.infoRow}>
          <div className={styles.label}>Contact Name</div>
          <div className={`${styles.value} ${styles.bold}`}>John Doe</div>
        </div>
        <div className={styles.infoRow}>
          <div className={styles.label}>Contact E-mail</div>
          <div className={styles.value}>ops_bis@indosat.net.id</div>
        </div>
        <div className={styles.infoRow}>
          <div className={styles.label}>Contact Phone</div>
          <div className={styles.value}>081280611500</div>
        </div>
      </section>

      {/* User System Info */}
      <section className={styles.card}>
        <h3>User System Info</h3>
        <div className={styles.infoRow}>
          <div className={styles.label}>Customer Type</div>
          <div className={styles.value}>Agent, General</div>
        </div>
        <div className={styles.infoRow}>
          <div className={styles.label}>Code</div>
          <div className={styles.value}>B0001</div>
        </div>
      </section>

      {/* Edit Button */}
      <button className={styles.editBtn} onClick={onEdit}>
        Edit User Profile
      </button>
    </div>
  );
}

export default UserInfo;
