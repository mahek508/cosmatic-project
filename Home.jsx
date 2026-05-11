import React from 'react'

import Hero from './Components/Hero';
import Newarrivals from './Components/Newarrivals';
import Products from './Components/Products';
import Moreproducuts from './Components/Moreproducuts';
import Testimonial from './Components/Testimonial';
import News from './Components/News';
import Brandslider from './Components/Brandslider';
import Footer from './Components/Footer';
import Header from './Components/Header';
const Home = () => {
  return (
    <>
        <Header/>
        <Hero/>
        <Newarrivals/>
        <Products/>
        <Moreproducuts/>
        <Testimonial/>
        <News/>
        <Brandslider/>
        <Footer/>
        
    </>
  )
}

export default Home;