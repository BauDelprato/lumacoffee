
import { useParams } from "react-router-dom";
import ProductGrid from "../components/products/ProductGrid";
import Footer from "../components/sections/Footer";
function CategoryPage() {

    const { categoryId } = useParams();

    

    return (
            <>
                <ProductGrid categoryId={categoryId} />

                <Footer/>
            </>
    )
            

}

export default CategoryPage;