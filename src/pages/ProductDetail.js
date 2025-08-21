import { use, useState } from "react";
import { shippingPolicy } from "../Data/products.js";

function ProductDetail({ products }) {
  return (
    <div className="product_details_container">
      {products.map((product, index) => (
        <div className="product_details" key={index}>
          <h3>{product.title}</h3>
          <img src={product.image} alt={product.title} />
          <p className="price">
            ${product.price.current.toFixed(2)}
            <span className="regular price">
              {" "}
              ${product.price.regular.toFixed(2)}
            </span>
          </p>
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
        <p>{product.longDescription}</p>
        <ul className="accordion_details">
          <li>
            <strong>Material:</strong> {product.details.material}
          </li>
          <li>
            <strong>Fit:</strong> {product.details.fit}
          </li>
          <li>
            <strong>Style:</strong> {product.details.style}
          </li>
          <li>
            <strong>Care:</strong> {product.details.care}
          </li>
        </ul>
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
