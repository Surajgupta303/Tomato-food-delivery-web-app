import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({setShowLogin, setSearchText}) => {

    const [menu, setMenu] = useState("home");
    const [showSearch, setShowSearch] = useState(false);
    const [localSearch, setLocalSearch] = useState("");


    const {getTotalCartAmount} = useContext(StoreContext);


  return (
    <div className='navbar'>
        <Link to='/'><img src={assets.logo} alt="" className="logo" /></Link>
        <ul className="navbar-menu">
            <Link to='/' onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>home</Link>
            <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu</a>
            <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
            <a href='#footer' onClick={()=>setMenu("contact us")} className={menu==="contact us"?"active":""}>contact us</a>
        </ul>
        <div className="navbar-right">
            <img src={assets.search_icon} alt="search_icon" onClick={() => setShowSearch(!showSearch)} style={{ cursor: "pointer" }}/>

            {showSearch && (
  <input
    type="text"
    placeholder="Search food..."
    value={localSearch}
    onChange={(e) => {
      setLocalSearch(e.target.value);
      setSearchText(e.target.value);
    }}
    className="navbar-search-input"
  />
)}


            <div className="navbar-search-icon">
                <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                <div className={getTotalCartAmount()===0?"":"dot"}></div>
            </div>
            <button onClick={()=>setShowLogin(true)}>sign in</button>
        </div>
      
    </div>
  )
}

export default Navbar
