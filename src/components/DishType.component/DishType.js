import "./DishType.css"
const DishType = (props) => {
  const { stater, maincourse, desert, sides, onChangeMeal } = props;

  return (
    <>
      <div className="select-btns-conatiner">
        <button className="stater-btn"  onClick={() => onChangeMeal("ALL")}>All</button>
        <button className="stater-btn" onClick={() => onChangeMeal("STARTER")}>Starter {stater}</button>
        <button className="main_couese-btn" onClick={() => onChangeMeal("MAIN COURSE")}>Main Course {maincourse}</button>
        <button className="desert-btn" onClick={() => onChangeMeal("DESSERT")}>Dessert {desert}</button>
        <button className="sides-btn" onClick={() => onChangeMeal("SIDES")}>Sides {sides}</button>
      </div>
    </>
  );
};

export default DishType;
