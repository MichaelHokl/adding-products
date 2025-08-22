import { useState } from "react";

function AddProductForm({ products, cart, setState, setCart, form, setForm }) {
  const { title, price, shortDesc, longDesc } = form;

  function handleSubmit(e) {
    e.preventDefault();
    const newProduct = {
      id: crypto.randomUUID(),
      title,
      price: { current: parseFloat(price), regular: parseFloat(price) * 1.5 },
      shortDesc,
      longDesc,
    };
    setState([...products, newProduct]);
    setForm({
      title: "",
      price: "",
      shortDesc: "",
      longDesc: "",
    });
  }

  return (
    <form onSubmit={handleSubmit} id="add_products">
      <TitleInput value={title} setForm={setForm} />
      <PriceInput value={price} setForm={setForm} />
      <ShortDescInput value={shortDesc} setForm={setForm} />
      <LongDescInput value={longDesc} setForm={setForm} />
      <div className="submit_button_container">
        <button type="submit">Add Product</button>
      </div>
    </form>
  );
}

function TitleInput({ value, setForm }) {
  return (
    <div className="input_container">
      <label htmlFor="input_title">Product Title:</label>
      <input
        id="input_title"
        type="text"
        placeholder="e.g. Best TV Stand in the World"
        required
        value={value}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, title: e.target.value }))
        }
      />
    </div>
  );
}

function PriceInput({ value, setForm }) {
  return (
    <div className="input_container">
      <label htmlFor="number_input"> Product Price ($):</label>
      <input
        id="number_input"
        type="number"
        placeholder="e.g. 234"
        min={0}
        required
        value={value}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, price: e.target.value }))
        }
      />
    </div>
  );
}

function ShortDescInput({ value, setForm }) {
  return (
    <div>
      <p>This will be displayed right next to your product image.</p>
      <label htmlFor="shortDesc_input">Short Description:</label>
      <textarea
        id="shortDesc_input"
        required
        placeholder="Summarize your product."
        value={value}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, shortDesc: e.target.value }))
        }
      ></textarea>
    </div>
  );
}
function LongDescInput({ value, setForm }) {
  return (
    <div>
      <p>This will be the detailed description for the product.</p>
      <label htmlFor="longDescription_input">Long Description:</label>
      <textarea
        id="longDescription_input"
        required
        placeholder="Explain why the customer should buy it"
        value={value}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, longDesc: e.target.value }))
        }
      ></textarea>
    </div>
  );
}

export default AddProductForm;
