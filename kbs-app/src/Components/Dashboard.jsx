import React from "react";
import styles from "./Dashboard.module.css";
import { FaPeopleCarry, FaSignOutAlt } from "react-icons/fa";
import { GiCargoShip, GiCrane } from "react-icons/gi";
import { MdWarehouse } from "react-icons/md";
import logo from "./Assets/port.png"; // Import logo dari folder Assets

function Dashboard({ onBackClick, onPiloting, onVassel }) {
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <img src={logo} alt="Port Logo" className={styles.logo} />
          <FaSignOutAlt className={styles.qrIcon} onClick={onBackClick} style={{ cursor: "pointer", zIndex: 9999, position: "relative" }}  />
        </div>
        <p className={styles.welcome}>
          Selamat Datang, <br />
          <span>KRAKATAU BANDAR SAMUDRA PT.</span>
        </p>
      </div>

      {/* Menu Kegiatan */}
      <div className={styles.menuSection}>
        <h3>Pilih Kegiatan Anda</h3>

        <div className={styles.menuGrid}>
          <div className={styles.menuItem} onClick={onPiloting}>
            <div className={`${styles.iconCircle} ${styles.blue}`}>
              <GiCargoShip style={{ fontSize: "40px", color: "blue" }}/>
            </div>
            <p>Piloting</p>
          </div>
          <div className={styles.menuItem} onClick={onVassel}>
            <div className={`${styles.iconCircle} ${styles.yellow}`}>
              <GiCrane style={{ fontSize: "40px", color: "#f4c542" }}/>
            </div>
            <p>Vessel Activity</p>
          </div>
          <div className={styles.menuItem}>
            <div className={`${styles.iconCircle} ${styles.red}`}>
              <FaPeopleCarry style={{ fontSize: "40px", color: "#e94d65" }}/>
            </div>
            <p>Handling</p>
          </div>
          </div>
          <div className={styles.menuGrid}>
          <div className={styles.menuItem}>
            <div className={`${styles.iconCircle} ${styles.green}`}>
              <MdWarehouse style={{ fontSize: "40px", color: "#4caf50" }}/>
            </div>
            <p>Warehouse</p>
          </div>
        </div>
        </div>
      

      {/* Riwayat Kegiatan */}
      <div className={styles.historySection}>
        <h3>Riwayat Kegiatan</h3>
        <div className={styles.historyItem}>
          <p className={styles.date}>01 Januari 2025</p>
          <div className={styles.activity}>
            <div className={styles.activityIcon}>
              <GiCargoShip style={{ fontSize: "30px", color: "#6e776eff" }}/>
            </div>
            <div className={styles.activityText}>
              <strong>KAPAL PANDU</strong>
              <p>MV. OCEAN PRIDE</p>
            </div>
            <span className={styles.code}>PP9-127489</span>
          </div>
        </div>

        <div className={styles.historyItem}>
          <p className={styles.date}>01 Februari 2025</p>
          <div className={styles.activity}>
            <div className={styles.activityIcon}>
              <GiCrane style={{ fontSize: "30px", color: "#6e776eff" }}/>
            </div>
            <div className={styles.activityText}>
              <strong>BERTHING</strong>
              <p>MV. HARVEST SEED 3</p>
            </div>
            <span className={styles.code}>PP9-127489</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
