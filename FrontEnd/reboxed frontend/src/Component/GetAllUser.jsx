import axios from 'axios';
import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';

export default function GetAllUser() {
    const[users, setUsers] = React.useState([]);
    const[isLoggedIn, setIsLoggedIn] = React.useState(false);
    const navigator = useNavigate();
    useEffect(() => {
        const fetchUsers = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
           navigator('/login');
           return;
        }
        else {
            try {
            const response = await axios.post('http://localhost:8080/admin/getall', {},{
                headers: {
                    Authorization : `Bearer ${token}`
                }
        }
    );
            setUsers(response.data);
            setIsLoggedIn(true); // Set logged-in state to true if token exists
    }catch (error) {
            console.error('Error fetching users:', error);
            setIsLoggedIn(false); 
            }
        }
        };
        fetchUsers();
    }, []);

  return (isLoggedIn ?
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',marginTop:'50px',padding:'20px',width:'100%',height:'70vh'}}>
        <h1>All Users</h1>
        <table style={{width:'80%',borderCollapse:'collapse'}}>
            <thead>
                <tr>
                    <th style={{borderBottom:'1px solid #ddd',padding:'8px'}}>Username</th>
                    <th style={{borderBottom:'1px solid #ddd',padding:'8px'}}>Email</th>
                    <th style={{borderBottom:'1px solid #ddd',padding:'8px'}}>Role</th>
                    <th style={{borderBottom:'1px solid #ddd',padding:'8px'}}>Phone No</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td style={{borderBottom:'1px solid #ddd',padding:'8px'}}>{user.username}</td>
                        <td style={{borderBottom:'1px solid #ddd',padding:'8px'}}>{user.email}</td>
                        <td style={{borderBottom:'1px solid #ddd',padding:'8px'}}>{user.role}</td>
                        <td style={{borderBottom:'1px solid #ddd',padding:'8px'}}>{user.phoneNo}</td>
                    </tr>
                ))}
            </tbody>    
        </table>
    </div>
    :
    <>
        <h1 style={{ textAlign: 'center', marginTop: '50px' }}>You are not logged in as admin</h1>
        <p style={{ textAlign: 'center' }}>Please log in to view this page.</p>
        <Link to="/login" style={{ display: 'block', textAlign: 'center', marginTop: '20px' }}>Go to Login</Link>
    </>
  )
}
