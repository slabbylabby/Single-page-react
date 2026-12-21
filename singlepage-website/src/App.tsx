import React, { useState } from "react";
import GlobalStyle from "./GlobalStyles"
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./Pages/HomePage/Home";
import Services from "./Pages/Services/Services";
import Products from "./Pages/Products/Products";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop";

interface InventoryItem {
  name: string;
  sku: string;
  quantity: number;
  price: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
}

interface Category {
  [key: string]: InventoryItem[];
}

type InventoryData = Record<string, Category>;

function App() {
  const [inventoryData, setInventoryData] = useState<InventoryData | null>(null);

  const handleDataChange = (data: InventoryData, fileName: string) => {
    setInventoryData(data);
  };

  return (
    <Router>
      <GlobalStyle />
      <ScrollToTop />
      <Navbar onDataChange={handleDataChange} />
      <Switch>
        <Route path="/" exact render={() => <Home inventoryData={inventoryData} />} />
        <Route path="/services" component={Services} />
        <Route path="/products" component={Products} />
      </Switch>
      <Footer />
    </Router>
  );
}

export default App;
