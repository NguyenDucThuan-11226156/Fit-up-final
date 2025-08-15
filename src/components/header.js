// Header.jsx
import React from "react";

function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>MyWebsite</div>
      <nav style={styles.nav}>
        <a href="/" style={styles.navItem}>Home</a>
        <a href="/about" style={styles.navItem}>About</a>
        <a href="/services" style={styles.navItem}>Services</a>
        <a href="/contact" style={styles.navItem}>Contact</a>
      </nav>
      <button style={styles.loginBtn}>Login</button>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#0d6efd",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold"
  },
  nav: {
    display: "flex",
    gap: "15px"
  },
  navItem: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px"
  },
  loginBtn: {
    backgroundColor: "white",
    color: "#0d6efd",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default Header;
