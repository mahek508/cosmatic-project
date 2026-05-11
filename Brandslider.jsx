import { useRef } from "react";
import './Brandslider.css';
import { MdOutlineKeyboardArrowLeft,  MdKeyboardArrowRight } from "react-icons/md";

const logo = [
    "images/brand1.png",
    "images/brand2.png",
    "images/brand3.png",
    "images/brand4.png",
    "images/brand5.png",
    "images/brand6.png",
    "images/brand7.png",
]

const Brandslider = () => {

    const sliderRef = useRef(null);

    const scrollLeft = () => {
         sliderRef.current.scrollBy({
        left: -220,
        behavior: "smooth",
    });
    };
    const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 220,
      behavior: "smooth",
    });
    };
        return (
        <>

            <div className="slider-wrapper">
                <button className="arrow left" onClick={scrollLeft}>
                    <MdOutlineKeyboardArrowLeft />
                </button>

            <div className="slider" ref={sliderRef}>
                {[...logo, ...logo].map((logo, index) => (
                    <div className="slide" key={index}>
                        <img src={logo} alt="brand" />
                    </div>
                ))}
            </div>

                <button className="arrow right" onClick={scrollRight}>
                    <MdKeyboardArrowRight />
                </button>
            </div>

        </>
    );
};
export default Brandslider;