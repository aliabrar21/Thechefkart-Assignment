import "./DishCard.css"
import { GiApothecary } from "react-icons/gi";
const DishCard = (props) => {
  const { dishlist, itemDetails, onCountItem, onRemoveItem, addedItems } = props
  const { name, description, id, image, type } = dishlist

  const details = () => {
    itemDetails(id)
  }
  const isAdded = !!addedItems[id];

  return (
    <>
      <li onClick={details}>
        <div className="dishcard-name-type-des">
          <div className="dishcard-name-type">
            <p className="dishcard-name">{name}</p>
            <p className={type === "VEG" ? "red" : "green"}></p>
          </div>
          <p className="dishcard-des">{description}</p>
          <div className="DishCard-Ingredient-text-logo">
            <GiApothecary className="ingr-icon" />
            <p className="DishCard-Ingredient-text">Ingredient</p>
          </div>

        </div>
        <div className="dishcard-img-button">
          <img src={image} className="dishcard-img" alt={name} />
          {isAdded ? (
            <button
              className="dishcard-add-button"
              onClick={(e) => {
                e.stopPropagation();
                onRemoveItem(id);
              }}
            >
              Remove
            </button>
          ) : (
            <button
              className="dishcard-add-button"
              onClick={(e) => {
                e.stopPropagation();
                onCountItem(id);
              }}
            >
              Add
            </button>
          )}

        </div>

      </li>
      <hr className="dishcard-divider" />
    </>
  );

}

export default DishCard
