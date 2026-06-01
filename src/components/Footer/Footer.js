/**
 * Footer.js — Improved
 *
 * Changes:
 * 1. Removed react-jss — replaced with a simple inline style
 *    (no library needed for a single-rule footer)
 * 2. Added <footer> semantic element for accessibility and SEO
 */

const footerStyle = {
  marginTop: "2rem",
  marginBottom: "1rem",
  textAlign: "center",
  color: "#6c757d",
  fontSize: "0.9rem",
};

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer style={footerStyle}>
      CessyRona Studio — Copyright &copy; {year}
    </footer>
  );
};

export default Footer;