import React from 'react'

const HeroSection = () => {
    return (
        <section className="container py-5">
            <div className="row align-items-center">
                <div className="col-lg-6 py-4">

                    <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 mb-4">
                        New Collection 2025
                    </span>

                    <h1 className="display-4 fw-bold text-dark lh-sm mb-4">
                        Discover Stylish
                        <br />
                        <span className="text-primary border-bottom border-4 border-primary">
                            Fashion
                        </span>{" "}
                        For Every
                        <br />
                        Season
                    </h1>

                    <p className="fs-5 text-secondary lh-base mb-4">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Ut elit tellus, luctus nec ullamcorper mattis, pulvinar
                        dapibus leo. Vestibulum ante ipsum primis in faucibus.
                    </p>

                    <div className="d-flex flex-wrap gap-3">
                        <a href="#products" className="btn btn-primary px-4 py-3 fw-bold">
                            Shop Now <i className="bi bi-arrow-right ms-2"></i>
                        </a>

                        <a href="#collection" className="btn btn-outline-secondary px-4 py-3 fw-bold">
                            View Collection
                        </a>
                    </div>
                </div>

                <div className="col-lg-6">

                    <div className="position-relative hero-image-wrapper">

                        <img
                            src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-f-9.webp"
                            alt="Fashion Model"
                            className="w-100 h-100 object-fit-contain position-relative z-1"
                        />

                        <div className="position-absolute top-0 end-0 bg-primary text-white rounded-circle d-flex flex-column align-items-center justify-content-center z-2 discount-circle">
                            <strong className="fs-4">30%</strong>
                            <small className="fw-bold">OFF</small>
                        </div>

                    </div>
                </div>

            </div>
        </section>

    )
}

export default HeroSection;