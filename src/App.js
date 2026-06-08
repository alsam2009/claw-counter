import React, { useState } from "react";
import styles from "./App.module.css";

function App() {
  const [count, setCount] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const triggerAnim = () => setAnimKey((k) => k + 1);

  const increment = () => {
    setCount((c) => c + 1);
    triggerAnim();
  };

  const decrement = () => {
    setCount((c) => c - 1);
    triggerAnim();
  };

  const reset = () => {
    setCount(0);
    triggerAnim();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>AI Counter</h1>
        <p
          key={animKey}
          className={`${styles.count} ${
            count > 0 ? styles.pos : count < 0 ? styles.neg : ""
          }`}
        >
          {count}
        </p>

        <div className={styles.btnRow}>
          <button className={`${styles.btn} ${styles.dec}`} onClick={decrement}>
            −
          </button>
          <button className={`${styles.btn} ${styles.inc}`} onClick={increment}>
            +
          </button>
        </div>

        <button className={`${styles.btn} ${styles.reset}`} onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
