import axios from 'axios';
import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function UpdateUserDetail() {

    const divStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '40px',
  };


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

    const nav = useNavigate();
    const [formData, setFormData] = React.useState({
        username: null,
        email: null,
        address: null,
        phoneNo: null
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
            const res = await axios.put('http://localhost:8080/user/updateuser', formData, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
        if(res.data === `Duplicate Email`){
            alert("Email already exists");
        }
        else{
            alert("Details updated successfully");
            localStorage.setItem('token', res.data);
            nav('/');
        }

        } catch (error) {
            console.error('Error during updating details:', error);
        }
    };

    return (
        <>
        <div style={divStyle}>
            <form onSubmit={handleSubmit} style={formStyle}>
                <fieldset style={fieldsetStyle}>
                    <legend style={legendStyle}>Update User Details</legend>
                    <input type='text' name='username' placeholder='Username' value={formData.username} onChange={handleChange} style={inputStyle} />
                    <input type='email' name='email' placeholder='Email' value={formData.email} onChange={handleChange} style={inputStyle} />
                    <input type='text' name='address' placeholder='Address' value={formData.address} onChange={handleChange} style={inputStyle} />
                    <input type='text' name='phoneNo' placeholder='Phone Number' value={formData.phoneNo} onChange={handleChange} style={inputStyle} />
                    <button type='submit' style={buttonStyle}>Update</button>
                </fieldset>
            </form>
            </div>
        </>
    )
}
