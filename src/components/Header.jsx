import { Menu } from 'lucide-react';
 import styles from "./Navbar.module.css";
import { useState } from 'react';
const Header = () => {

   const [menu ,setMenu] =useState(false)
  return (
    <header className={styles.header}>
      <span className={styles.logo}>
        Gau<span className={styles.logo1}>Dev</span>
      </span>

      <nav className={styles.navbar} >
        <ul className={`${styles.list} ${menu ? styles.activemenu:''} `}>
          <li className={styles.navList}>
            {" "}
            <a href="" className={styles.link}>
              {" "}
              Home
            </a>
          </li>
          <li className={styles.navList}>
            {" "}
            <a href="" className={styles.link}>
              {" "}
              About{" "}
            </a>
          </li>
          <li className={styles.navList}>
            {" "}
            <a href="" className={styles.link}>
              {" "}
              Services
            </a>
          </li>
          <li className={styles.navList}>
            {" "}
            <a href="" className={styles.link}>
              {" "}
              Resume
            </a>
          </li>
          <li className={styles.navList}>
            {" "}
            <a href="" className={styles.link}>
              {" "}
              Portfolio
            </a>
          </li>
          <li className={styles.navList}>
            {" "}
            <a href="" className={styles.link}>
              {" "}
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <div className={styles.menu}  onClick={() => setMenu(!menu)}>
        <Menu/>
      </div>

    </header>
  );
}

export default Header
