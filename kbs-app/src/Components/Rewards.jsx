import React from "react";
import styles from "./Rewards.module.css";
import { FaUserCircle } from "react-icons/fa";
import logo from "./Assets/kskcl.png"; // logo dari folder Assets

export default function News({ onProfileClick}) {
  const newsData = Array(6).fill({
    title: "News 1 - Lorem ipsum dolor sit amet, consectetur elit",
    date: "16 Dec 2020",
  });

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <img src={logo} alt="Logo K" className={styles.logo} />
          <span className={styles.headerTitle}>PoCIS</span>
        </div>
        <button className={styles.profileButton} onClick={onProfileClick}>
                  <FaUserCircle className={styles.profileIcon} />
                </button>
      </header>

      {/* Title */}
      <h2 className={styles.sectionTitle}>CUSTOMER REWARDS</h2>

      {/* News List */}
      <div className={styles.newsList}>
        {newsData.map((item, index) => (
          <div key={index} className={styles.newsItem}>
            <div className={styles.imagePlaceholder}></div>
            <div className={styles.newsContent}>
              <p className={styles.newsTitle}>{item.title}</p>
              <span className={styles.newsDate}>{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
