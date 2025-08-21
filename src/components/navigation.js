function Navigation() {
  return (
    <header>
      <nav>
        <div className="logo">React Shop</div>
        <div className="nav_button_container">
          <button>
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
          <button>
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
        <ul className="">
          <li>
            <a href="/">Add Products</a>
          </li>
          <li>
            <a href="/product-page">View Products</a>
          </li>
          <li>
            <a href="/add-products">Add Products</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;
