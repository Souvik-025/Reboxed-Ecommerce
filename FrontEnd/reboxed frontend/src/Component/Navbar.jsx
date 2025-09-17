import axios from 'axios';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const nav = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = React.useState(!!localStorage.getItem('token'));
    const [isAdmin, setIsAdmin] = React.useState(false);
    const [searchValue, setSearchValue] = React.useState("");
    const [isHovered, setIsHovered] = React.useState(false);
    const [showDropdown, setShowDropdown] = React.useState(false);
    const [name, setName] = React.useState("");
    const [update, setUpdate] = React.useState(false);

    React.useEffect(() => {
        const onLogin = () => setIsLoggedIn(true);
        const onLogout = () => setIsLoggedIn(false);

        window.addEventListener('login', onLogin);
        window.addEventListener('logout', onLogout);

        const checkAdmin = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.post('http://localhost:8080/admin/checkadmin', {}, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (res.data === "ADMIN") {
                    setIsAdmin(true);
                }
            } catch (error) {
                setIsAdmin(false);
            }
        };


        if (isLoggedIn) {
            checkAdmin();
        } else {
            setIsAdmin(false);
        }

        return () => {
            window.removeEventListener('login', onLogin);
            window.removeEventListener('logout', onLogout);
        };
    }, [isLoggedIn]);

    React.useEffect(() => {
        const fetchUserName = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.post('http://localhost:8080/user/getusername', {}, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setName(res.data);
            } catch (error) {
                console.error('Error fetching user details:', error);
            }
            finally { setUpdate(false); }
        };
        fetchUserName();
    }, [update]);


    const handleChange = (e, value) => {
        e.preventDefault();
        setSearchValue(value);

        const search = async () => {
            try {
                const res = await axios.post(`http://localhost:8080/searchproduct/${value}`, {}, {
                    headers: { 'Content-Type': 'application/json' }
                });
                nav('/openproduct', { state: { products: res.data } });
            } catch (error) {
                console.error('Error during search:', error);
            }
        };

        search();
    };

    const handleSearch = (e) => {
        e.preventDefault();
        handleChange(e, searchValue);
    };

    return (
        <nav style={styles.navbar}>
            {/* Search Bar */}
            <div style={styles.searchContainer}>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchValue}
                    onChange={(e) => handleChange(e, e.target.value)}
                    style={styles.searchInput}
                />
                <button
                    onClick={handleSearch}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                        ...styles.searchButton,
                        ...(isHovered ? styles.searchButtonHover : {})
                    }}
                >
                    Search
                </button>
            </div>

            {/* Main Navigation Links */}
            <Link to="/" style={styles.link}>Home</Link>

            {isLoggedIn ? (
                isAdmin ? (
                    <>
                        <Link to="/getallusers" style={styles.link}>Get All Users</Link>
                        <Link to="/addadmin" style={styles.link}>Add Admin</Link>
                        <Link to="/logout" style={styles.link}>Logout</Link>
                    </>
                ) : (
                    <>
                        {/* Hamburger Account Dropdown */}
                        <div
                            style={styles.dropdownContainer}
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            <div onClick={() => setUpdate(true)} style={styles.hamburgerIcon}>☰</div>
                            <span style={styles.accountText}>Account</span>
                            {showDropdown && (
                                <div style={styles.dropdownMenu}>
                                    <div style={{ textAlign: "center" }}>{name}</div>
                                    <hr />
                                    <Link to="/updateuserdetail" style={styles.dropdownItem}>Update Details</Link>
                                    <Link to="/resetpassword" style={styles.dropdownItem}>Reset Password</Link>
                                    <Link to="/logout" style={styles.dropdownItem}>Logout</Link>
                                </div>
                            )}
                        </div>
                    </>
                )
            ) : (
                <>
                    <Link to="/register" style={styles.link}>Register</Link>
                    <Link to="/login" style={styles.link}>Login</Link>
                </>
            )}
        </nav>
    );
}

const styles = {
    navbar: {
        backgroundColor: '#007BFF',
        padding: '12px 24px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        color: '#fff',
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
    },
    link: {
        color: 'white',
        textDecoration: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        transition: 'background-color 0.3s ease',
    },
    searchContainer: {
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: '6px',
        overflow: 'hidden',
        border: '1px solid #ccc',
        height: '40px',
    },
    searchInput: {
        padding: '8px 12px',
        border: 'none',
        outline: 'none',
        fontSize: '16px',
        width: '220px',
        borderTopLeftRadius: '6px',
        borderBottomLeftRadius: '6px',
        color: '#333',
    },
    searchButton: {
        backgroundColor: '#0056b3',
        color: 'white',
        border: 'none',
        padding: '0 16px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer',
        height: '100%',
        borderTopRightRadius: '6px',
        borderBottomRightRadius: '6px',
        transition: 'background-color 0.3s ease, transform 0.2s ease',
    },
    searchButtonHover: {
        backgroundColor: '#004080',
        transform: 'scale(1.03)',
    },
    dropdownContainer: {
        position: 'relative',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: '#fff',
    },
    hamburgerIcon: {
        fontSize: '22px',
        lineHeight: '20px',
    },
    accountText: {
        fontSize: '14px',
        marginTop: '2px',
    },
    dropdownMenu: {
        position: 'absolute',
        top: '40px',
        right: 0,
        backgroundColor: '#fff',
        color: '#000',
        borderRadius: '6px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
        minWidth: '160px',
        zIndex: 1001,
    },
    dropdownItem: {
        display: 'block',
        padding: '10px 16px',
        color: '#333',
        textDecoration: 'none',
        fontSize: '15px',
        borderBottom: '1px solid #eee',
    }
};
