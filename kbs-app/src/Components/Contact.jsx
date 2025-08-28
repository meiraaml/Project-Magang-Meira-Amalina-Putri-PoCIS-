import React from "react";
import styles from "./Contact.module.css";
import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaPhone,
  FaFax,
  FaEnvelope,
  FaGlobe,
} from "react-icons/fa";

function Contact() {
  return (
    <div className={styles.container}>
      {/* Back Arrow */}
      <div className={styles.backButton}>
        <FaArrowLeft />
      </div>

      {/* Header */}
      <h2 className={styles.title}>Contact Us</h2>
      <p className={styles.subtitle}>
        Have a question? Feel free to contact us
      </p>

      {/* Contact Items */}
      <div className={styles.contactItem}>
        <div className={styles.icon}><FaMapMarkerAlt /></div>
        <p>
          Jl. May. Jend. S. Parman Km 13<br />
          Cigading, Tegalratu, Kec. Ciwandan<br />
          Kota Cilegon Banten 42445
        </p>
      </div>

      <div className={styles.contactItem}>
        <div className={styles.icon}><FaPhone /></div>
        <p>(0254) 311121</p>
      </div>

      <div className={styles.contactItem}>
        <div className={styles.icon}><FaFax /></div>
        <p>(0254) 311173, 311182</p>
      </div>

      <div className={styles.contactItem}>
        <div className={styles.icon}><FaEnvelope /></div>
        <p>komersial@ptkbs.co.id</p>
      </div>

      <div className={styles.contactItem}>
        <div className={styles.icon}><FaEnvelope /></div>
        <p>komersialptkbs@gmail.com</p>
      </div>

      <div className={styles.contactItem}>
        <div className={styles.icon}><FaGlobe /></div>
        <a href="https://maps.google.com" target="_blank" rel="noreferrer">
          View on Google Maps
        </a>
      </div>

      {/* Map */}
      <div className={styles.map}>
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.8948253889272!2d106.05959325777386!3d-6.014652199913742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e4202a4b3b6e159%3A0x3fd5d77f13e1b9f7!2sPT%20Krakatau%20Bandar%20Samudera!5e0!3m2!1sen!2sid!4v1681234567890"
          width="100%"
          height="200"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
