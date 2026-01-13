import React from 'react'
import './style.css'
import { Link } from 'react-router-dom'
import { CircleUser, Search } from 'lucide-react'
function Header() {
    return (
        <div className='header w-100 d-flex align-items-center justify-content-between gap-5 p-3 border border-bottom'>
            <div className='page-link d-flex align-items-center justify-content-between gap-4'>
                <Link to='/' className='link fs-5 px-3 py-2 text-decoration-none'>Home</Link>
                <Link to='/About' className='link fs-5 px-3 py-2 text-decoration-none'>About</Link>
                <Link to='/Product' className='link fs-5 px-3 py-2 text-decoration-none'>Products</Link>
            </div>
            <Link to='/' className='link text-decoration-none w-25'><h1 className='logo '>AURORA</h1></Link>
            <div className='d-flex align-items-center justify-content-between gap-3'>
                <Search size={28} className='link' />
                <Link to='/Contact' className='link'><CircleUser size={28} /></Link>
            </div>
        </div>
    )
}

export default Header