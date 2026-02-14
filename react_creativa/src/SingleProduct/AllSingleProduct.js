import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "../Home/Navbar";
import { CartProvider, useCart } from "react-use-cart";
import { apiValue } from "../Data/AllData";



function AllSingleProduct() {
    const { id } = useParams();
    const text = useContext(apiValue);
    const product = text.find((p) => p.id === Number(id));
    const {addItem} = useCart()

    return (
        <div>
            <Navbar />
            
        <div>
            <div className="single-product-container container py-4">
                {product ? (
                    <div className="card product-card mx-auto">
                        <div className="row g-0">
                            <div className="col-md-6 d-flex align-items-center justify-content-center">
                                <img
                                    src={product?.images?.[0] || ""}
                                    alt={product.title || "product image"}
                                    className="product-image"
                                />
                            </div>
                            <div className="col-md-6">
                                <div className="card-body">
                                    <h3 className="card-title">{product.title}</h3>
                                    <p className="text-muted small">
                                        {product.brand} • Rating: {product.rating}
                                    </p>
                                    <h4 className="text-primary">${product.price}</h4>
                                    <p className="card-text">{product.description}</p>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-dark">Add To Cart</button>
                                        
                                        <Link
                                            to="/feature"
                                            className="btn btn-outline-secondary mr-2"
                                        >
                                            back
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p>Loading product...</p>
                )}
            </div>
        </div>    
            
        </div>
    );
}

export default AllSingleProduct;
