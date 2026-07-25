import { useState } from "react";

import Navbar from "../components/sections/Navbar";
import Hero from "../components/sections/Hero";
import Categories from "../components/sections/Categories";
import ProductGrid from "../components/products/ProductGrid";
function Menu() {

    const [selectedCategory, setSelectedCategory] = useState(0);

    function handleCategorySelect(categoryId){
        setSelectedCategory(categoryId);
    }

    return (
        <>
            <h1>Luma Coffee - Menú Virtual</h1>

            <Hero/>

            <Categories
                
                selectedCategory={selectedCategory}
                onCategorySelect={handleCategorySelect}
            
            />

            <ProductGrid 

                selectedCategory={selectedCategory}

            />

            <Navbar/>

            

        </>
    );

    
}

export default Menu;