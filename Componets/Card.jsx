import React from "react";
import styles from "./Myntra.module.css";

const CardOne = (props) => {
  return (
    <section className={styles.card}>
      <img src={props.image} alt={props.cloth} />
      <h2 className={styles.title}>{props.cloth}</h2>
      <h1 className={styles.discount}>{props.offer}</h1>

      <div className={styles.priceSection}>
        <span className={styles.price}>₹{props.price}</span>
        <span className={styles.mrp}>₹{props.mrp}</span>
      </div>

      <h2 className={styles.shopNow}>Shop Now</h2>
      <p className={styles.testText}>Ye text sirf test ke liye hai</p>
    </section>
  );
};

const Card = ({ cardData }) => {
  return (
    <div className={styles.container}>
      {cardData.map((item) => (
        <CardOne
          key={item.id}
          cloth={item.cloth}
          offer={item.offer}
          price={item.price}
          mrp={item.mrp}
          image={item.image}
        />
      ))}
    </div>
  );
};

export default Card;