import React from "react";
import styles from "./Home.module.css";
import { FaUserCircle, FaPlus, FaFolderOpen, FaChartLine, FaRegClock, FaCalendarAlt, FaBriefcase, FaChartBar, FaCalculator, FaFileAlt, FaUser, FaHeadset } from "react-icons/fa";
import logo from "./Assets/kskcl.png";

function Home({ onProfileClick, onNewsClick, onRewardsClick, onContactClick }) {
  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <img src={logo} alt="Logo" className={styles.logo} />
        <h1 className={styles.title}>PoCIS</h1>
        <button className={styles.profileButton} onClick={onProfileClick}>
          <FaUserCircle className={styles.profileIcon} />
        </button>
        <button className={styles.contactBtn} onClick={onContactClick}>
      <FaHeadset size={28} />
    </button>
      </header>

      {/* Top Quick Menu */}
      <div className={styles.quickMenu}>
        <p className={styles.quickMenuTitle}>Good Morning, User! Here's the quick menu...</p>
        <div className={styles.quickMenuItems}>
          <div className={styles.quickMenuItem}>
            <FaPlus className={styles.quickMenuIcon} />
            <span>Create Booking</span>
          </div>
          <div className={styles.quickMenuItem}>
            <FaFolderOpen className={styles.quickMenuIcon} />
            <span>Project Lists</span>
          </div>
          <div className={styles.quickMenuItem}>
            <FaChartLine className={styles.quickMenuIcon} />
            <span>Load/Unload Progress</span>
          </div>
          <div className={styles.quickMenuItem}>
            <FaRegClock className={styles.quickMenuIcon} />
            <span>Progress Booking</span>
          </div>
        </div>
      </div>

      {/* Main Menu */}
<h3 className={styles.mainMenuTitle}>MAIN MENU</h3>
<div className={styles.mainMenu}>
  <div className={styles.menuItem}>
    <div className={styles.menuIcon}><FaCalendarAlt /></div>
    <span>Online Booking</span>
  </div>
  <div className={styles.menuItem}>
    <div className={styles.menuIcon}><FaBriefcase /></div>
    <span>My Projects</span>
  </div>
  <div className={styles.menuItem}>
    <div className={styles.menuIcon}><FaChartBar /></div>
    <span>Operation Monitoring</span>
  </div>
  <div className={styles.menuItem}>
    <div className={styles.menuIcon}><FaCalculator /></div>
    <span>Tariff Calculator</span>
  </div>
  <div className={styles.menuItem}>
    <div className={styles.menuIcon}><FaFileAlt /></div>
    <span>Invoice/Proforma</span>
  </div>
  <div className={styles.menuItem}>
    <div className={styles.menuIcon}><FaUser /></div>
    <span>My Complaints</span>
  </div>
</div>



      {/* Banner */}
      
<div className={styles.bannerCustom}>
  <div className={styles.bannerText}>
    <p>Looking for<br />Vessel Line-up?</p>
    <button className={styles.bannerButton}>Download here</button>
  </div>


      </div>

      {/* News Section */}
      <section className={styles.section}>
        <h3>CUSTOMER NEWS</h3>
        <div className={styles.cardList}>
          <div className={styles.card}></div>
          <div className={styles.card}></div>
          <div className={styles.card}></div>
        </div>
      </section>

      <div className={styles.news}>
                  <button
                    type="button"
                    className={styles.newsLink}
                    onClick={onNewsClick}
                  >
                    See All News...
                  </button>
                </div>

      {/* Rewards Section */}
      <section className={styles.section}>
        <h3>CUSTOMER REWARDS</h3>
        <div className={styles.cardList}>
          <div className={styles.card}></div>
          <div className={styles.card}></div>
          <div className={styles.card}></div>
        </div>
      </section>

      <div className={styles.rewards}>
                  <button
                    type="button"
                    className={styles.rewardsLink}
                    onClick={onRewardsClick}
                  >
                    See All Rewards...
                  </button>
                </div>

      {/* Footer */}
      <footer className={styles.footer}>
        © 2025 - PT Krakatau Bandar Samudra
      </footer>
    </div>
  );
}

export default Home;
