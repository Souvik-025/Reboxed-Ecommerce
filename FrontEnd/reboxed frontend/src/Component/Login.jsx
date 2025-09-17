import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';

export default function Login() {
    const navigator = useNavigate();
    const [formData, setFormData] = React.useState({
        username: '',
        password: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/login', formData, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const token = response.data;
            localStorage.setItem('token', token);
            window.dispatchEvent(new Event('login'));
            navigator('/');
        } catch (error) {
            console.error('Error during login:', error);
            alert("Invalid credentials. Please try again.");
        }
    }

    // Styles
    const containerStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
        backgroundColor: '#f2f4f8',
    };

    const formStyle = {
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px'
    };

    const legendStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#333',
        marginBottom: '20px',
        textAlign: 'center'
    };

    const labelStyle = {
        marginBottom: '8px',
        fontSize: '20px',
        formStyle: 'bold',
        color: '#444'
    };

    const inputStyle = {
        padding: '12px',
        marginBottom: '20px',
        borderRadius: '6px',
        border: '1px solid #ccc',
        fontSize: '16px',
        width: '100%',
        boxSizing: 'border-box',
        outline: 'none',
        transition: 'border-color 0.3s',
    };

    const buttonStyle = {
        padding: '12px',
        width: '100%',
        backgroundColor: '#4CAF50',
        color: 'white',
        fontSize: '16px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        transition: 'background-color 0.3s'
    };

    return (
        <div style={containerStyle}>
            <form onSubmit={handleSubmit} style={formStyle}>
                <fieldset style={{ border: 'none', display: 'flex', flexDirection: 'column' }}>
                    <legend style={legendStyle}>Login</legend>

                    <label htmlFor="username" style={labelStyle}>Username</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                        placeholder="Enter your username"
                    />

                    <label htmlFor="password" style={labelStyle}>Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                        placeholder="Enter your password"
                    />

                    <button type="submit" style={buttonStyle}>Login</button>
                </fieldset>
            </form>
        </div>
    )
}
