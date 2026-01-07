import React from 'react';
import useFetch from './useFetch';
import './App.css'; // See CSS below

const App = () => {
  const url = "https://api.escuelajs.co/api/v1/products";
  const { data: products, loading, error } = useFetch(url);

  if (loading) return <div className="status">Loading...</div>;
  if (error) return <div className="status error">Error: {error}</div>;

  return (
    <div className="container">
      <h1 className="title">Photos / Products</h1>
      <div className="product-grid">
        {products && products.slice(0, 12).map((product) => (
          <div key={product.id} className="product-card">
            <img 
              src={product.images[0]} 
              alt={product.title} 
              className="product-image" 
              onError={(e) => { e.target.src = 'https://via.placeholder.com/150'; }}
            />
            <div className="product-info">
              <p className="product-title">{product.title}</p>
              <p className="product-price">${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;