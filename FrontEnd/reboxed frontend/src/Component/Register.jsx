import axios from 'axios';
import React from 'react';

export default function Register() {
    const inputStyle = {
        padding: '12px',
        margin: '8px 0',
        borderRadius: '6px',
        border: '1px solid #ccc',
        fontSize: '16px',
        width: '100%',
        boxSizing: 'border-box',
        outline: 'none'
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
        marginTop: '15px'
    };

    const formContainerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '50px',
        padding: '20px',
        width: '100%',
        minHeight: '80vh',
        backgroundColor: '#f9f9f9'
    };

    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        maxWidth: '500px',
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    };

    const fieldsetStyle = {
        border: 'none',
        display: 'flex',
        flexDirection: 'column'
    };

    const legendStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        marginBottom: '20px',
        textAlign: 'center',
        color: '#333'
    };

    const [isSuccess, setIsSuccess] = React.useState(false);
    const [formData, setFormData] = React.useState({
        username: '',
        email: '',
        password: '',
        address: '',
        phoneNo: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/register', formData);
            console.log('Registration successful:', response.data);
            setIsSuccess(true);
        } catch (error) {
            console.error('Error during registration:', error);
        }
    };

    return (
        <>
            {isSuccess ? (
                <Success />
            ) : (
                <div style={formContainerStyle}>
                    <form onSubmit={handleSubmit} style={formStyle}>
                        <fieldset style={fieldsetStyle}>
                            <legend style={legendStyle}>Register</legend>
                            <input type='text' name='username' placeholder='Username' value={formData.username} onChange={handleChange} required style={inputStyle} />
                            <input type='email' name='email' placeholder='Email' value={formData.email} onChange={handleChange} required style={inputStyle} />
                            <input type='password' name='password' placeholder='Password' value={formData.password} onChange={handleChange} required style={inputStyle} />
                            <input type='text' name='address' placeholder='Address' value={formData.address} onChange={handleChange} required style={inputStyle} />
                            <input type='text' name='phoneNo' placeholder='Phone Number' value={formData.phoneNo} onChange={handleChange} required style={inputStyle} />
                            <button type='submit' style={buttonStyle}>Register</button>
                        </fieldset>
                    </form>
                </div>
            )}
        </>
    );
}

export const Success = () => {
    return (
        <div style={{
            textAlign: 'center',
            marginTop: '100px',
            fontFamily: 'Arial, sans-serif',
            color: '#2e7d32'
        }}>
            <h1>🎉 Registration Successful</h1>
            <p>Thank you for registering! You can now log in.</p>
        </div>
    );
};