import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Register from './Component/Register.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './Component/HomePage.jsx'
import Navbar from './Component/Navbar.jsx'
import Login from './Component/Login.jsx'
import Logout from './Component/Logout.jsx'
import GetAllUser from './Component/GetAllUser.jsx'
import RegisterProduct from './Component/RegisterProduct.jsx'
import RegisterAdmin from './Component/RegisterAdmin.jsx'
import Category from './Component/Category.jsx'
import UpdateUserDetail from './Component/UpdateUserDetail.jsx'
import ResetPassword from './Component/ResetPassword.jsx'
import OpenProduct from './Component/OpenProduct.jsx'
import ShowContent from './Component/ShowContent.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/getallusers" element={<GetAllUser />} />
        <Route path="/registerproduct" element={<RegisterProduct />} />
        <Route path='/addadmin' element={<RegisterAdmin />} />
        <Route path='/browseproduct' element={<Category />} />
        <Route path='/updateuserdetail' element={<UpdateUserDetail />} />
        <Route path="/resetpassword" element={<ResetPassword />} />
        <Route path="/openproduct" element={<OpenProduct />} />
        <Route path="/showcontent" element={<ShowContent />} />
      </Routes>
    </BrowserRouter>
  </>
)
