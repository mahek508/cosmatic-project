import React from 'react'
import './Newarrivals.css';
import { FaRegHeart } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { BiBarChart } from "react-icons/bi";


const products = [
  {
    id: 1,
    name: "Laneige Lip Sleeping Mask Nuit Pure 20g",
    price: 249,
    oldPrice: 299,
    img1: "images/21-261x300.jpg",
    img2: "images/21_02-261x300.jpg",
  },
  {
    id: 2,
    name: " Ceo Afterglow Brighting Vitamin C Cream",
    price: 299,
    img1: "images/23-261x300.jpg",
    img2: "images/23_02-261x300.jpg",
  },
  {
    id: 3,
    name: " Charlotte Tillbury Magic Skin Duo",
    price: 69,
    oldPrice: 71,
    img1: "images/19-261x300.jpg",
    img2: "images/19_02-261x300.jpg",
  },
  {
    id: 4,
    name: "Ren Hyaluronic Acid 2% + B5 30ml",
    price: 399,
    oldPrice: 499,
    img1: "images/17-261x300.jpg",
    img2: "images/17_02-261x300.jpg",
  },
];


const Newarrivals = () => {
     // BUTTON FUNCTIONS
  const addToCart = (item) => {
    alert(item.name + " added to cart 🛒");
  };

  const addToWishlist = (item) => {
    alert(item.name + " added to wishlist ❤️");
  };

  const quickView = (item) => {
    alert("Quick view: " + item.name);
  };

  const compare = (item) => {
    alert("Compare: " + item.name);
  };
  return (
   <>
        <div className="container">
      <h5 className="title">OUR BEST SELLER</h5>
      <h1 className="heading">New Arrivals</h1>
      

      <div className="products">
        {products.map((item) => (
          <div className="card" key={item.id}>

            <div className="img-box">
              <img src={item.img1} className="img1" alt="" />
              <img src={item.img2} className="img2" alt="" />

              {/* ICONS */}
              <div className="icons">
                <i className="fa fa-eye" onClick={() => quickView(item)}><FaRegHeart /></i>
                <i className="fa fa-heart" onClick={() => addToWishlist(item)}><BiBarChart /></i>
                <i className="fa fa-repeat" onClick={() => compare(item)}><FaRegEye /></i>
              </div>

              {/* ADD TO CART */}
              <div className="cart-btn" onClick={() => addToCart(item)}>
                Add to Cart
              </div>
            </div>

            <h3 className="name">{item.name}</h3>

            <div className="stars">★★★★★</div>

            <div className="price">
              {item.oldPrice && (
                <span className="old-price">₹{item.oldPrice}</span>
              )}
              ₹{item.price}
            </div>

          </div>
        ))}
      </div>
    </div>
   </>
  )
}

export default Newarrivals;