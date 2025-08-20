import React from 'react'
import { MdAccountCircle } from "react-icons/md";
import { FaAngleDown, FaBoxOpen, FaCoins } from "react-icons/fa";
import { GiShoppingCart } from 'react-icons/gi';
import { CiCirclePlus, CiGift, CiHeart, CiLogout, CiShop } from 'react-icons/ci';
import { CiMenuKebab } from 'react-icons/ci';
import { CiSearch } from 'react-icons/ci';
import './navbar.css'
import { IoIosNotifications, IoMdDownload } from 'react-icons/io';
import { RiCoupon4Line, RiCustomerServiceFill } from 'react-icons/ri';
import { FcAdvertising } from 'react-icons/fc';
import { CgProfile } from 'react-icons/cg';

type NavbarProps = {
    className:string
}

const Navbar:React.FC<NavbarProps> = ({className}) => {
  return (
    <nav className= {className}>
        <div className="left">
            <div className='text'>
               <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg" alt="" />
            </div >
            <div className="search-bar">
                <button className='btn-search'><CiSearch size={30}/></button>
                <input type="text" placeholder='Search for Producst,Brands,and More' className='input-search'/>
            </div>
        </div>
        <div className="right">
            <a href='' className="account">
                <MdAccountCircle />
                <span style={{fontWeight:'bold'}}>Account</span>
                <FaAngleDown className='arrow'/>
                <ul className="dropdown-list">
                    <li><a href=""><CgProfile />MY Profile</a></li>
                    <li><a href=""><FaCoins color='gold'/>SuperCoin Zone</a></li>
                    <li><a href=""><CiCirclePlus />FlipKart Plus Zone</a></li>
                    <li><a href=""><FaBoxOpen />Orders</a></li>
                    <li><a href=""><CiHeart/> Wishlist(0)</a></li>
                    <li><a href=""><RiCoupon4Line /> Coupons</a></li>
                    <li><a href=""><CiGift />Gift Cards</a></li>
                    <li><a href=""><IoIosNotifications />Notifications</a></li>
                    <li><a href=""><CiLogout/>Logout</a></li>
  
                </ul>
            </a>
            <a href='' className='account'>
                    <GiShoppingCart />
                    <span style={{fontWeight:'bold'}}>Cart</span>
            </a>
            <a href='' className="account">
                    <CiShop />
                    <span style={{fontWeight:'bold'}}>Seller</span>
            </a>
            <div className="menu">
                <a href="">
                    <CiMenuKebab />
                </a>
                <ul className='menu-list'>
                    <a href="">
                        <li><IoIosNotifications size={30}/>Notification Preferences</li>
                    </a>
                    <a href="">
                        <li><RiCustomerServiceFill size={30}/>24x7 Customer Care</li>
                    </a>
                    <a href="">
                        <li><FcAdvertising size={30}/>Advertise</li>
                    </a>
                    <a href="">
                        <li><IoMdDownload size={30}/>Download App</li>
                    </a>
                </ul>
            </div>
        </div>

    </nav>
  )
}

export default Navbar