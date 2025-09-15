import { Component } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import DishMenu from "./components/DishMenuComponent/DishMenu";
import IngredienModel from "./components/IngredientModalComponent/IngredientModal";

class App extends Component {
  render() {
    return (
      <>
        <BrowserRouter>
          <Routes>
            <Route path="/"element={<DishMenu/>} />
            <Route path="/ingredients/:id" element={<IngredienModel/>}/>
          </Routes>
        </BrowserRouter>
      </>
    )
  }
}
export default App

