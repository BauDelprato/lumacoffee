import "./Categories.css";

import categories from "../../data/categories";

function Categories(){

    return(

        <section className="categories">

            <div className="categories-header">

                <span className="categories-subtitle">

                    Nuestro menú

                </span>

                <h2 className="categories-title">

                    Explora nuestras categorías

                </h2>

            </div>

            <div className="categories-grid">

                {categories.map((category)=>(
                    <div
                        key={category.id}
                        className="category-card"
                    >

                        <div className="category-icon">

                            {category.icon}

                        </div>

                        <h3 className="category-name">

                            {category.name}

                        </h3>

                    </div>
                ))}

            </div>

        </section>

    )

}

export default Categories;