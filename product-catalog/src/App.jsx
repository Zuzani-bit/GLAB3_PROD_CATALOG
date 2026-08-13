import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get products from the API
  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products.");
        setLoading(false);
      });

  }, []);

  // Handle the search box
  function handleSearch(event) {
    setSearchQuery(event.target.value);
  }

  // Filter products by name
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app">

      <h1>Product Catalog</h1>

      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleSearch}
      />

      {loading && <p>Loading products...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="product-list">

          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.title}
              />
              <h2>{product.title}</h2>
              <p>R {product.price}</p>
              <p>{product.category}</p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default App;