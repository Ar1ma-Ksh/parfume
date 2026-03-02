import React from "react";
import styles from "./HomeBanner.module.scss";
import { useParfume } from "../store/store";

const HomeBanner = () => {
  const { parfumes, next, prev, index } = useParfume();

  const visible = [];
  for (let i = 0; i < 4; i++) {
    const indexParfume = (index + i) % parfumes.length;
    visible.push(parfumes[indexParfume]);
  }

  return (
    <div className={styles.home}>
      <button onClick={prev}>←</button>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.visible}>
            {visible.map((parfume) => (
              <div key={parfume.id} className={styles.parfumes}>
                <div className={styles.nameParfume}>
                  <img src={parfume.image} alt="" />
                  <h3>{parfume.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <button onClick={next}>→</button>
    </div>
  );
};

export default HomeBanner;
