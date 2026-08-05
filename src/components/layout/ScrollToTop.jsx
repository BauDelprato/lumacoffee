import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { lenis } from "../../lib/lenis"; // Ajusta la ruta a tu archivo lenis.js

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    
    lenis.scrollTo(0, { immediate: true });
  }, [location.pathname]); 
}

export default ScrollToTop;