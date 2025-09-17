import React, { useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';

export default function OpenProduct() {
    const nav = useNavigate();

    const location = useLocation();
    const products = location.state?.products || [];
    console.log(products);

    const containerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#f9f9f9',
        minHeight: '100vh'
    };

    const categoryGridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '15px',
        width: '100%',
        maxWidth: '800px',
        marginTop: '20px'
    };

    const categoryButtonStyle = {
        padding: '12px 20px',
        backgroundColor: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '16px',
        transition: 'background-color 0.3s ease'
    };

    const backButtonStyle = {
        padding: '10px 16px',
        backgroundColor: '#e0e0e0',
        border: '1px solid #ccc',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        marginBottom: '20px'
    };

    const tableStyle = {
        width: '100%',
        maxWidth: '1000px',
        borderCollapse: 'collapse',
        marginTop: '20px',
        backgroundColor: '#fff',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        borderRadius: '8px',
        overflow: 'hidden'
    };

    const rowStyle = {
        borderBottom: '1px solid #eee',
        padding: '20px'
    };

    const imageStyle = {
        width: '120px',
        height: 'auto',
        borderRadius: '8px',
        marginRight: '20px'
    };

    const productInfoStyle = {
        padding: '20px',
        verticalAlign: 'top'
    };

    const titleStyle = {
        fontSize: '22px',
        fontWeight: 'bold',
        color: '#333'
    };

    const descriptionStyle = {
        fontSize: '14px',
        color: '#555',
        margin: '10px 0'
    };

    const priceStyle = {
        fontSize: '16px',
        color: '#2e7d32',
        fontWeight: 'bold'
    };
    return (
        <>
            <div style={containerStyle}>

                {
                    products.length === 0 ? (
                        <p>No products found in this category.</p>
                    ) : (
                        <table style={tableStyle}>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.title} style={rowStyle}>
                                        <td>
                                            {product.images && product.images.length > 0 ? (
                                                <img src={product.images[0]} alt={product.title} style={imageStyle} />
                                            ) : (
                                                <span>No Image Found</span>
                                            )}
                                        </td>
                                        <td style={productInfoStyle}>
                                            <div style={titleStyle}>{product.title}</div>
                                            <div style={descriptionStyle}>{product.description}</div>
                                            <div style={priceStyle}>Price: ₹{product.price}</div>
                                            <div style={{ fontSize: '14px', color: '#888' }}>
                                                Seller: {product.username}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )
                }
            </div>
        </>
    )
}
