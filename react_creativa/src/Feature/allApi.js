import React, { useContext, useEffect, useState } from "react";
import Navbar from "../Home/Navbar";
import axios from "axios";
import { Link } from "react-router";
import { apiValue } from "../Data/AllData";

function AllApi() {
    const [search, setSearch] = useState("");
    const getData = (element) => setSearch(element.target.value);
    const text = useContext(apiValue)
    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="row">
                    <div className="col-md-12 text-center my-4">
                        <input
                            onChange={getData}
                            type="text"
                            className="form-control"
                            placeholder="Search..."
                        />
                    </div>
                    {text.map((item) => {
                        return search == "" ||
                            item.title.toLowerCase().includes(search.toLowerCase()) ||
                            item.description.toLowerCase().includes(search.toLowerCase()) ||
                            item.id.toString().includes(search) ? (
                            <div className="col-md-4 mb-3 text-center">
                                <div className="card h-100">
                                    <img
                                        src={item.images[0]}
                                        className="card-img-top"
                                        alt={item.title}
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">{item.title}</h5>
                                        <p className="card-text">{item.description}</p>
                                        <p className="card-text">Price: ${item.price}</p>
                                        <p className="card-text">ID: {item.id}</p>
                                        <Link to={`/singleproduct/${item.id}`} className="btn btn-dark btn-block">Details</Link>
                                    </div>
                                </div>
                            </div>
                        ) : null;
                    })}
                </div>
            </div>
        </div>
    );
}

export default AllApi;
