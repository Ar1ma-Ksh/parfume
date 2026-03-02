import React from "react";
import styles from "./Header.module.scss";
import logo from "../../../assets/img/logo.svg";
import {
  HeartOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from "@ant-design/icons";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav}>
          <div className={styles.logo}>
            <h1>ENSCENT</h1>
          </div>
          <ul>
            <li>HOME</li>
            <li>PRODUCTS</li>
            <li>ABOUT</li>
          </ul>
          <div className={styles.actions}>
            <UserOutlined />
            <HeartOutlined />
            <ShoppingCartOutlined />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
