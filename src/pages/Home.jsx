import React,{useState} from 'react'
import Hero from '../components/Hero.jsx'
import FeatureCards from '../components/FeatureCards.jsx'
import FeaturedArticles from '../components/FeaturedArticles.jsx'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import ProfileCard from '../components/ProfileDropdown.jsx'
function Home() {


  return (
    <div>
      <Hero />
      <FeatureCards />
      <FeaturedArticles ></FeaturedArticles>
      <Footer></Footer>
    </div>
  )
}

export default Home
