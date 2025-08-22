function Homepage({ products }) {
  return (
    <div id="hero" className="hero">
      <h1>Welcome to React Shop</h1>
      <h2>
        Sell your products <strong>without</strong> a transaction fee.
      </h2>

      <p>Simply add your products and get paid.</p>

      <a href="#add_products">Add A Product</a>
    </div>
  );
}

export default Homepage;
