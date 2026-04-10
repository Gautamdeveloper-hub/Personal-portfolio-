import styles from './Navbar.module.css'
const Footer = () => {
  return (
    <footer className={`${styles.footer}`}>
      <p className={styles.footerPara}>
        {" "} {/* {""} this is for space */}
        CopyRight © 2026 GauDev | All Rights Reserved
        {" "}
      </p>
    </footer>
  );
}

export default Footer
