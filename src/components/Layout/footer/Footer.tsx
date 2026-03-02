import React from "react";
import styles from "./Footer.module.scss";
import {
  FacebookFilled,
  FacebookOutlined,
  InstagramFilled,
  InstagramOutlined,
} from "@ant-design/icons";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.leftChunk}>
            <h2>OFFERS AND TRENDS</h2>
            <h1>Newsletter Application</h1>
            <p>
              Enter your email address and let us notify you about news and
              discounts...
            </p>
            <div className={styles.form}>
              <input type="text" placeholder="Your e-mail" />
              <button>SIGN UP</button>
            </div>
          </div>
          <div className={styles.rightChunk}>
            <h2>STAY UP TO DATE</h2>
            <h1>Follow Us</h1>
            <p>
              Become part of our friends on social networks and find out first
              about the discounts and novelties that we announce
            </p>
            <div className={styles.socialMedias}>
              <InstagramOutlined />
              <FacebookOutlined />
            </div>
          </div>
        </div>
      </div>
      ;
    </footer>
  );
};

export default Footer;
