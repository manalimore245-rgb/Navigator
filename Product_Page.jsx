import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function Product_Page() {
    return (
        <div className="min-vh-100 py-5">
            <div className="container">

                <ul className="nav justify-content-center gap-3 mb-5 flex-wrap product-tabs">

                    <li className="nav-item">
                        <NavLink
                            to="womens-dresses"
                            className={({ isActive }) =>
                                `product-tab ${isActive ? "product-tab-active" : ""}`
                            }
                        >
                            Dresses
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink
                            to="womens-shoes"
                            className={({ isActive }) =>
                                `product-tab ${isActive ? "product-tab-active" : ""}`
                            }
                        >
                            Shoes
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink
                            to="womens-bags"
                            className={({ isActive }) =>
                                `product-tab ${isActive ? "product-tab-active" : ""}`
                            }
                        >
                            Bags
                        </NavLink>
                    </li>

                    <li className="nav-item">
                        <NavLink
                            to="womens-jewellery"
                            className={({ isActive }) =>
                                `product-tab ${isActive ? "product-tab-active" : ""}`
                            }
                        >
                            Jewellery
                        </NavLink>
                    </li>

                </ul>

                <div className="product-content">
                    <Outlet />
                </div>

            </div>
        </div>
    );
}

export default Product_Page;
