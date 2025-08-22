import { useState } from "react";

function Navigation({ cart, amountToAdd }) {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const [cartIsOpen, setCartIsOpen] = useState(false);

  function handleOpenMenu() {
    setMenuIsOpen((open) => (open ? false : true));
    setCartIsOpen(false);
  }
  function handleOpenCart() {
    setCartIsOpen((open) => (open ? false : true));
    setMenuIsOpen(false);
  }
  return (
    <Navbar
      isOpen={{ menuIsOpen, cartIsOpen }}
      setIsOpen={{ setMenuIsOpen, setCartIsOpen }}
      onOpenMenu={handleOpenMenu}
      onOpenCart={handleOpenCart}
      amountToAdd={amountToAdd}
      cart={cart}
    />
  );
}

function Navbar({ isOpen, onOpenMenu, onOpenCart, cart, amountToAdd }) {
  const { menuIsOpen, cartIsOpen } = isOpen;
  const num = cart.length;
  return (
    <header>
      <nav>
        <div className="logo">React Shop</div>
        <div className="nav_button_container">
          <div className="cart_amount_icon">{num}</div>
          <button onClick={onOpenCart}>
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
          <button onClick={onOpenMenu}>
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
        <div
          className={
            menuIsOpen ? "nav_link_container --active" : "nav_link_container"
          }
        >
          <Menu onOpen={onOpenMenu} />
          <div
            className={
              cartIsOpen ? "cart_container --active" : "cart_container"
            }
          >
            <CartSidePanel
              onOpen={onOpenCart}
              cart={cart}
              amountToAdd={amountToAdd}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
function Menu({ onOpen }) {
  return (
    <>
      <button className="close_button" onClick={onOpen}>
        <i className="fa-solid fa-times"></i>
      </button>
      <div className="logo">React Shop</div>
      <ul className="nav_links">
        <li>
          <a href="#hero">Home</a>
        </li>
        <li>
          <a href="#product-page">View Products</a>
        </li>
      </ul>
    </>
  );
}

function CartSidePanel({ onOpen, cart, amountToAdd }) {
  const subTotal = cart.reduce((acc, cur) => {
    return acc + cur.price.current * cur.amount;
  }, 0);
  const taxes = subTotal * 0.08;
  const total = taxes + subTotal;
  return (
    <>
      <button className="close_button" onClick={onOpen}>
        <i className="fa-solid fa-times"></i>
      </button>
      <div className="logo">React Shop</div>
      <ul className="nav_links">
        {cart.map((product) => (
          <li key={product.name} className="cart_product_container">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <div className="quantity_control">
              <p className="cart_price">
                ${(product.price.current * product.amount).toFixed(2)}
              </p>
            </div>
          </li>
        ))}

        <div className="cart_pricing">
          <p>
            SubTotal: <span>${subTotal}</span>
          </p>
          <p>
            Taxes: <span>${taxes.toFixed(2)}</span>
          </p>
          <p>
            Total: <span>${total}</span>
          </p>
        </div>
      </ul>
    </>
  );
}
export default Navigation;
