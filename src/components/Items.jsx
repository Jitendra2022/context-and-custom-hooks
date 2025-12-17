import useCart from "../hooks/useCart";
const Items = (props) => {
  const { items, setItems } = useCart();
  return (
    <div className="item-card">
      <h4>Product Name :{props.name}</h4>
      <h4>Price :{props.price}</h4>
      <button
        onClick={() =>
          setItems([...items, { name: props.name, price: props.price }])
        }
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Items;
