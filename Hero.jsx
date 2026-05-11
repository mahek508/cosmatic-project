import React from 'react'
import './Hero.css';

const Hero = () => {
  return (
    <>
        <section className="hero">
			<div className="hero-content">
				<h1>Glow Naturally </h1>
				<p>
				Discover premium skincare & beauty products
				made with love for your natural glow.
				</p>
				<div className="hero-buttons">
					<button className="shop-button">Shop Now</button>
				</div>
			</div>

			<div className="hero-image">
				<img src="images/hero.png.png" alt="cosmetic" />
			</div>
		</section>
    </>
  )
}

export default Hero;