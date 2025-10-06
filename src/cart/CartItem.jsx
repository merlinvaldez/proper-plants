import CartItemQuantity from "./CartItemQuantity";

export default function CartItem({ item, removeFromCart, addTocart }) {
  return (
    <li className="cart-item">
      <div>
        {item.image} {item.name}
      </div>
      <CartItemQuantity
        item={item}
        removeFromCart={removeFromCart}
        addToCart={addTocart}
      ></CartItemQuantity>
    </li>
  );
}
