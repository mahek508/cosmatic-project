import React from 'react'
import './Testimonial.css';
import { FaQuoteRight } from "react-icons/fa";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Testimonial = () => {
  return (
        <>
             <section className="testimonial">
                <p className="small-title">WHAT CLIENT SAYS</p>
                <h2>Testimonial</h2>

                <div className="quote"><FaQuoteRight /></div>

                <div className="testimonial-box">
                 <button className="nav left">
                        <FaChevronLeft />
                    </button>

                    <div className="content">
                        <p>Alteration in some form injected humour words which don't even slightly
                            believable. If you are going use passage of Lorem Ipsum, you need to be sure.
                        </p>
                        <h4>DR. NIDHEN JOHEN</h4>
                        <span>CEO of Fianance</span>
                    </div>
                    <button className="nav right">
                       <FaChevronRight />
                    </button>
                
                </div>

            </section>
        </>
  )
}

export default Testimonial;