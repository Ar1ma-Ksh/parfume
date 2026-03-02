import React from "react";
import styles from "./Layout.module.scss";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import HomeBanner from "../../home/HomeBanner";
import Enscent from "../../home/enscent/Enscent";

const Layout = () => {
  return (
    <div>
      <Header />
      <div className={styles.main}>
        <Enscent />
        <HomeBanner />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
