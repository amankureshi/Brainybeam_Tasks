import React from 'react'

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
            <div className="container">

                <a className="navbar-brand fw-bold fs-3 text-primary" href="#">
                    Ar<span className="text-dark">manee</span>
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                    aria-controls="mainNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">

                    <ul className="navbar-nav mx-auto gap-lg-3 mt-3 mt-lg-0">

                        <li className="nav-item">
                            <a className="nav-link active text-primary fw-semibold" href="#">
                                Home
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link text-secondary fw-medium" href="#">
                                About
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link text-secondary fw-medium" href="#">
                                Shop
                            </a>
                        </li>

                        <li className="nav-item dropdown">
                            <a
                                className="nav-link dropdown-toggle text-secondary fw-medium"
                                href="#"
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Contact
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link text-secondary fw-medium" href="#">
                                Login
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-secondary fw-medium" href="#">
                                Log Out
                            </a>
                        </li>
                    </ul>

                    <div className="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">

                        <form className="d-flex" role="search">
                            <input
                                className="form-control rounded-pill me-2"
                                type="search"
                                placeholder="Search..."
                                aria-label="Search"
                            />
                        </form>

                        <a
                            href="#"
                            className="btn btn-primary rounded-pill px-4 fw-semibold"
                        >
                            Get Started
                        </a>

                    </div>

                </div>
            </div>
        </nav>
    );
}





export default Navbar;