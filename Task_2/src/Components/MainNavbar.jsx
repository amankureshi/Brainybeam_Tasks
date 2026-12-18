
import React from 'react'

const MainNavbar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom py-0">
            <div className="container">

                <button
                    className="navbar-toggler my-2"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainMenu">

                    <ul className="navbar-nav gap-lg-3 py-3">

                        <li className="nav-item">
                            <a href="#" className="nav-link active text-primary">Home</a>
                        </li>

                        <li className="nav-item">
                            <a href="#" className="nav-link text-dark">About</a>
                        </li>

                        <li className="nav-item">
                            <a href="#" className="nav-link text-dark">Category</a>
                        </li>

                        <li className="nav-item">
                            <a href="#" className="nav-link text-dark">Product Details</a>
                        </li>

                        <li className="nav-item">
                            <a href="#" className="nav-link text-dark">Cart</a>
                        </li>

                        <li className="nav-item">
                            <a href="#" className="nav-link text-dark">Checkout</a>
                        </li>

                        {/* Dropdown */}
                        <li className="nav-item dropdown">
                            <a
                                href="#"
                                className="nav-link dropdown-toggle text-dark"
                                data-bs-toggle="dropdown"
                            >
                                Dropdown
                            </a>

                            <ul className="dropdown-menu shadow border-0">
                                <li><a href="#" className="dropdown-item">Option 1</a></li>
                                <li><a href="#" className="dropdown-item">Option 2</a></li>
                                <li><a href="#" className="dropdown-item">Option 3</a></li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                href="#"
                                className="nav-link dropdown-toggle text-dark"
                                data-bs-toggle="dropdown"
                            >
                                Megamenu 1
                            </a>

                            <ul className="dropdown-menu shadow border-0">
                                <li><a href="#" className="dropdown-item">Fashion</a></li>
                                <li><a href="#" className="dropdown-item">Electronics</a></li>
                                <li><a href="#" className="dropdown-item">Accessories</a></li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                href="#"
                                className="nav-link dropdown-toggle text-dark"
                                data-bs-toggle="dropdown"
                            >
                                Megamenu 2
                            </a>

                            <ul className="dropdown-menu shadow border-0">
                                <li><a href="#" className="dropdown-item">Men</a></li>
                                <li><a href="#" className="dropdown-item">Women</a></li>
                                <li><a href="#" className="dropdown-item">Kids</a></li>
                            </ul>
                        </li>

                        <li className="nav-item">
                            <a href="#" className="nav-link text-dark">Contact</a>
                        </li>

                    </ul>

                </div>
            </div>
        </nav>
    )
}
export default MainNavbar
