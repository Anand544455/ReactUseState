import { useState } from "react";
import Header from "../Componets/Header";
import Card from "../Componets/Card";
import Footer from "../Componets/Fotter";
import Sort from "../Componets/Sort";
import cardData from "../Componets/cardData";

const App = () => {
  const [items, setItems] = useState(cardData);

  const sortByPrice = () => {
    const sorted = [...items].sort((a, b) => a.price - b.price);
    setItems(sorted);
  };

  return (
    <>
      <Header />
      <Sort onSort={sortByPrice} />
      <Card cardData={items} />
      <Footer />
    </>
  );
};

export default App;