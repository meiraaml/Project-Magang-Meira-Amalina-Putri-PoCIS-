import React from "react";
import styles from "./PilotingActivity.module.css";
import { FiArrowLeft } from "react-icons/fi";
import { FaShip } from "react-icons/fa";
import { GiPathDistance } from "react-icons/gi";
import { MdOutlineAnchor } from "react-icons/md";

export default function PilotingActivity({ onBack, onBerthing }) {
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <FiArrowLeft className={styles.backIcon} onClick={onBack} />
        <h2>PILOTING</h2>
      </div>

      {/* Card Info Kapal */}
      <div className={styles.shipCard}>
        <FaShip className={styles.shipIcon} />
        <div>
          <h3>BG. BERLIAN PACIFIC IV</h3>
          <p>KMKATULISTIWA BANGUN SAMUDERA PT</p>
          <span>372250 | INS2024</span>
        </div>
      </div>

      <hr className={styles.divider} />

      {/* List Kegiatan */}
      <div className={styles.activitySection}>
        <h3>List Kegiatan</h3>
        <p>Klik pada menu untuk mengisi informasi kegiatan</p>

        <div className={styles.activityList}>
          <div className={styles.activityCard} onClick={onBerthing}>
            <MdOutlineAnchor className={`${styles.icon} ${styles.berthing}`} />
            <span>Berthing</span>
          </div>

          <div className={styles.activityCard}>
            <GiPathDistance className={`${styles.icon} ${styles.shifting}`} />
            <span>Shifting</span>
          </div>

          <div className={styles.activityCard}>
            <FaShip className={`${styles.icon} ${styles.unberthing}`} />
            <span>Unberthing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
