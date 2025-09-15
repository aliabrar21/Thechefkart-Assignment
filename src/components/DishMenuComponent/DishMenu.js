import { Component } from "react";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { CiSearch } from "react-icons/ci";

import DishList from "../DishListComponent/DishList";
import DishType from "../DishType.component/DishType";

import "./DishMenu.css";
import { dishes } from "../../data/mockDishes";

class DishMenu extends Component {
    state = {
        userSearch: "",
        stater: 0,
        maincourse: 0,
        desert: 0,
        sides: 0,
        selectedMealType: "ALL",
        vegOrNonveg: "ALL",
        toglebtnName1: false, // Veg toggle
        toglebtnName2: false, // Non-Veg toggle
        itemIs: false,        // slide-up panel open/close
        addedItems: {}        // {id: true}
    };

    // Add Item
    onCountItem = (id) => {
        const dishitem = dishes.find((eachItem) => eachItem.id === id);
        if (!dishitem) return;

        switch (dishitem.mealType) {
            case "STARTER":
                this.setState((prev) => ({ stater: prev.stater + 1 }));
                break;
            case "MAIN COURSE":
                this.setState((prev) => ({ maincourse: prev.maincourse + 1 }));
                break;
            case "DESSERT":
                this.setState((prev) => ({ desert: prev.desert + 1 }));
                break;
            case "SIDES":
                this.setState((prev) => ({ sides: prev.sides + 1 }));
                break;
            default:
                break;
        }

        this.setState((prev) => ({
            addedItems: { ...prev.addedItems, [id]: true },
        }));
    };

    // Remove Item
    onRemoveItem = (id) => {
        const dishitem = dishes.find((eachItem) => eachItem.id === id);
        if (!dishitem) return;

        switch (dishitem.mealType) {
            case "STARTER":
                this.setState((prev) => ({ stater: Math.max(prev.stater - 1, 0) }));
                break;
            case "MAIN COURSE":
                this.setState((prev) => ({ maincourse: Math.max(prev.maincourse - 1, 0) }));
                break;
            case "DESSERT":
                this.setState((prev) => ({ desert: Math.max(prev.desert - 1, 0) }));
                break;
            case "SIDES":
                this.setState((prev) => ({ sides: Math.max(prev.sides - 1, 0) }));
                break;
            default:
                break;
        }

        this.setState((prev) => {
            const updated = { ...prev.addedItems };
            delete updated[id];
            return { addedItems: updated };
        });
    };

    render() {
        const {
            userSearch, stater, maincourse,
            desert, sides, selectedMealType,
            vegOrNonveg, itemIs, addedItems
        } = this.state;

        // Filters
        const filteredDishes = dishes.filter((dish) => {
            const matchesSearch = dish.name.toLowerCase().includes(userSearch.toLowerCase());
            const matchesMealType =
                selectedMealType === "ALL" || dish.mealType === selectedMealType;
            const matchesVegType =
                vegOrNonveg === "ALL" || dish.type === vegOrNonveg;
            return matchesSearch && matchesMealType && matchesVegType;
        });

        const totalSelected = Object.keys(addedItems).length;
        const selectedDishDetails = dishes.filter((d) => addedItems[d.id]);

        return (
            <div className="bg">
                <div className="dishmenu-bgcontainer">
                    <div className="search-container">
                        <MdKeyboardArrowLeft className="left-icon" />
                        <input
                            type="text"
                            placeholder="Search dish for your party..."
                            className="searchbar"
                            onChange={(e) => this.setState({ userSearch: e.target.value })}
                        />
                        <CiSearch className="search-icon" />
                    </div>

                    <DishType
                        stater={stater}
                        maincourse={maincourse}
                        desert={desert}
                        sides={sides}
                        onChangeMeal={(mealType) => this.setState({ selectedMealType: mealType })}
                    />

                    {/* Veg/Non-Veg Filters */}
                    <div className="filter-container">
                        <p>Main Course Selected ({maincourse})</p>
                        <div className="filters">

                            {/* Veg */}
                            <div className="btn-filter">
                                <button
                                    onClick={() => {
                                        this.setState((prev) => {
                                            const newToggle = !prev.toglebtnName1;
                                            let newType = "ALL";
                                            if (newToggle && prev.toglebtnName2) {
                                                newType = "ALL";
                                            } else if (newToggle) {
                                                newType = "VEG";
                                            } else if (prev.toglebtnName2) {
                                                newType = "NON-VEG";
                                            } else {
                                                newType = "ALL";
                                            }
                                            return { toglebtnName1: newToggle, vegOrNonveg: newType };
                                        });
                                    }}
                                    className={`togled-btn ${this.state.toglebtnName1 ? "togled1" : ""}`}
                                >
                                    <div className="thumb1"></div>
                                </button>
                                <p className="veg-pear">VEG</p>
                            </div>

                            {/* Non-Veg */}
                            <div className="btn-filter">
                                <button
                                    onClick={() => {
                                        this.setState((prev) => {
                                            const newToggle = !prev.toglebtnName2;
                                            let newType = "ALL";
                                            if (newToggle && prev.toglebtnName1) {
                                                newType = "ALL";
                                            } else if (newToggle) {
                                                newType = "NON-VEG";
                                            } else if (prev.toglebtnName1) {
                                                newType = "VEG";
                                            } else {
                                                newType = "ALL";
                                            }
                                            return { toglebtnName2: newToggle, vegOrNonveg: newType };
                                        });
                                    }}
                                    className={`togled-btn ${this.state.toglebtnName2 ? "togled2" : ""}`}
                                >
                                    <div className="thumb2"></div>
                                </button>
                                <p className="non-veg-pear">NON-VEG</p>
                            </div>
                        </div>
                    </div>

                    <DishList
                        filteredDishes={filteredDishes}
                        userSearch={userSearch}
                        onCountItem={this.onCountItem}
                        itemIs={itemIs}
                        onRemoveItem={this.onRemoveItem}
                        addedItems={addedItems}
                    />
                </div>

                {/* Bottom Bar */}
                <div className="bottom-bar">
                    {totalSelected > 0 ? (
                        <>
                            <div className="bar-left">
                                <p>Total Dish Selected {totalSelected}</p>
                                <button
                                    className="up-arrow-btn"
                                    onClick={() => this.setState({ itemIs: !itemIs })}
                                >
                                    {itemIs ? "▼" : "▲"}
                                </button>
                            </div>
                            <button className="continue-btn">Continue</button>
                        </>
                    ) : (
                        <p>No items selected</p>
                    )}
                </div>

                {/* Slide-up Panel */}
                {itemIs && totalSelected > 0 && (
                    <div className="slide-panel">
                        <h3 className="panel-title">Selected Dishes</h3>
                        <ul>
                            {selectedDishDetails.map((dish) => (
                                <li key={dish.id} className="panel-item">
                                    <span>{dish.name}</span>
                                    <button
                                        onClick={() => this.onRemoveItem(dish.id)}
                                        className="remove-btn"
                                    >
                                        Remove
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        );
    }
}

export default DishMenu;
