
import { useParams } from "react-router-dom";
import ProductGrid from "../components/products/ProductGrid";

function CategoryPage() {

    const { categoryId } = useParams();

    

    return (
            <>
                <ProductGrid categoryId={categoryId} />
            </>
    )
            

}

export default CategoryPage;