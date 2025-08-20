import React from 'react'
import Register from './register/Register'
import Login from './Login/Login'
import Navbar from './navbar/Navbar'
import './index.css'
import Content from './Content/Content'
import Add from './Advertisement/Ad'
import Products from './products/Products'


const App = () => {
  return (
    <div className='app'>
      
      <Navbar className = 'navbar-main'/>
      <div className="gridlevel">
        <Content className ='specific-product' />
        <Add  className = 'ad'/>
        <Products className = 'products'/>
        <div className="outsideadd"><img src="https://rukminim2.flixcart.com/www/270/430/promos/26/09/2023/6c3c5fe2-c236-4fa2-8d97-595e1e01da01.jpg?q=90" alt="not avialable" /></div>
    
      </div>
    </div>
  )
}

export default App