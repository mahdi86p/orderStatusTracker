import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { useState, useEffect } from "react";

const password = "$5223%^$";

let selectedWorkOrder = localStorage.getItem("managmentOrUser");
// get from localStorage managment or user

function App() {
  let [Products, setProducts] = useState(
    localStorage.Products
      ? JSON.parse(localStorage.Products)
      : [
          {
            productId: Math.ceil(Math.random() * 1000),
            productName: "Laptop",
            orderStatus: "given",
          },
          {
            productId: Math.ceil(Math.random() * 1000),
            productName: "Mobile",
            orderStatus: "In the packaging stage",
          },
          {
            productId: Math.ceil(Math.random() * 1000),
            productName: "Tv",
            orderStatus: "registered",
          },
        ]
  );

  const [workOrder, setWorkOrder] = useState(selectedWorkOrder || "user");
  const [prostatus, setProStatus] = useState("");

  
  function changeSide(event) {
    if (event.target.value == "manager" + password) {
      setWorkOrder("manager");
      localStorage.setItem("managmentOrUser", "manager");
    } else {
      setWorkOrder("user");
      localStorage.setItem("managmentOrUser", "user");
    }
  }

  function submitManagerChanges(e, product) {
    setProStatus(e.target.value);
    setProducts((prev) =>
      prev.map((p) =>
        p.productId === product.productId
          ? { ...p, orderStatus: e.target.value }
          : p
      )
    );
  }

  function clearInputValue(e){
    e.target.value = "";
  }

  useEffect(() => {
    if (prostatus && prostatus !== "given") {
      console.log(prostatus);
    }
  }, [prostatus]);

  useEffect(() => {
    localStorage.Products = JSON.stringify(Products);
  }, [Products]);

  return (
    <div>
      <div className="h2 p-3 bg-primary text-white">Your product Status:</div>
      <div className="input-group mx-auto w-75">
        <input
          type="text"
          className="form-control"
          placeholder="are you managment Or user?(Enter Security name and password)"
          onKeyUp={changeSide}
        />
      </div>
      <div className="p-2 border w-75 mx-auto my-2">
        {Products.map((product) => (
          <div
            key={product.productId}
            className="p-3 d-flex gap-3 justify-content-between align-items-center"
          >
            <div className="h6 text-black">{product.productId}</div>
            <div className="h6 text-black">{product.productName}</div>
            <div className="h6 text-black">{product.orderStatus}</div>
            {workOrder === "manager" && (
              <div className="d-flex align-items-center gap-2">
                <input
                  type="text"
                  className="p-2"
                  placeholder="change status"
                  onChange={(e) => submitManagerChanges(e, product)}
                  onBlur={(e) => clearInputValue(e)}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
