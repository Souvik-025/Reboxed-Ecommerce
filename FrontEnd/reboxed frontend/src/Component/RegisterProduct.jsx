import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RegisterProduct() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const navigator = useNavigate();

  useEffect(() => {
    const onLogin = () => setIsLoggedIn(true);
    const onLogout = () => setIsLoggedIn(false);

    window.addEventListener('login', onLogin);
    window.addEventListener('logout', onLogout);

    if (!isLoggedIn) {
      navigator('/login');
    }

    return () => {
      window.removeEventListener('login', onLogin);
      window.removeEventListener('logout', onLogout);
    };
  }, []);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    productCategory: '',
  });

  const [images, setImages] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData();
    form.append("productDetail", new Blob([JSON.stringify(formData)], { type: "application/json" }));
    images.forEach((image) => {
      form.append("images", image);
    });

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:8080/user/addproduct', form, {
        headers: {
          'Content-Type': "multipart/form-data",
          Authorization: `Bearer ${token}`
        },
      });
      alert(response.data);
    } catch (error) {
      console.error("Error registering product:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      productCategory: ''
    });
    setImages([]);
  };

  // 🎨 Styling
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px',
    backgroundColor: '#f4f4f4',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif'
  };

  const formStyle = {
    width: '100%',
    maxWidth: '500px',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  };

  const legendStyle = {
    fontSize: '26px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#333',
    textAlign: 'center'
  };

  const labelStyle = {
    fontSize: '14px',
    color: '#444',
    textAlign: 'left',
    marginBottom: '5px',
    display: 'block'
  };

  const inputStyle = {
    padding: '12px',
    marginBottom: '20px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '16px',
    width: '100%',
    boxSizing: 'border-box',
    outline: 'none'
  };

  const textareaStyle = {
    ...inputStyle,
    height: '100px',
    resize: 'vertical'
  };

  const buttonContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px'
  };

  const buttonStyle = {
    flex: 1,
    padding: '12px',
    backgroundColor: '#4CAF50',
    color: '#fff',
    fontSize: '16px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease'
  };

  const resetButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f44336'
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} encType="multipart/form-data" style={formStyle}>
        <legend style={legendStyle}>Register Product</legend>

        <label htmlFor="title" style={labelStyle}>Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleInputChange}
          style={inputStyle}
          required
        />

        <label htmlFor="description" style={labelStyle}>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          style={textareaStyle}
        />

        <label htmlFor="price" style={labelStyle}>Price</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleInputChange}
          style={inputStyle}
          required
        />

        <label htmlFor="productCategory" style={labelStyle}>Product Category</label>
        <select
          name="productCategory"
          value={formData.productCategory}
          onChange={handleInputChange}
          style={inputStyle}
          required
        >
          <option value="" disabled>Select a category</option>
          <option value="ELECTRONICS">Electronics</option>
          <option value="FASHION">Fashion</option>
          <option value="HOME_APPLIANCES">Home Appliances</option>
          <option value="BOOKS">Books</option>
          <option value="TOYS">Toys</option>
          <option value="SPORTS">Sports</option>
          <option value="BEAUTY">Beauty</option>
          <option value="AUTOMOTIVE">Automotive</option>
          <option value="FURNITURE">Furniture</option>
          <option value="OTHER">Other</option>
        </select>

        <label htmlFor="images" style={labelStyle}>Images</label>
        <input
          type="file"
          name="images"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          style={inputStyle}
          required
        />

        <div style={buttonContainerStyle}>
          <button type="submit" style={buttonStyle}>Register Product</button>
          <button type="button" onClick={resetForm} style={resetButtonStyle}>Reset</button>
        </div>
      </form>
    </div>
  );
}
