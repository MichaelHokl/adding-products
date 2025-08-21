function Homepage({ products }) {
  return (
    <div className="hero">
      <h1>Welcome to React Shop</h1>
      <h2>
        Sell your products <strong>without</strong> a transaction fee.
      </h2>

      <p>Simply add your products and get paid.</p>

      {products.length === 0 ? (
        <a href="/add-products">Add Your First Product</a>
      ) : (
        <div>
          <h2>Recently Added</h2>
          <ul>
            {products.map((product) => (
              <li>
                <img src={product.image} alt="product.title" />
                <p></p>
                <span>Price: </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Homepage;
