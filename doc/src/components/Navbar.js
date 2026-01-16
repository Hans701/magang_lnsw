import React from 'react'
import Logo from '../assets/logo.png'

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand navbar-dark nav">
        <div className="container-fluid">
            <a className="navbar-item">
              <img src={Logo} className='py-2 px-2' style={{maxHeight:"80px"}}/>
            </a>
              <a className="navbar-brand">
                <strong>TATA KELOLA PENGEMBANGAN APLIKASI</strong>
              </a>
        </div> 
    </nav>
    
  )
}

export default Navbar