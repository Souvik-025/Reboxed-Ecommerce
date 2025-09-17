import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Logout() {
    const navigator = useNavigate();
    useEffect(() => {   
        localStorage.removeItem('token');
        window.dispatchEvent(new Event('logout'));
        navigator('/login'); // Redirect to login page after logout
        console.log('Logged out successfully');
    }, []);
  return (
    <>
    <h1 style={{ textAlign: 'center', marginTop: '50px' }}>You have been logged out</h1>
    </>
  )
}
