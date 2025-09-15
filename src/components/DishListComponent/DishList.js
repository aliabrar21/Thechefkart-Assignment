import { Component } from "react";
import { dishes } from "./../../data/mockDishes";
import DishCard from "../DishCardComponent/DishCard";
import './DishList.css';
import { FaChevronUp } from "react-icons/fa";
import { Link } from "react-router-dom";
class DishList extends Component {
    state = {
        selectedItem: null,
        showItem: false,
        showIngredients: false
    };

    // When the user clicks "Show Details"
    itemDetails = (id) => {
        const dishitem = dishes.find((eachItem) => eachItem.id === id);
        this.setState({ selectedItem: dishitem, showItem: true });
    };

    // Close popup
    closePopup = () => {
        this.setState({ selectedItem: null, showItem: false });
    };

    openIngredients = (dish) => {
        this.setState({ selectedItem: dish, showIngredients: true });
    };

    closeIngredients = () => {
        this.setState({ showIngredients: false, selectedItem: null });
    };

    render() {
        const { selectedItem, showItem } = this.state;
        const { onCountItem, filteredDishes,
            onRemoveItem, itemIs, addedItems } = this.props

        return (
            <div className="dishlisi-container">
                <div className="dishlist-header-container">
                    <h1>North Indian</h1>
                    <FaChevronUp />
                </div>

                <ul className="dishlist-li">
                    {filteredDishes.map((eachItem) => (
                        <DishCard
                            dishlist={eachItem}
                            key={eachItem.id}
                            itemDetails={this.itemDetails}
                            onCountItem={onCountItem}
                            onRemoveItem={onRemoveItem}
                            itemIs={itemIs}
                            addedItems={addedItems}
                        />
                    ))}
                </ul>

                {showItem && selectedItem && (
                    <div className="popup-overlay" onClick={this.closePopup}>
                        <div
                            className="popup-content"
                            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                        >
                            <button className="popup-close" onClick={this.closePopup}>✖</button>
                            <h2 className="popup-h2">{selectedItem.name}</h2>
                            <img src={selectedItem.image} alt={selectedItem.name} className="popup-img" />
                            <p className="popup-des">{selectedItem.description}</p>
                            <p className="popup-type"><strong>Type:</strong> {selectedItem.type}</p>
                            <p className="popup-type"><strong>Meal Type:</strong> {selectedItem.mealType}</p>

                            <Link
                                to={`/ingredients/${selectedItem.id}`}
                                className="popup-link"
                            >
                                View Ingredients
                            </Link>
                            <button
                                className="popup-remove-button"
                                onClick={() => {
                                    onRemoveItem(selectedItem.id);
                                    this.closePopup();
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

export default DishList;
