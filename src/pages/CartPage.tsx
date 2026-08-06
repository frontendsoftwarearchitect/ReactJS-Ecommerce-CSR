import { LuMinus, LuPlus } from "react-icons/lu";
import { RiDeleteBin5Line } from "react-icons/ri";
import { useCart } from "../hooks/useCart";
import type { CartItem } from "../types/cart";

export const CartPage = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  const total = cartItems.reduce(
    (acc: number, item: CartItem) => acc + item.price * item.quantity,
    0,
  );

  const totalItems = cartItems.reduce(
    (acc: number, item: CartItem) => acc + item.quantity,
    0,
  );

  return (
    <>
      <section className="innerWrapper">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="cartWrapper">
                {cartItems.length === 0 ? null : (
                  <div className="cartTitle">
                    <h1>Shopping Cart</h1>
                    <div className="cartProductsTotal">
                      <div className="totalTitle">
                        Subtotal ({totalItems} items)
                      </div>
                      <div className="totalPrice">$ {total.toFixed(2)}</div>
                    </div>
                  </div>
                )}

                <div className="cartProductsList">
                  {cartItems.length === 0 ? (
                    <>
                      <div className="cartIsEmpty">
                        <p>Cart is empty</p>
                      </div>
                    </>
                  ) : (
                    cartItems.map((item: CartItem, index: number) => (
                      <>
                        <div className="cartItemWrap" key={index}>
                          <div className="thumbnail">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              title={item.title}
                            />
                          </div>
                          <div className="contentInfo">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <div className="infoBox">
                              <div className="cartPrice">
                                $ {Number(item.price).toFixed(2)}
                              </div>
                              <div className="quantityAction">
                                <span
                                  className="actionButton"
                                  onClick={() => decreaseQuantity(item.id)}
                                >
                                  <LuMinus />
                                </span>
                                <span className="actionQuantity">
                                  {item.quantity}
                                </span>
                                <span
                                  className="actionButton"
                                  onClick={() => increaseQuantity(item.id)}
                                >
                                  <LuPlus />
                                </span>
                              </div>
                              <div
                                className="cartRemove"
                                onClick={() => removeFromCart(item.id)}
                              >
                                Delete <RiDeleteBin5Line />
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    ))
                  )}
                </div>
                {cartItems.length === 0 ? null : (
                  <div className="cartProductsTotal">
                    <div className="totalTitle">
                      Subtotal ({totalItems} items)
                    </div>
                    <div className="totalPrice">$ {total.toFixed(2)}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
