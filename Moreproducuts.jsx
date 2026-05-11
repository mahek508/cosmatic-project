import React from 'react';
import "./Moreproducts.css";




const Moreproducuts = () => {
    
  return (
   <> 
          <div className="more-product">
            <button className="more-btn">VIEW MORE PRODUCTS</button>
          </div>  
            <section className="banner">
                <div className="inner">
                    <div className="banner-img">
                        <img src="images/Parralax.jpg" alt=""/>
                    </div>

                    <div className="banner-text">
                        <h1>Be Perfect in<br/> 
                        <span>the world of beauty</span>
                        </h1>
                        <p>Regardless of what they are doing at the gym, most guys just work out...</p>
                        <btn className="shop-btn">SHOP NOW</btn>
                    </div>
                </div>
            </section>
   </>
  )
}

export default Moreproducuts