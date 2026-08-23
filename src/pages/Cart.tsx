import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalPrice,
  } = useCart();

  if (items.length === 0) {
    return (
      <>
        <style>{`
          .empty-cart {
            text-align: center;
            margin-top: 100px;
          }

          .empty-cart h2 {
            font-size: 30px;
          }

          .empty-cart a {
            display: inline-block;
            margin-top: 15px;
            padding: 12px 20px;
            background: #222;
            color: white;
            text-decoration: none;
            border-radius: 6px;
          }
        `}</style>

        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>No Items in Cart</p>
          <Link to="/">Continue Shopping</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        .cart-container {
          max-width: 1100px;
          margin: 40px auto;
          padding: 20px;
        }

        .cart-container h1 {
          margin-bottom: 30px;
          font-size: 32px;
        }

        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px;
          border-radius: 12px;
          background: white;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
        }

        .cart-image {
          width: 100px;
          height: 100px;
          object-fit: contain;
        }

        .cart-info {
          flex: 1;
        }

        .cart-info h3 {
          margin: 0 0 10px;
          font-size: 17px;
        }

        .cart-info p {
          font-size: 18px;
          font-weight: bold;
        }

        .quantity-control {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .quantity-control button {
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 6px;
          background: #222;
          color: white;
          font-size: 20px;
          cursor: pointer;
        }

        .quantity-control button:hover {
          opacity: 0.8;
        }

        .quantity-control span {
          font-size: 17px;
          font-weight: bold;
        }

        .item-total {
          font-size: 18px;
          font-weight: bold;
          min-width: 80px;
        }

        .remove-btn,
        .clear-btn {
          border: none;
          padding: 10px 16px;
          border-radius: 6px;
          cursor: pointer;
          background: #dc3545;
          color: white;
          font-weight: bold;
        }

        .remove-btn:hover,
        .clear-btn:hover {
          opacity: 0.85;
        }

        .cart-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 30px;
          padding: 20px;
          border-radius: 12px;
          background: #f5f5f5;
        }

        @media (max-width: 768px) {
          .cart-item {
            flex-wrap: wrap;
          }

          .cart-image {
            width: 80px;
            height: 80px;
          }

          .cart-summary {
            flex-direction: column;
            gap: 15px;
          }
        }
      `}</style>

      <div className="cart-container">
        <h1>Your Cart</h1>

        <div className="cart-items">
          {items.map(({ product, quantity }) => (
            <div className="cart-item" key={product.id}>
              <img
                src={product.image}
                alt={product.title}
                className="cart-image"
              />

              <div className="cart-info">
                <h3>{product.title}</h3>
                <p>${product.price.toFixed(2)}</p>
              </div>

              <div className="quantity-control">
                <button
                  onClick={() =>
                    updateQuantity(product.id, quantity - 1)
                  }
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() =>
                    updateQuantity(product.id, quantity + 1)
                  }
                >
                  +
                </button>
              </div>

              <p className="item-total">
                ${(product.price * quantity).toFixed(2)}
              </p>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(product.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <button className="clear-btn" onClick={clearCart}>
            Clear Cart
          </button>

          <h2>Total: ${totalPrice.toFixed(2)}</h2>
        </div>
      </div>
    </>
  );
}

export default Cart;