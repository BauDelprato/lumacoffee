import "./Categories.css";
import { useNavigate } from "react-router-dom";
import categories from "../../data/categories";

function Categories(){

    const navigate = useNavigate();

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
                    className="category-card"
                    onClick={() => navigate(`/category/${category.id}`)}
                >

                    <div className="category-icon">
                        <img src={category.icon} alt={category.name} />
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