import React from 'react';
import { TbMoneybag } from "react-icons/tb"; 
import { GiCommercialAirplane } from "react-icons/gi"; 
import { FaRegThumbsUp } from "react-icons/fa"; 
import { FaSmile } from "react-icons/fa";

const Hello = () => {
  return (
    <>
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
    
    </>
  )
}

export default Hello;