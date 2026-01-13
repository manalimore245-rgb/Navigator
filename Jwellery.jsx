import React, { useEffect, useState } from "react";

function Jewellery() {
    const [jewellery, setJewellery] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://dummyjson.com/products/category/womens-jewellery")
            .then(res => res.json())
            .then(data => {
                setJewellery(data.products);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="text-center py-5 fw-semibold">
                Loading collection...
            </div>
        );
    }

    return (
        <div className="row g-4">
            {jewellery.map(item => (
                <div className="col-sm-6 col-md-4 col-lg-3" key={item.id}>
                    <div className="product-card">

                        <div className="product-img">
                            <img src={item.thumbnail} alt={item.title} />
                        </div>

                        <div className="product-info">
                            <h6>{item.title}</h6>
                            <span className="product-category">Women Jewellery</span>

                            <div className="product-bottom">
                                <span className="product-price">₹{item.price}</span>
                                <button className="btn-brand btn-sm">
                                    Add to Cart
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
}

export default Jewellery;
