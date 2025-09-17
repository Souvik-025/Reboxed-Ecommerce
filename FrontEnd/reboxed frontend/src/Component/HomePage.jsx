import React from 'react'
import './HomePage.css'
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigator = useNavigate();
  const onBuyClick = () => {
    navigator('/browseproduct');
  };
  const onSellClick = () => {
    navigator('/registerproduct');
  };
    console.log("HomePage component rendered");
  return (
    <>
    <div className="homepage">
      <header className="hero">
        <h1>Welcome to Reboxed</h1>
        <p>Buy & Sell quality products at affordable prices</p>
        <div className="cta-buttons">
          <button className="buy-btn" onClick={onBuyClick}>Browse Products</button>
          <button className="sell-btn" onClick={onSellClick}>Sell Your Product</button>
        </div>
      </header>

      <footer className="footer">
        <p>&copy; 2025 Reboxed. All rights reserved.</p>
      </footer>
    </div>
    </>
  )
}
