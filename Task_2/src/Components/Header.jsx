
import React from 'react'

const Header = () => {
    return (
        <header className="bg-white border-bottom">
            <div className="container">
                <div className="row align-items-center py-3">

                    <div className="col-6 col-lg-3">
                        <a href="/" className="text-decoration-none text-dark fs-3 fw-bold">
                            eStore
                        </a>
                    </div>
                    <div className="col-12 col-lg-6 order-3 order-lg-2 mt-3 mt-lg-0">
                        <div className="input-group header-search border rounded-pill shadow-sm p-1">
                            <input
                                type="text"
                                className="form-control border-0 shadow-none rounded-pill ps-3"
                                placeholder="Search for products"
                            />

                            <button className="btn btn-primary rounded-pill px-4">
                                <i className="bi bi-search"></i>
                            </button>
                        </div>
                    </div>

                    <div className="col-6 col-lg-3 order-2 order-lg-3">
                        <div className="d-flex justify-content-end align-items-center gap-4">

                            <a href="#" className="text-dark fs-4">
                                <i className="bi bi-person"></i>
                            </a>

                            <a href="#" className="text-dark fs-4 ">
                                <i className="bi bi-heart"></i>
                            </a>

                            <a href="#" className="text-dark fs-4">
                                <i className="bi bi-cart3"></i>
                            </a>

                        </div>
                    </div>

                </div>
            </div>
        </header>
    )
}

export default Header;
