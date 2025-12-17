import useCart from "../hooks/useCart";
const Cart = () => {
  const { items } = useCart();
  const total = items.reduce((a, b) => a + b.price, 0);
  return (
    <>
      <h1>Cart</h1>

      {items?.length === 0 && <h3>Your cart is empty</h3>}

      {items?.map((item, index) => (
        <div key={index}>
          <h4>Product: {item?.name}</h4>
          <h4>Price: {item?.price}</h4>
        </div>
      ))}
      <h1>Total Bill : {total}</h1>
    </>
  );
};

export default Cart;
