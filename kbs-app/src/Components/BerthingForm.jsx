import React, { useState } from "react";
import styles from "./BerthingForm.module.css";
import { FiArrowLeft } from "react-icons/fi";

export default function BerthingForm({onBack}) {
  const [tugboats] = useState([
    { id: 1092, name: "Tugboat 1092", status: "Hapus" },
    { id: 1093, name: "Tugboat 1093", status: "Hapus" },
  ]);

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <FiArrowLeft className={styles.backIcon} onClick={onBack}/>
        <h2>BERTHING</h2>
      </div>
      <p className={styles.subText}>
        Pastikan Anda melengkapi semua informasi dibawah
      </p>

      {/* Origin */}
      <label className={styles.label}>Origin</label>
      <input type="text" value="Laut" className={styles.input} readOnly />

      {/* Destination */}
      <label className={styles.label}>Destination</label>
      <input type="text" value="Dermaga 1" className={styles.input} readOnly />

      {/* Pilot Name */}
      <label className={styles.label}>Pilot Name</label>
      <select className={styles.select}>
        <option>Anonymous</option>
        <option>Pilot A</option>
        <option>Pilot B</option>
      </select>

      {/* Tugboat */}
      <label className={styles.label}>Tugboat</label>
      <select className={styles.select}>
        <option>Pilih Tugboat ...</option>
        <option>Tugboat 1</option>
        <option>Tugboat 2</option>
        <option>Tugboat 3</option>
        <option>Tugboat 4</option>
      </select>
      <p className={styles.helperText}>
        Klik pada box untuk menambahkan data tugboat
      </p>

      {/* Tugboat List */}
      <div className={styles.tugboatList}>
        {tugboats.map((tb) => (
          <div key={tb.id} className={styles.tugboatItem}>
            <span>{tb.name}</span>
            <span className={styles.delete}>{tb.status}</span>
          </div>
        ))}
      </div>

      {/* Aktivitas */}
      <label className={styles.label}>Pilih Aktivitas</label>
      <select className={styles.select}>
        <option>Pilih Aktivitas ...</option>
        <option>Pilot on Board</option>
        <option>Start Towing</option>
        <option>Stop Towing</option>
        <option>Pilot off Board</option>
      </select>

      {/* Button */}
      <button className={styles.submitBtn}>Simpan Kegiatan</button>
    </div>
  );
}
