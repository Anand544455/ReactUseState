
import footerStyles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={footerStyles.footer}>
      <div className={footerStyles.columns}>
        <div className={footerStyles.column}>
          <h3 className={footerStyles.columnTitle}>Online Shopping</h3>
          <ul>
            <li>Men</li>
            <li>Women</li>
            <li>Kids</li>
            <li>Home & Living</li>
            <li>Beauty</li>
            <li>Gift Cards</li>
          </ul>
        </div>

        <div className={footerStyles.column}>
          <h3 className={footerStyles.columnTitle}>Customer Policies</h3>
          <ul>
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Track Orders</li>
            <li>Shipping</li>
            <li>Cancellation</li>
            <li>Returns</li>
          </ul>
        </div>

        <div className={footerStyles.column}>
          <h3 className={footerStyles.columnTitle}>Company</h3>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Corporate Information</li>
          </ul>
        </div>

        <div className={footerStyles.column}>
          <h3 className={footerStyles.columnTitle}>Experience Myntra App</h3>
          <ul>
            <li>Download on App Store</li>
            <li>Get it on Google Play</li>
          </ul>
        </div>
      </div>

      <div className={footerStyles.bottomBar}>
        <div className={footerStyles.social}>
          <span>Facebook</span>
          <span>Instagram</span>
          <span>Twitter</span>
        </div>
        <p className={footerStyles.copyright}>
          © 2026 Ye text sirf test ke liye hai. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;