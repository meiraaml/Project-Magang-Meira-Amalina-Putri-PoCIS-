import React, { useState } from "react";
import styles from "./WelcomeScreen.module.css";
import ship1 from "./Assets/P.jpg";
import ship2 from "./Assets/Q.jpg";
import ship3 from "./Assets/R.jpg";

function WelcomeScreen({ onLoginClick }) {
  const slides = [
    { image: ship1, topText: "Welcome to", title: "PoCIS App", subtitle: "Experience the new way of easier life" },
    { image: ship2, topText: "Easy access with", title: "PoCIS App", subtitle: "Hand-on app with 24/7 access" },
    { image: ship3, topText: "Real-time success", title: "PoCIS App", subtitle: "Encourage your near future success" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className={styles.welcomeContainer}>
      <div className={styles.imageSection}>
        <img
          src={slides[currentIndex].image}
          alt="Slide"
          className={styles.backgroundImage}
        />
        <div className={styles.overlay}></div>

        <div className={styles.textSection}>
          {slides[currentIndex].topText && (
            <p>{slides[currentIndex].topText}</p>
          )}
          <h1>{slides[currentIndex].title}</h1>
          <p className={styles.subtitle}>{slides[currentIndex].subtitle}</p>
        </div>

        <div className={styles.dots}>
          {slides.map((_, index) => (
            <span
              key={index}
              className={index === currentIndex ? styles.active : ""}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>

      <div className={styles.bottomSection}>
        <button className={styles.loginBtn} onClick={onLoginClick}>
          Login
        </button>
        <p className={styles.footerText}>© 2020 - PT Krakatau Bandar Samudera</p>
      </div>
    </div>
  );
}

export default WelcomeScreen;
