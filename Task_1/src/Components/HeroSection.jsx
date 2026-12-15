
import React from 'react'
import HeroImage from "../assets/Images/Hero.jpg"

const HeroSection = () => {
    return (
        <section className="bg-light py-5">
            <div className="container">
                <div className="row align-items-center g-5">

                    <div className="col-lg-6">

                        <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
                            Welcome to Nova
                        </span>

                        <h1 className="display-4 fw-bold text-dark mb-3">
                            Create Something
                            <span className="text-primary"> Amazing </span>
                            With Us.
                        </h1>

                        <p className="text-secondary fs-5 mb-4">
                            We help you build beautiful digital experiences
                            with modern technology and creative ideas.
                        </p>

                        <div className="d-flex flex-wrap gap-3">
                            <button className="btn btn-primary rounded-pill px-4 py-2">
                                Get Started
                            </button>

                            <button className="btn btn-outline-primary rounded-pill px-4 py-2">
                                Learn More
                            </button>
                        </div>

                        <div className="row mt-5">
                            <div className="col-4">
                                <h3 className="fw-bold text-primary mb-0">150+</h3>
                                <small className="text-secondary">Projects</small>
                            </div>

                            <div className="col-4">
                                <h3 className="fw-bold text-primary mb-0">100+</h3>
                                <small className="text-secondary">Clients</small>
                            </div>

                            <div className="col-4">
                                <h3 className="fw-bold text-primary mb-0">5+</h3>
                                <small className="text-secondary">Experience</small>
                            </div>
                        </div>

                    </div>

                    <div className="col-lg-6 text-center">
                        <img
                            src={HeroImage}
                            alt="Creative workspace"
                            className="img-fluid rounded-4 shadow-sm w-75"
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}

export default HeroSection
