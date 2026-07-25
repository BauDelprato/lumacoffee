import "./Categories.css";

import categories from "../../data/categories";

function Categories({ selectedCategory, onCategorySelect }){

    return(

        <section className="categories">

            <div className="categories-header">

                <span className="categories-subtitle">

                    Nuestro menú

                </span>

                <h2 className="categories-title">

                    Explora nuestros productos

                </h2>

            </div>

            <div className="categories-grid">

                {categories.map((category)=>(
                    <div
                        key={category.id}
                        className={
                            selectedCategory === category.id
                            ? "category-card active"
                            : "category-card"
                        }
                        onClick={() => onCategorySelect(category.id)}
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