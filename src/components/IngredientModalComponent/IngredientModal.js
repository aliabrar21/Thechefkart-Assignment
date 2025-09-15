import { Component } from "react";
import { useParams } from "react-router-dom";
import { dishes } from "./../../data/mockDishes";
import "./IngredienModel.css";

function IngredienModelWrapper() {
    const { id } = useParams(); // get dish id from URL
    return <IngredienModel dishId={parseInt(id)} />;
}

class IngredienModel extends Component {
    render() {
        const { dishId } = this.props;
        const dish = dishes.find(d => d.id === dishId);

        if (!dish) return <h2>Dish not found</h2>;

        return (
            <div className="ingredient-page">
                <h2 className="ingredient-head">Ingredients for {dish.name}</h2>
                <img src={dish.image} alt={dish.name} className="ingredient-img" />
                <p className="ingredient-des">{dish.description}</p>
                <h3 className="ingredient-ind-head">Ingredients:</h3>
                <ul className="ingredient-list">
                    {dish.ingredients && dish.ingredients.length > 0 ? (
                        dish.ingredients.map((item, index) => (
                            <li key={index} className="ingredient-li">
                                {item.name} – {item.quantity}
                            </li>
                        ))
                    ) : (
                        <li className="ingredient-no">No ingredients available</li>
                    )}
                </ul>
            </div>
        );
    }
}

export default IngredienModelWrapper;
