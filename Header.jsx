import React from "react";
import "./Header.css";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaSearch, FaUser, FaShoppingBag } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaRss } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";

const Header = () => {
  return (
    <>
      {/* Top Bar */}
      <div className="topbar">
        <div className="topbar-left">
          <FaFacebookF />
          <FaXTwitter />
          <FaInstagram />
          <FaYoutube />
          <FaRss />
          <FaLinkedinIn />
        </div>
        <div className="topbar-right">
          <p>Free shipping for all order over $100</p>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="navbar">
        <div className="logo">
            <img src="images/logo.svg" alt=""/>
        </div>

        <ul className="nav-links">
          <li className="active">HOME</li>
          <li className="shop-menu">SHOP <FaAngleDown  className='icons'/>
              <div className="mega-menu">
                        <div className="mega-column">
                            <h4>Product Types</h4>
                            <p>Simple Product</p>
                            <p>Grouped Product</p>
                            <p>External/Affiliate Product</p>
                            <p>Variable Product</p>
                            <p>Sale Product</p>
                            <p>Upsell Products</p>
                            <p>Cross-sell Product</p>
                        </div>
                            {/* Column 2 */}
                        <div className="mega-column">
                            <h4>WooCommerce Pages</h4>
                            <p>Shop Page</p>
                            <p>Category Page</p>
                            <p>Shopping Cart</p>
                            <p>Checkout Page</p>
                            <p>My Account</p>
                            <p>Shop Ajax Filter</p>
                            <p>Private Policy</p>
                        </div>

                            {/* Column 3 */}
                        <div className="mega-column">
                        <h4>Product Features</h4>
                        <p>Stock Progress Bar</p>
                        <p>Product Brand</p>
                        <p>Countdown Timer</p>
                        <p>Size Guide Table</p>
                        <p>Product Varitation Gallary</p>
                        <p>Product Video</p>
                        </div>
                        {/* right image */}
                        <div className="offer-box">
                            <img src='images/Shop-banner.png' alt='img' />
                             <div className="offer-text">
                                <span>OFFER!</span>
                                <h3>Flat 80%<br></br> 
                                
                                    OFF</h3>
                            </div>
                        </div>
                    </div>
          </li>
          <li className="category menu">CATEGORIES <FaAngleDown  className='icons'/><span className="sale">SALE</span>
          <div className="category-dropdown">
                         {/* LEFT SIDE 3 COLUMN GRID */}
                        <div className="category-grid">
                            <div>
                                <h4>Serum</h4>
                                <p>Anti-Aging</p>
                                <p>Brightening</p>
                                <p>Exfoliating</p>
                                <p>Hydrating Serums</p>

                                <h4>Concealer</h4>
                                <p>Cream concealer</p>
                                <p>Liquid concealer</p>
                                <p>Powder concealer</p>
                            </div>
                            <div>
                                <h4>Creams</h4>
                                <p>Cleansing Creams</p>
                                <p>Cold Creams</p>
                                <p>Massage Creams</p>
                                <p>Night Creams</p>

                                <h4>Cosmeceutical</h4>
                                <p>Antioxidants</p>
                                <p>Botanicals</p>
                                <p>Retinoids</p>
                            </div>
                            <div>
                                <h4>Foundation</h4>
                                <p>Cream foundation</p>
                                <p>Liquid foundation</p>
                                <p>Serum foundation</p>
                                <p>Tinted oil foundation</p>

                                <h4>Moisturiser</h4>
                                <p>Emollients</p>
                                <p>Humectants</p>
                                <p>Occlusives</p>
                            </div>
                        </div>
                              {/* RIGHT SIDE BEST SELLING */}
                              <div className="best-selling">
                                <h4>Best Selling </h4>
                                <div className="product">
                                    <img src='images/15-261x300.jpg' alt='product'/>
                                    <div>
                                        <p>Moon Fruit 1% Bakuchiol Alternative Serum</p>
                                        <span>$300</span>
                                    </div>
                                </div>
                                <div className="product">
                                    <img src='images/16-261x300.jpg' alt='product'/>
                                    <div>
                                        <p>Ren Hyaluronic Acid 2% + B5 30ml</p>
                                        <span><del>$499</del>$399</span>
                                    </div>
                                </div>
                                <div className="product">
                                    <img src='images/17-261x300.jpg' alt='product'/>
                                    <div>
                                        <p>Mz Skin Reviving  Antioxidant Oil 30ml</p>
                                        <span>$199</span>
                                    </div>
                                </div>
                                <div className="product">
                                    <img src='images/18-261x300.jpg' alt='product'/>
                                    <div>
                                        <p>Overnight Glow Dark Spot Sleeping Cream 50ml</p>
                                        <span><del>$299</del>$249</span>
                                    </div>
                                </div>
                              </div>
                        
                    </div>
          </li>
          <li className="product-menu">PRODUCTS <FaAngleDown  className='icons'/><span className="hot">HOT</span>
            <div className="product-dropdown">
                        
                        {/* Top Categories */}
                        <div className="product-top">
                            <span>Serum</span>
                            <span>|</span>
                            <span>Moisturiser</span>
                            <span>|</span>
                            <span>Cream</span>
                        </div>
                        <div className="product-grid">
                            <div className="product-card">
                                <div className="image-box">
                                    <img src='images/22-261x300.jpg' alt='' className='main-img'/>
                                    <img src='images/22_02-261x300.jpg' alt='' className='hover-img'/>
                                </div>
                                <h4>Ascrobic Acid 8% + Alpha Arbutin 2% 30ml</h4>
                                <div className="stars">
                                    <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                                </div>
                                <p>$399</p>
                            </div>
                            <div className="product-card">
                                <div className="image-box">
                                    <span className="badge">-17%</span>
                                    <img src='images/23-261x300.jpg' alt='' className='main-img'/>
                                    <img src='images/23_02-261x300.jpg' alt='' className='hover-img'/>
                                </div>
                                <h4>Ceo Afterglow Brightening Vitamin C Cream</h4>
                                <div className="stars">
                                    <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                                </div>
                               <p className="price">
                                    <span className="old">$349</span> $299
                                </p>
                            </div>
                            <div className="product-card">
                                <div className="image-box">
                                    <img src='images/20-261x300.jpg' alt='' className='main-img'/>
                                    <img src='images/20_02-261x300.jpg' alt=''  className='hover-img'/>
                                <h4>Granactive Retinoid 2% In Squalane 30ml</h4>
                                <div className="stars">
                                    <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                                </div>
                                <p className="price">$249 – $399</p>
                                </div>
                            </div>
                            <div className="product-card">
                                <div className="image-box">
                                    <span className="badge">-20%</span>
                                    <img src='images/17-261x300.jpg' alt='' className='main-img'/>
                                    <img src='images/17_02-261x300.jpg' alt='' className='hover-img'/>
                                </div>
                               <h4>Ren Hyaluronic Acid 2% + B5</h4>
                                <div className="stars">
                                    <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                                </div>
                                <p className="price">
                                    <span className="old">$449</span> $399
                                </p>
                            </div>
                        </div>
                    </div>
          </li>
          <li className="top-menu">TOP DEALS <FaAngleDown  className='icons'/>
            <div className="top-dropdown">
                        <div className="dropdown-container">
                               {/* LEFT SIDE 8 CIRCLE PRODUCTS */}
                               <div className="left-products">
                                <div className="circle-item">
                                    <img src='images/cat-01.jpg' alt=''/>
                                    <p>Serum</p>
                                </div>
                                <div className="circle-item">
                                    <img src='images/cat-02.jpg' alt=''/>
                                    <p>Moisturiser</p>
                                </div>
                                <div className="circle-item">
                                    <img src='images/cat-03.jpg' alt=''/>
                                    <p>Cream</p>
                                </div>
                                <div className="circle-item">
                                    <img src='images/cat-04.jpg' alt=''/>
                                    <p>Facewash</p>
                                </div>
                                <div className="circle-item">
                                    <img src='images/cat-05.jpg' alt=''/>
                                    <p>Sunscreem</p>
                                </div>
                                <div className="circle-item">
                                    <img src='images/cat-06.jpg' alt=''/>
                                    <p>Toner</p>
                                </div>
                                <div className="circle-item">
                                    <img src='images/cat-07.jpg' alt=''/>
                                    <p>Mask</p>
                                </div>
                                <div className="circle-item">
                                    <img src='images/cat-08.jpg' alt=''/>
                                    <p>Oil</p>
                                </div>
                               </div>
                                  {/* RIGHT SIDE 6 PRODUCT CARDS */}
                               <div className="right-products">
                                    <div className="product-cards">
                                        <img src='images/17-261x300.jpg' alt=''/>
                                        <h3>Ren Hyaluronic Acid 2% + B5 30ml</h3><br/>
                                        <span><del>$499</del> $399</span>
                                    </div>
                                    <div className="product-cards">
                                        <img src='images/11-261x300.jpg' alt=''/>
                                        <h3>Super C Smart Nutrient Beauty Capsules</h3><br/>
                                        <span>$69 - $399</span>
                                    </div>
                                    <div className="product-cards">
                                        <img src='images/01-261x300.jpg' alt=''/>
                                        <h3>Paula's Resist  Hydalronic Fluid Spf50 60ml</h3><br/>
                                        <span>$29 - $33</span>
                                    </div>
                                    <div className="product-cards">
                                        <img src='images/13-261x300.jpg' alt=''/>
                                        <h3>Eve Lam Renewal Treatment Oil 30ml</h3><br/>
                                        <span>$99 - $119</span>
                                    </div>
                                    <div className="product-cards">
                                        <img src='images/16-261x300.jpg' alt=''/>
                                        <h3>Mz Skin Reviving Antioxidant Glow Oil 30ml</h3><br/>
                                        <span>$199</span>
                                    </div>
                                    <div className="product-cards">
                                        <img src='images/19-261x300.jpg' alt=""/>
                                        <h3>Charlotte Tilbury Magic Skin Duo</h3><br/>
                                        <span><del>$71</del>$69</span>
                                    </div>
                               </div>
                        </div>
                    </div>
          </li>
          <li className="nav-item element-menu">ELEMENTS <FaAngleDown  className='icons'/> 
            <div className="element-dropdown">
                         <ul>
                            <li>Accordion</li>
                            <li>Icon Box</li>
                            <li>Portfolio</li>
                            <li>
                                FAQs <span className="ask">ASK</span>
                            </li>
                            <li>Gallery</li>
                            <li>
                                Tabs <span className="new">NEW</span>
                            </li>
                            <li>Blog</li>
                            <li>About Us</li>
                            <li>Contact Us</li>
                        </ul>
                    </div>
          </li>
        </ul>

        <div className="nav-icons">
          <FaSearch className="cart" />
          <FaUser className="cart"/>
          <div className="cart">
            <FaShoppingBag />
            <span>0</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;