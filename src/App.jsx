import "./app.css";
import ProductPage from "./pages/productPage";
import HomePage from "./pages/homePage";
import HeaderNavbar from "./components/header/HeaderNavbar";
import { Route, Routes } from "react-router-dom";
import StyleGuide from "./pages/styleGuide";
import SimpleFooter from "./components/footer/SimpleFooter";
import CataloguePage from "./pages/cataloguePage";
import CartPage from "./pages/cartPage";

function App() {
  return (
    <div className="bg-surface">
      <HeaderNavbar />
      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/catalogue/:productId" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/styleguide" element={<StyleGuide />} />
        </Routes>
      </div>

      <SimpleFooter />
    </div>
  );
}

export default App;
