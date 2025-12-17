import Items from "./components/Items";
import Cart from "./components/Cart";
const App = () => {
  return (
    <>
      <Items name="MacBook" price={100000} />
      <Items name="PenDrive" price={4000} />
      <Items name="Mobile" price={35000} />
      <Cart/>
    </>
  );
};

export default App;
