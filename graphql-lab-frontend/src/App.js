import React, { useState, useEffect } from 'react';
import { request, gql } from 'graphql-request';
import './App.css';

const endpoint = 'http://localhost:5000/graphql';

const GET_PRODUCTS = gql`
  {
    products {
      id
      name
      price
    }
  }
`;

const ADD_PRODUCT = gql`
  mutation AddProduct($name: String, $price: Float) {
    addProduct(name: $name, price: $price) {
      id
      name
      price
    }
  }
`;

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '' });

  useEffect(() => {
    request(endpoint, GET_PRODUCTS)
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;

    await request(endpoint, ADD_PRODUCT, {
      name: form.name,
      price: parseFloat(form.price)
    });

    const data = await request(endpoint, GET_PRODUCTS);
    setProducts(data.products);
    setForm({ name: '', price: '' });
  };

  return (
    <div className="container">
      <h2>GraphQL Product Catalog</h2>

      <form className="product-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          step="0.01"
          placeholder="Price ($)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <button type="submit">Add Product</button>
      </form>

      <ul className="product-list">
        {products.map((p) => (
          <li key={p.id} className="product-item">
            <span className="product-name">{p.name}</span>
            <span className="product-price">${p.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
