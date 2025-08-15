// Footer.jsx
import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Cột 1 - Logo & mô tả */}
        <div style={styles.column}>
          <h2 style={styles.logo}>MyWebsite</h2>
          <p style={styles.text}>
            Chúng tôi mang đến những sản phẩm và dịch vụ chất lượng cao.
          </p>
        </div>

        {/* Cột 2 - Liên kết nhanh */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Liên kết nhanh</h3>
          <a href="/" style={styles.link}>Trang chủ</a>
          <a href="/about" style={styles.link}>Về chúng tôi</a>
          <a href="/services" style={styles.link}>Dịch vụ</a>
          <a href="/contact" style={styles.link}>Liên hệ</a>
        </div>

        {/* Cột 3 - Liên hệ */}
        <div style={styles.column}>
          <h3 style={styles.heading}>Liên hệ</h3>
          <p style={styles.text}>📍 123 Đường ABC, TP HCM</p>
          <p style={styles.text}>📞 0123 456 789</p>
          <p style={styles.text}>✉ contact@mywebsite.com</p>
        </div>
      </div>

      {/* Dòng bản quyền */}
      <div style={styles.bottom}>
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#222",
    color: "#fff",
    padding: "40px 20px 20px",
    fontFamily: "sans-serif"
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  column: {
    flex: "1 1 250px",
    marginBottom: "20px"
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "10px"
  },
  heading: {
    fontSize: "18px",
    marginBottom: "10px",
    borderBottom: "2px solid #555",
    paddingBottom: "5px"
  },
  link: {
    display: "block",
    color: "#ccc",
    textDecoration: "none",
    marginBottom: "6px",
    fontSize: "14px"
  },
  text: {
    fontSize: "14px",
    color: "#ccc",
    margin: "4px 0"
  },
  bottom: {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "14px",
    borderTop: "1px solid #444",
    paddingTop: "10px",
    color: "#aaa"
  }
};

export default Footer;
