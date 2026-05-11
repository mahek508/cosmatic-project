import React from "react";
import './Footer.css';

import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { FaFacebookF } from "react-icons/fa";
import { TbMoneybag } from "react-icons/tb";
import { GiCommercialAirplane } from "react-icons/gi";
import { FaRegThumbsUp } from "react-icons/fa";
import { FaSmile } from "react-icons/fa";
import { AiOutlineX } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa6";
import { FiYoutube } from "react-icons/fi";
import { FaRss } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { CgCopyright } from "react-icons/cg";

const Footer = () => {
    return (
        <> 
            <div className="newsletter">
                <div className="newsletter-left">
                    <h1>Newsletter</h1>
                    <span className="divider"></span>
                    <p>If you are unable to load any pages, <br></br>check your computer.</p>
                </div>

                <div className="newsletter-right">
                    <input type="email" placeholder="Your email address" className="email" />
                    <button>SUBSCRIBE</button>
                </div>
            </div>

            {/* footer start */}
                <div className="footer">
                    <div className="footer-features">
                        <div className="feature">
                            <FaSmile className="svg"/>
                            <div>
                                <h4>100% Satisfaction</h4>
                                <p>If you are unable</p>
                            </div>
                       </div>
                        <div className="feature">
                            < FaRegThumbsUp className="svg" />
                            <div>
                                <h4>Save 20% When You</h4>
                                <p> If you are unable</p>
                            </div>
                        </div>
                        <div className="feature">
                            <GiCommercialAirplane className="svg"/>
                            <div>
                                <h4>Fast free Shipping</h4>
                                <p>If you are unable</p>
                            </div>
                        </div>
                        <div className="feature">
                            <TbMoneybag className="svg"/>
                            <div>
                                <h4>14-Day Money Back</h4>
                                <p>If you are unable</p>
                            </div>
                        </div>
                    </div>

                    <hr/>
                    <div className="footer-content">
                         <div>
                            <h4>Info</h4>
                        <ul>
                            <li>Contact Us</li>
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Our Stories</li>
                            <li>Press</li>
                        </ul>
                        </div>
                        <div>
                            <h4>Policy</h4>
                        <ul>
                            <li>Return Policy</li>
                            <li>Terms Of Use</li>
                            <li>Security</li>
                            <li>Privacy</li>
                            <li>Sitemap</li>
                        </ul>
                        </div>
                        <div>
                            <h4>Help</h4>
                        <ul>
                            <li>Term & Policy</li>
                            <li>Press</li>
                            <li>Careers</li>
                            <li>Delivery</li>
                            <li>Service</li>
                        </ul>
                        </div>
                        <div>
                            <h4>Contact</h4>
                            <p><FaLocationDot /> 99 New Theme St, XY, USA 12345 Beside th Sun point land.</p>
                            <p className="icon"><FaPhoneAlt />  +00 123-456-789</p>
                            <p className="icon"><TfiEmail />  demo@axample.com</p>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom-bar">
                        <div className="footer-social">
                        <FaFacebookF />
                        <AiOutlineX />
                        <FaInstagram />
                        <FiYoutube />
                        <FaRss />
                        <FaLinkedinIn />
                        </div>
                            <p><CgCopyright /> 2026 Adorsy - Wordpress Theme by Avanam</p>
                        <div className="payments-payments">
                            <img src="images/payment.png" alt=""/>
                        </div>
                    </div>


            {/* footer end */}


        </>
    )
}
export default Footer;