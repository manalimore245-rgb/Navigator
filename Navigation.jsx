import React from 'react'
import './style.css'
import Header from './Header'
import { Route, Routes } from 'react-router-dom'
import Home_Page from './Home_Page'
import AboutUs from './AboutUs'
import Product_Page from './Product_Page'
import ContactUs from './ContactUs'
import Dress from './Dress'
import Shoes from './Shoes'
import Jewellery from './Jwellery'
import Bags from './Bags'

function Navigation() {
    return (
        <div>
            <Header />
            <Routes>
                <Route path='/' element={<Home_Page />} />
                <Route path='About' element={<AboutUs />} />
                <Route path="Product" element={<Product_Page />}>
                    <Route path="womens-dresses" element={<Dress />} />
                    <Route path="womens-shoes" element={<Shoes />} />
                    <Route path="womens-jewellery" element={<Jewellery />} />
                    <Route path="womens-bags" element={<Bags />} />
                </Route>
                <Route path='Contact' element={<ContactUs />} />
            </Routes>
        </div>
    )
}

export default Navigation
