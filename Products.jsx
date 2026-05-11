import React from 'react'
import "./Products.css";
import { FaRegHeart } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { BiBarChart } from "react-icons/bi";

const products = [
	  {
		id: 1,
		name: "Ascorbic Acid 8% + Alpha Arbutin 2% 30ml",
		price: 399,
		img1: "images/22-261x300.jpg",
		img2: "images/22_02-261x300.jpg",
	  },
	  {
		id: 2,
		name: " Granactive Retinoid 2% In Squalane 30ml",
		price: 249,
    oldPrice: 399,
		img1: "images/20-261x300.jpg",
		img2: "images/20_02-261x300.jpg",
	  },
	  {
		id: 3,
		name: "Overnight Glow Dark Spot Sleeping Cream 50ml",
		price: 249,
		oldPrice: 299,
		img1: "images/18-261x300.jpg",
		img2: "images/18_02-261x300.jpg",
	  },
	  {
		id: 4,
		name: "Mz Skin Reviving Antioxidant Glow Oil 30ml",
		price: 399,
		img1: "images/16-261x300.jpg",
		img2: "images/16_02-261x300.jpg",
	  },
	];
const Products = () => {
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

export default Products;