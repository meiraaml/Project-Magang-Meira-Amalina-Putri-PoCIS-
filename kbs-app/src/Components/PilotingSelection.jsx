import React, { useState } from "react";
import styles from "./PilotingSelection.module.css";
import { FaShip } from "react-icons/fa";
import { FiArrowLeft } from "react-icons/fi";

export default function PilotingSelection({ onBack, onNext }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedShip, setSelectedShip] = useState(null);

  const ships = [
    { name: "BG. EWAN 30", discharge: "372250" },
    { name: "BG. PERMATA PLA 3312", discharge: "372250" },
    { name: "MV. EVER GRACE", discharge: "372250" },
    { name: "MV. OCEAN UNIVERSE", discharge: "372250" },
    { name: "BG. BERLIAN PACIFIC II", discharge: "372250" },
    { name: "MT. HAYUMI SEIKO 3", discharge: "372250" },
    { name: "BG. LKH 2882", discharge: "372250" },
    { name: "BG. NADIA 1", discharge: "372250" },
    { name: "MT. HAYUMI SEIKO 1", discharge: "372250" },
    { name: "BG. BERLIAN PACIFIC IV", discharge: "372250" },
  ];

  const filteredShips = ships.filter((ship) =>
    ship.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectShip = (ship) => {
    setSelectedShip(ship);
  };

  const handleNext = () => {
    if (selectedShip) {
      if (onNext) onNext(selectedShip);
    } else {
      alert("Silakan pilih kapal terlebih dahulu!");
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>
          <FiArrowLeft /> Kembali
        </button>
        <h2 className={styles.title}>Pilih Kapal Anda</h2>
      </div>

      {/* Search Input */}
      <input
        type="text"
        className={styles.search}
        placeholder="Cari Kapal Anda .."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* List Kapal */}
      <div className={styles.list}>
        {filteredShips.length > 0 ? (
          filteredShips.map((ship, index) => (
            <div
              key={index}
              className={`${styles.card} ${
                selectedShip?.name === ship.name ? styles.activeCard : ""
              }`}
              onClick={() => handleSelectShip(ship)}
            >
              <FaShip className={styles.shipIcon} />
              <div>
                <p className={styles.shipName}>{ship.name}</p>
                <span className={styles.discharge}>
                  Discharge : {ship.discharge}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className={styles.notFound}>Kapal tidak ditemukan</p>
        )}
      </div>

      {/* Button di bawah */}
      <div className={styles.footer}>
        <button className={styles.button} onClick={handleNext}>
          Selanjutnya
        </button>
      </div>
    </div>
  );
}
