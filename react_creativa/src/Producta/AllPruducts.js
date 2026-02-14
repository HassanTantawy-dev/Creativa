import React, { useContext } from "react";
import Navbar from "../Home/Navbar";
import { CartProvider, useCart } from "react-use-cart";
import { apiValue } from "../Data/AllData";
import sweet from "sweetalert2";

function Page() {
  const data = useContext(apiValue);
  const {addItem} = useCart()
  return (
    <div>
      <div className="container">
        <div className="row">
          {data.map((item) => {
            return (
              <div key={item.id} className="col-md-4 mb-3 text-center">
                <div className="card h-100">
                  <img
                    src={item.images[0]}
                    className="card-img-top"
                    alt={item.title}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">Price: ${item.price}</p>
                    <p className="card-text">ID: {item.id}</p>
                    <button className="btn btn-dark" onClick={()=>{addItem(item)
                      sweet.fire({icon:"success",title:"Added To Cart",timer:1500,showConfirmButton:false
                    })
                    }}>Add To Cart</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AllProducts() {
  return (
    <CartProvider>
      <Navbar />
      <Page />
    </CartProvider>
  );
}

export default AllProducts;
