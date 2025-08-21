import "./index.css";
import AddProductForm from "./pages/AddProductForm.js";
import Navigation from "./components/navigation.js";
import Homepage from "./pages/Homepage.js";
import ProductDetail from "./pages/ProductDetail.js";
import { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  const [products, setProducts] = useState([
    {
      title: "Men's hat, Brown hat, cowboy hat",
      image: "https://m.media-amazon.com/images/I/71dWSzMsBpL._UY350_.jpg",
      price: {
        current: 34.95,
        regular: 59.95,
      },
      shortDescription:
        "Classic unisex hat crafted from durable cotton with an adjustable strap for a comfortable fit. Ideal for everyday wear, outdoor activities, and casual style.",
      longDescription:
        "Elevate your style with this classic unisex hat, designed for comfort, durability, and versatility. Made from high-quality, breathable cotton, this hat keeps you cool on sunny days while maintaining its shape wear after wear. The adjustable strap ensures a perfect fit for all head sizes, making it an ideal choice for men and women alike. Whether you're heading out for a casual day in the city, enjoying outdoor adventures, or simply adding a finishing touch to your outfit, this hat delivers effortless style. Its timeless design pairs seamlessly with any wardrobe, making it a must-have accessory for every season.",
      details: {
        material: "100% cotton",
        fit: "Adjustable strap for all head sizes",
        style: "Classic, unisex, versatile for any outfit",
        care: "Hand wash recommended to preserve shape and color",
      },
    },
  ]);
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({
    title: "",
    price: "",
    shortDesc: "",
    longDesc: "",
  });

  console.log(products);
  return (
    <div className="app">
      <Navigation />
      <Homepage products={products} />
      <AddProductForm
        state={{ form, products }}
        setState={{ setForm, setProducts }}
      />
      <ProductDetail products={products} />
    </div>
  );
}

export default App;
