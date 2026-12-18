
import React from "react";

const ProductSection = () => {
    const products = [
        {
            name: "Lorem ipsum dolor sit amet",
            price: "$89.99",
            oldPrice: "$129.99",
            rating: "★★★★☆",
            reviews: "(24)",
            badge: "Sale",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
        },
        {
            name: "Consectetur adipiscing elit",
            price: "$249.99",
            oldPrice: "",
            rating: "★★★★☆",
            reviews: "(18)",
            badge: "",
            image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600"
        },
        {
            name: "Sed do eiusmod tempor",
            price: "$59.99",
            oldPrice: "",
            rating: "★★★☆☆",
            reviews: "(7)",
            badge: "New",
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
        },
        {
            name: "Incididunt ut labore et dolore",
            price: "$79.99",
            oldPrice: "$99.99",
            rating: "★★★★★",
            reviews: "(32)",
            badge: "",
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
        },
        {
            name: "Elegant Women's Shoes",
            price: "$119.99",
            oldPrice: "$149.99",
            rating: "★★★★☆",
            reviews: "(15)",
            badge: "Sale",
            image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600"
        },
        {
            name: "Modern Travel Backpack",
            price: "$99.99",
            oldPrice: "",
            rating: "★★★★★",
            reviews: "(22)",
            badge: "",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
        },
        {
            name: "Premium Denim Jacket",
            price: "$149.99",
            oldPrice: "$179.99",
            rating: "★★★★☆",
            reviews: "(12)",
            badge: "New",
            image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600"
        },
        {
            name: "Smart Digital Watch",
            price: "$199.99",
            oldPrice: "",
            rating: "★★★★★",
            reviews: "(35)",
            badge: "",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
        }
    ];

    return (
        <section className="container py-5">
            <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">

                <button className="btn btn-primary rounded-pill px-4">
                    All
                </button>

                <button className="btn btn-light rounded-pill px-4">
                    Clothing
                </button>

                <button className="btn btn-light rounded-pill px-4">
                    Accessories
                </button>

                <button className="btn btn-light rounded-pill px-4">
                    Electronics
                </button>

            </div>

            {/* Product Cards */}
            <div className="row g-4">

                {products.map((product, index) => (
                    <div className="col-12 col-sm-6 col-lg-3" key={index}>

                        <div className="card border-0 shadow-sm rounded-4 h-100">

                            <div className="position-relative p-3">

                                {product.badge && (
                                    <span className="badge bg-primary rounded-pill position-absolute top-0 start-0 m-3 px-3 py-2">
                                        {product.badge}
                                    </span>
                                )}

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-100 object-fit-contain"
                                    style={{ height: "340px" }}
                                />

                            </div>

                            <div className="card-body px-4 pt-0 pb-4">

                                <h6 className="mb-3">
                                    {product.name}
                                </h6>

                                <div className="d-flex align-items-center gap-2 mb-3">

                                    <strong className="text-primary fs-5">
                                        {product.price}
                                    </strong>

                                    {product.oldPrice && (
                                        <del className="text-secondary small">
                                            {product.oldPrice}
                                        </del>
                                    )}

                                </div>

                                <div className="d-flex align-items-center gap-2">

                                    <span className="text-warning fs-5">
                                        {product.rating}
                                    </span>

                                    <small className="text-secondary">
                                        {product.reviews}
                                    </small>
                                </div>
                            </div>
                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default ProductSection;
