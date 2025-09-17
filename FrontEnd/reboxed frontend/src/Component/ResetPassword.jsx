import axios from 'axios';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ResetPassword() {

    const nav = useNavigate();

    const [oldPassword, setOldPassword] = React.useState("");
    const [newPassword, setNewPassword] = React.useState("");
    const [confirmNewPassword, setConfirmNewPassword] = React.useState("");

    const handleOldPasswordChange = (e) => setOldPassword(e.target.value);
    const handleNewPasswordChange = (e) => setNewPassword(e.target.value);
    const handleConfirmNewPasswordChange = (e) => setConfirmNewPassword(e.target.value);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmNewPassword) {
            alert("New Password and Confirm New Password do not match");
            return;
        }
        try {
            const response = await axios.put(
                'http://localhost:8080/user/resetpassword',
                { oldPassword, newPassword },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            if (response.data === 'Wrong password') {
                alert("Old password is incorrect");
                return;
            }

            alert("Password changed successfully");
            localStorage.setItem('token', response.data);
            nav('/');
        } catch (error) {
            console.error('Error during password reset:', error);
        }
    };

    // Styling
    const containerStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f5f5f5',
    };

    const formStyle = {
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px',
    };

    const fieldStyle = {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: '20px',
    };

    const labelStyle = {
        marginBottom: '6px',
        fontWeight: 'bold',
    };

    const inputStyle = {
        padding: '10px',
        fontSize: '16px',
        borderRadius: '5px',
        border: '1px solid #ccc',
    };

    const buttonStyle = {
        width: '100%',
        padding: '12px',
        backgroundColor: '#4CAF50',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
    };

    const buttonHoverStyle = {
        ...buttonStyle,
        backgroundColor: '#45a049',
    };

    return (
        <div style={containerStyle}>
            <form onSubmit={onSubmit} style={formStyle}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Reset Password</h2>

                <div style={fieldStyle}>
                    <label htmlFor="oldPassword" style={labelStyle}>Old Password</label>
                    <input
                        type="password"
                        name="oldPassword"
                        value={oldPassword}
                        onChange={handleOldPasswordChange}
                        style={inputStyle}
                        required
                    />
                </div>

                <div style={fieldStyle}>
                    <label htmlFor="newPassword" style={labelStyle}>New Password</label>
                    <input
                        type="password"
                        name="newPassword"
                        value={newPassword}
                        onChange={handleNewPasswordChange}
                        style={inputStyle}
                        required
                    />
                </div>

                <div style={fieldStyle}>
                    <label htmlFor="confirmpass" style={labelStyle}>Confirm New Password</label>
                    <input
                        type="password"
                        name="confirmpass"
                        value={confirmNewPassword}
                        onChange={handleConfirmNewPasswordChange}
                        style={inputStyle}
                        required
                    />
                </div>

                <button
                    type="submit"
                    style={buttonStyle}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
                >
                    Update Password
                </button>
            </form>
        </div>
    );
}
