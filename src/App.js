import "./index.css";
import AddProductForm from "./pages/AddProductForm.js";
import Navigation from "./components/navigation.js";
import Homepage from "./pages/Homepage.js";
import ProductDetail from "./pages/ProductDetail.js";
import { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [amountToAdd, setAmountToAdd] = useState({});
  const [form, setForm] = useState({
    title: "",
    price: "",
    shortDesc: "",
    longDesc: "",
    amountToAdd: 1,
  });

  function addToCart(product) {
    const qty = amountToAdd[product.id] || 1;
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, amount: item.amount + qty } : item
        )
      );
    } else {
      setCart([...cart, { ...product, amount: qty }]);
    }
    setAmountToAdd((prev) => ({ ...prev, [product.id]: 1 }));
  }

  function addAmount(id) {
    setAmountToAdd((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  }

  function subtractAmount(id) {
    setAmountToAdd((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 1) - 1, 1),
    }));
  }

  return (
    <div className="app">
      <Navigation cart={cart} amountToAdd={amountToAdd} />
      <Homepage products={products} />
      <AddProductForm
        products={products}
        cart={cart}
        setState={setProducts}
        setCart={setCart}
        form={form}
        setForm={setForm}
      />
      <ProductDetail
        products={products}
        onAddToCart={addToCart}
        amount={amountToAdd}
        setAmountToAdd={setAmountToAdd}
        addAmount={addAmount}
        subtractAmount={subtractAmount}
      />
    </div>
  );
}

export default App;
