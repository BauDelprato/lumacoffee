import "./ProductGrid.css";

import products from "../../data/products";
import categories from "../../data/categories";

function ProductGrid( { categoryId } ) {

    /*debug*//*
    console.log(categoryId);
    console.log(categoryIdNumber);
    console.log(products);
    console.log(filteredProducts);*/

    const categoryIdNumber = Number(categoryId);

    const filteredProducts = products.filter(
        (product) => product.categoryId === categoryIdNumber
    );

    const selectedCategoryData = categories.find(
        (category) => category.id === categoryIdNumber
    );

    return (
        <section className="products">
            <h4 className="products-title">
                {selectedCategoryData?.name || "Todos los productos"}
            </h4>
            <div className="products-grid">
                {filteredProducts.map((product)=>(
                    <div 
                        key={product.id}
                        className="product-card"
                    >
                        <div>
                            {product.icon}
                        </div>
                        <div>
                            {product.name}
                        </div>
                        <div>
                            $ {product.price}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );

}

export default ProductGrid;