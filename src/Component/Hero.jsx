import React from 'react'
import './hero.css'
import image1 from "../Component/images/phone_2.png"
const Hero = () => {
  return (
   <>
   <section className="hero" id="home">
      <div className="hero-text">
        <h1>Promote Your App with SoftLand</h1>
        <p>
          We are team of talented designers making websites with Bootstrap.
        </p>

        <div className="btns">
          <button><i class="fa-brands fa-google-play">Google Play</i></button>
          <button><i class="fa-brands fa-apple">App Store</i></button>
        </div>
      </div>

      <div className="hero-img">
        <img src={image1} alt="app" />
      </div>
    </section>
   
   </>
  )
}

export default Hero
