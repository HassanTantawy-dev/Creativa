import React from "react";
import Navbar from "../Home/Navbar";
import { CartProvider, useCart } from "react-use-cart";
import { Link } from "react-router";

function Cart() {
    const { items, removeItem, updateItemQuantity, emptyCart, cartTotal, totalUniqueItems, isEmpty, totalItems } = useCart();

    if (isEmpty) {
        return (
            <div className="container">
                <div className="row">
                    <div className="col-md-12 text-center ">
                        <img src="/img/cart.png" alt="Empty Cart" className="img-fluid mb-3" />
                        <h2>Your cart is empty</h2>
                        <Link to="/products" className="btn btn-primary mt-4" >Coninue Shopping</Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-10 m-auto text-center">
                    <h4>Details Of Products <span className="badge badge-primary">{totalUniqueItems}</span></h4>
                    <table className="table table-dark">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Operation</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => {
                                return (
                                    <tr key={item.id}>
                                        <td>
                                            <img
                                                src={item.images[0]}
                                                style={{ width: "100px", height: "100px" }}
                                                alt={item.title}
                                            />
                                        </td>
                                        <td>{item.id}</td>
                                        <td>{item.title}</td>
                                        <td>{item.quantity}</td>
                                        <td>${(item.price * item.quantity).toFixed(2)}</td>
                                        <td>
                                            <button
                                                className="btn btn-sm btn-warning me-2"
                                                onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                            >
                                                -
                                            </button>
                                            <button
                                                className="btn btn-sm btn-success mx-2"
                                                onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                            >
                                                +
                                            </button>
                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() => removeItem(item.id)}
                                            >
                                                &times;
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan="3"><strong>Total:</strong></td>
                                <td>{totalItems}</td>
                                <td>${cartTotal.toFixed(2)}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-warning"
                                        onClick={emptyCart}
                                    >
                                        Clear Cart
                                    </button>
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                    <Link to="/products" className="btn btn-primary" >Coninue Shopping</Link>
                </div>
            </div>
        </div>
    );
}

function AllCart() {
    return (
        <CartProvider>
            <Navbar />
            <Cart />
        </CartProvider>
    );
}

export default AllCart;
