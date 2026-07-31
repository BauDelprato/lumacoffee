import "./Hero.css"
import Particles from "../particles/Particles.jsx";

import heroImage from "../../assets/hero/hero-img.png";

function Hero () {

    

    return (
        <div className="hero">
            <Particles />
            <div className="hero-content">
                <h1>Luma Coffee</h1>
                <h2>Bienvenido</h2>
                <p>Disfruta de nuestra selección de cafés y productos de alta calidad.</p>
            </div>
            <div className="hero-image">
                <img src={heroImage} alt="Imagen de café" />
            </div>
        </div>
    );
}

export default Hero;