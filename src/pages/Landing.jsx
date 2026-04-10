import styles from "./Landing.module.css";
import Typewriter from "typewriter-effect";
import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
  FaServer,
  FaWordpress,
  FaFileCode,
} from "react-icons/fa";
const Landing = () => {
  return (
    <>
      <section className={styles.heroSection}>
        <div className={styles.heroDiv}>
          <h1 className={styles.text1}> Hello!</h1>
          <h2 className={styles.head}>
            I Am a {""}
            <span className={styles.Typewriter}>
              <Typewriter
                options={{
                  autoStart: true,
                  loop: true,
                  cursorStyle: "|",
                  deleteSpeed: 100,
                  delaySpeed: 1000,
                  strings: [
                    "Mern Stack Developer",
                    "React Native Developer",
                    "Wordpress Designer",
                    "Elementor Designer",
                  ],
                }}
              />
            </span>
          </h2>

          <p className={styles.para}>
            I am a Web Developer with over 1 year of experience in building
            modern and responsive websites. My expertise includes the MERN stack
            along React Native for mobile app development.
          </p>

          <div className={styles.btn}>
            <button className={styles.btn1}> View Work</button>
            <button className={styles.btn2}> Hire Me</button>
          </div>
        </div>
      </section>

      <section className={styles.aboutSection}>
        <div className={styles.aboutimg}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg3UyfXliTOGwQEZ9q66aiTuWp9iysZIpfPg&s"
            alt=""
            className={styles.img}
          />
        </div>

        <div className={styles.aboutText}>
          <h1 className={styles.aboutHead}>
            MERN Stack | React Native | WordPress (Elementor)
          </h1>

          <p className={styles.aboutPara}>
            I am a creative and detail-oriented Modern Web Designer and MERN
            Stack Developer with experience in building modern web and mobile
            applications. I also work as a React Native Developer and have
            strong expertise in WordPress (Elementor) for designing and
            customizing professional websites. <br /> I specialize in creating
            responsive, user-friendly, and high-performance applications. I
            enjoy transforming ideas into real-world digital solutions using
            modern technologies and design principles.
          </p>

          <div className={styles.skil}>
            <li className={styles.list}>
              Frontend{" "}
              <span className={styles.detalis}>
                :React.js, HTML, CSS, JavaScript
              </span>
            </li>

            <li className={styles.list}>
              Backend{" "}
              <span className={styles.detalis}>:Node.js, Express.js</span>
            </li>
            <li className={styles.list}>
              Database <span className={styles.detalis}> :MongoDB</span>
            </li>
            <li className={styles.list}>
              Mobile Development
              <span className={styles.detalis}> :React Native</span>
            </li>
            <li className={styles.list}>
              CMS
              <span className={styles.detalis}> :WordPress (Elementor)</span>
            </li>
          </div>
          <button className={styles.aboutBtn}> Download CV</button>
        </div>
      </section>

      <section className={styles.hire}>
        <h2 className={styles.hireFreelancer}>
          I Am Available For Freelancer !
        </h2>
        <button className={styles.aboutBtn}> Hire me</button>
      </section>

      <section className={styles.serviceSection}>
        <h2 className={styles.headService}>
          {" "}
          My<span className={styles.spanService}> Services</span>
        </h2>
        <div className={styles.grid}>
          <div className={styles.grids}>
            <div className={styles.icons}>
              {" "}
              <FaCode />
            </div>
            <h3 className={styles.ServiceHead}>Web Development</h3>
            <p className={styles.servicePara}>
              {" "}
              I build modern, responsive, and high-performance websites using
              MERN Stack (MongoDB, Express, React, Node.js). I focus on clean UI
              and smooth user experience.
            </p>
          </div>
          <div className={styles.grids}>
            <div className={styles.icons}>
              {" "}
              <FaLaptopCode />
            </div>
            <h3 className={styles.ServiceHead}>Frontend Development</h3>
            <p className={styles.servicePara}>
              {" "}
              I create interactive and dynamic user interfaces using React.js
              and modern JavaScript (ES6+), ensuring fast and responsive web
              applications.
            </p>
          </div>
          <div className={styles.grids}>
            <div className={styles.icons}>
              {" "}
              <FaMobileAlt />
            </div>
            <h3 className={styles.ServiceHead}>Mobile App Development</h3>
            <p className={styles.servicePara}>
              {" "}
              I develop cross-platform mobile applications using React Native
              with smooth performance and native-like experience.
            </p>
          </div>
          <div className={styles.grids}>
            <div className={styles.icons}>
              {" "}
              <FaServer />
            </div>
            <h3 className={styles.ServiceHead}>Backend Development</h3>
            <p className={styles.servicePara}>
              {" "}
              I build secure and scalable backend systems using Node.js and
              Express.js with REST APIs and database integration.
            </p>
          </div>
          <div className={styles.grids}>
            <div className={styles.icons}>
              {" "}
              <FaWordpress />
            </div>
            <h3 className={styles.ServiceHead}>WordPress & Elementor Design</h3>
            <p className={styles.servicePara}>
              {" "}
              I design and customize professional websites using WordPress and
              Elementor, creating clean and attractive layouts for businesses.
            </p>
          </div>
          <div className={styles.grids}>
            <div className={styles.icons}>
              {" "}
              <FaFileCode />
            </div>
            <h3 className={styles.ServiceHead}>Clean & Optimized Code</h3>
            <p className={styles.servicePara}>
              {" "}
              I write clean, reusable, and optimized code to ensure better
              performance, maintainability, and scalability.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Landing;
