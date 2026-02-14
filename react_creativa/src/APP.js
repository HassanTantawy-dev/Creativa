import React from "react";
import Navbar from "./Home/Navbar";
import Header from "./Home/Header";
import Device from "./Home/Device";
import Age from "./Home/Age";
import Apped from "./Home/Apped";
import Footer from "./Home/Footer";
import Cart from "./Cart";

function APP() {
  const person = [
    { id: 1, firstName: "hassan", lastName: "ali", color: "red" },
    { id: 2, firstName: "ali", lastName: "hassan", color: "blue" },
    { id: 3, firstName: "ahmed", lastName: "sayed", color: "green" },
    { id: 4, firstName: "sayed", lastName: "omar", color: "yellow" },
    { id: 5, firstName: "omar", lastName: "ali", color: "purple" },
  ];
  return (
    <div>
      <Navbar />
      <Header />
      <Device />
      <Age />
      <Apped />
      <Footer />
      <Cart allData={person} />
    </div>
  );
}

export default APP;
