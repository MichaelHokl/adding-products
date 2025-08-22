import { use, useState } from "react";
import { shippingPolicy } from "../Data/products.js";

function ProductDetail({
  products,
  onAddToCart,
  amount,
  setAmountToAdd,
  addAmount,
  subtractAmount,
}) {
  return (
    <div className="product_details_container">
      {products.map((product, index) => (
        <div className="product_details" key={product.id}>
          <h3>{product.title}</h3>
          <img src={product.image} alt={product.title} />
          <p className="price">
            ${product.price.current.toFixed(2)}
            <span className="regular price">
              {" "}
              ${product.price.regular.toFixed(2)}
            </span>
          </p>
          <div className="adding_to_cart">
            <button
              className="add_to_cart_button"
              onClick={() => onAddToCart(product)}
            >
              Add To Cart
            </button>
            <button
              className="amount_button"
              onClick={() => addAmount(product.id)}
            >
              +
            </button>
            <input
              type="number"
              min="1"
              value={amount[product.id] || 1}
              onChange={(e) =>
                setAmountToAdd((prev) => ({
                  ...prev,
                  [product.id]: parseInt(e.target.value) || 1,
                }))
              }
            ></input>
            <button
              className="amount_button"
              onClick={() => subtractAmount(product.id)}
            >
              -
            </button>
          </div>
          <p>{product.shortDescription}</p>
          <div className="accordion">
            <Accordion product={product} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Accordion({ product }) {
  const [curOpen, setCurOpen] = useState(null);
  return (
    <div>
      <AccordionItem
        title="Product Details"
        num={0}
        curOpen={curOpen}
        onOpen={setCurOpen}
      >
        <p>{product.longDesc}</p>
      </AccordionItem>
      <AccordionItem
        title="Shipping details"
        num={1}
        curOpen={curOpen}
        onOpen={setCurOpen}
      >
        <p>{shippingPolicy.generalInfo}</p>
        <p>
          <strong>Processing:</strong> {shippingPolicy.processingTime}
        </p>
        <ul className="accordion_details">
          {shippingPolicy.shippingMethods.map((method, i) => (
            <li key={i}>
              {method.method} — {method.cost} ({method.estimatedDelivery})
            </li>
          ))}
        </ul>
        <p>
          <strong>International:</strong>{" "}
          {shippingPolicy.internationalShipping.availability}
        </p>
        <p>{shippingPolicy.tracking}</p>
      </AccordionItem>
    </div>
  );
}

function AccordionItem({ title, num, curOpen, onOpen, children }) {
  const isOpen = num === curOpen;
  function handleOpen() {
    onOpen(isOpen ? null : num);
  }
  return (
    <div className="accordion_item">
      <h4
        className={isOpen ? "--open_header" : null}
        onClick={handleOpen}
        style={{ cursor: "pointer" }}
      >
        {title}
      </h4>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
}

export default ProductDetail;
