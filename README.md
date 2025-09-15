# TheChefkart Frontend Assignment

This project is a frontend assignment built using **React.js**.  
It replicates a dish selection flow with filters, search functionality, and an interactive bottom bar for selected dishes.

---

## 🚀 Features

- **Dish Search**: Search dishes dynamically by name.  
- **Filters**:
  - Filter by Meal Type (Starter, Main Course, Dessert, Sides).  
  - Toggle filters for **Veg** and **Non-Veg** dishes.  
- **Dish Selection**:
  - Add or remove dishes easily.  
  - Count of selected dishes shown in real time.  
- **Bottom Bar**:
  - Displays total number of selected dishes.  
  - Includes a **Continue** button (non-functional placeholder).  
  - Expand/Collapse functionality with an up-arrow button.  
- **Selected Dishes Panel**:
  - Slide-up panel shows details of all selected dishes.  
  - If no dish is selected, a friendly message is displayed.  
- **Responsive UI**:
  - User-friendly design optimized for smooth interactions.  

---

## 🛠️ Tech Stack

- **React.js** (Class Components)  
- **JavaScript (ES6+)**  
- **CSS** for styling  
- **React Icons** for UI elements  

---

## 📂 Project Structure

TheChefkart_FrontendAssignment/
│── src/
│ ├── components/
│ │ ├── DishMenuComponent/ # Main DishMenu UI
│ │ ├── DishListComponent/ # Dish listing
│ │ └── DishType.component/ # Meal type tabs
│ │ ├── DishCardComponent
│ │ └── IngredientModalComponent
│ ├── data/
│ │ └── mockDishes.js # Mock dish data
│ ├── App.js
│ └── index.js
│ └── ...Other files
│── public/
│── package.json
│── README.md


---

## ▶️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/aliabrar21/Thechefkart-Assignment

2. Navigate into the project folder
cd TheChefkart_FrontendAssignment

3. Install dependencies
npm install

4. Start the development server
npm start
The app will run at http://localhost:3000/ (or the port specified in terminal).

Future Enhancements
Add a search bar to quickly find dishes by name.

Implement category-based filters (e.g., Breakfast, Lunch, Dinner).

Integrate a backend API for fetching real-time dishes and user selections.

Improve animations and transitions for smoother UI.

📌 Notes

This project uses mock data only (no backend integration).

Continue button does not navigate but can be extended for further flows.

Designed as a frontend-only assignment.

👨‍💻 Author

Abrar Ali
Frontend Developer | React.js Enthusiast

Conclusion
This assignment demonstrates the use of React components, state management, conditional rendering, and responsive UI design. The app provides a practical dish selection experience with intuitive interactions and a clean interface.
