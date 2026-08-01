
import logo from "../src/assets/myntra.webp"
import headerStyles from "./Header.module.css";

const Header = () => {
  return (
    <div className={headerStyles.heading}>
      <img src={logo} alt="Myntra Logo" />

      <div className={headerStyles.option}>
        <button>Men</button>
        <button>Women</button>
        <button>KIDS</button>
        <button>HOME&LIVING</button>
        <button>BEAUTY</button>
        <button>STUDIO</button>
      </div>

      <input className={headerStyles.searchBox} placeholder="Search for products, brands and more" />

      <div className={headerStyles.actions}>
        <button>Profile</button>
        <button>Wishlist</button>
        <button>Bag</button>
      </div>
    </div>
  );
};



export default Header;