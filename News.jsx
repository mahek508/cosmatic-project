import React, { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./News.css";

const data = [
    { img: "images/blog-18.jpg", 
    title: " How to write a Blog Post Readers Love", 
    date: "February 9, 2024", 
    desc: "Why the world would end without travel coupons The 16  worst songs about spa deals..." 
    },
    { img: "images/blog-17.jpg", 
    title: "9 Content Marketing Trends and Ideas to Increase Traffic", 
    date: "February 7, 2024", 
    desc: "Why do people think wholesale accessories are a good ideas? unbelievable cool tech gadget success..." 
    },
    { img: "images/blog-16.jpg", 
    title: " The Ultimate Guide to Marketing Strategies to Improve Sales", 
    date: "February 5, 2024", 
    desc: "Many things about electronic devices your kids don't want you to know How storage devices..." 
    },
    { img: "images/blog-15.jpg", 
    title: "50 Best Sales Questions to Determine your Customer's Needs", 
    date: "February 3, 2024", 
    desc: "The unconventional guide to the Software applications. Why do people think buisness software is a..." 
    },
    { img: "images/blog-14.jpg", 
    title: "6 Simple Ways To Boost Your Ecommerce Conversion Rate", 
    date: "February 1, 2024", 
    desc: "The Best ways to utilize interview techniques. 18 things your boss experts you know about..." 
    },
    { img: "images/blog-13.jpg", 
    title: "9 Customer Experience Trends That'll Define the Next year", 
    date: "January 29, 2024", 
    desc: "The oddest place you will find financial reports. Will buisnesses ever rule the World That..." 
    }
];

const News = () => {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const dragging = useRef(false);

  const maxIndex = data.length - 3;

  const next = () => index < maxIndex && setIndex(index + 1);
  const prev = () => index > 0 && setIndex(index - 1);

  // Desktop swipe
  const onMouseDown = (e) => {
    dragging.current = true;
    startX.current = e.clientX;
  };

  const onMouseUp = (e) => {
    if (!dragging.current) return;
    const diff = startX.current - e.clientX;
    if (diff > 80) next();
    if (diff < -80) prev();
    dragging.current = false;
  };

  // Mobile swipe
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 80) next();
    if (diff < -80) prev();
  };

  return (
    <div className="news-wrapper">
      <p className="small-title">JUST IN TIME</p>
      <h2>Latest News</h2>

      <div
        className="slider-box"
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={() => (dragging.current = false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* LEFT BUTTON */}
        <button className="nav-btn left" onClick={prev}>
          <FiChevronLeft />
        </button>

        {/* RIGHT BUTTON */}
        <button className="nav-btn right" onClick={next}>
          <FiChevronRight />
        </button>

        <div
          className="slider-track"
          style={{ transform: `translateX(-${index * 33.333}%)` }}
        >
          {data.map((item, i) => (
            <div className="news-card" key={i}>
              <div className="img-wrap">
                <img src={item.img} alt="" />
              </div>
              <p className="date">{item.date} &nbsp; . by Editor</p>
              <h3>{item.title}</h3>
              <p className="desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
