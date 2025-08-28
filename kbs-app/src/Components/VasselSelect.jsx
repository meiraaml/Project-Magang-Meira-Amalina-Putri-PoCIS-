import React from "react";
import styles from "./VasselSelect.module.css";
import { FiArrowLeft } from "react-icons/fi";
import { GiCargoShip } from "react-icons/gi";

export default function VasselSelect({ onBack }) {
  const activities = [
    { name: "First Line Fast", code: "VMACBF" },
    { name: "All Fast", code: "VMAFS" },
    { name: "First Commerce", code: "VMSITW" },
    { name: "Complete", code: "VMENW" },
    { name: "Cast Off", code: "VMACD" },
    { name: "Pause Work For Shifting", code: "VSHPW" },
    { name: "Shifting Out", code: "VSCOF" },
    { name: "Resume Work For Shifting", code: "VSRWK" },
    { name: "Shifting In", code: "VSLFN" },
    { name: "Remarks", code: "VSRMK" },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <FiArrowLeft className={styles.backIcon} onClick={onBack} />
        <h2>VESSEL ACTIVITY</h2>
      </div>

      {/* Vessel Card */}
      <div className={styles.vesselCard}>
        <GiCargoShip className={styles.shipIcon} />
        <div>
          <h3 className={styles.vesselTitle}>BG. BERLIAN PACIFIC IV</h3>
          <p className={styles.vesselSub}>KRAKATAU BANDAR SAMUDRA PT.</p>
          <p className={styles.vesselInfo}>371584 | PNSE0243</p>
        </div>
      </div>

      {/* List Kegiatan */}
      <h4 className={styles.sectionTitle}>List Kegiatan</h4>
      <p className={styles.helperText}>
        Click pada menu untuk mengisi informasi kegiatan
      </p>

      <div className={styles.activityList}>
        {activities.map((act, index) => (
          <div key={index} className={styles.activityCard}>
            <GiCargoShip className={styles.activityIcon} />
            <span className={styles.activityName}>{act.name}</span>
            <small className={styles.activityCode}>{act.code}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
