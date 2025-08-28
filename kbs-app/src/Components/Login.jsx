import React, { useState } from "react";
import styles from "./Login.module.css";
import { FaRegUser, FaLock } from "react-icons/fa";
import axios from "axios";
import qs from "qs"; // install: npm install qs

export default function Login({ onForgotPasswordClick, onLoginSuccess }) {
  const [username, setUsername] = useState(""); // ini sebenarnya NIK
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      alert("Please enter NIK and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://192.168.0.240/kipsinglewindow/server/api/users",
        qs.stringify({
          nik: username, // sesuai dengan API
          password: password,
        }),
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      console.log("Login success:", response.data);

      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }

      onLoginSuccess();
    } catch (error) {
      console.error("Login error:", error);
      alert("Login gagal. Periksa NIK dan password Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <img src="/icon/ks.png" alt="Logo KBS" className={styles.logo} />
        <h1 className={styles.title}>PoCIS</h1>
        <p className={styles.subtitle}>Port of Cigading Information System</p>

        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <p className={styles.nama}>NIK</p>
            <FaRegUser className={styles.icon} />
            <input
              type="text"
              placeholder="Masukkan NIK"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <p className={styles.nama}>Password</p>
            <FaLock className={styles.icon} />
            <input
              type="password"
              placeholder="Masukkan Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className={styles.forgot}>
            <button
              type="button"
              className={styles.forgotLink}
              onClick={onForgotPasswordClick}
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" className={styles.loginBtn} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className={styles.footer}>
          © 2025 - PT Krakatau Bandar Samudra
        </p>
      </div>
    </div>
  );
}
