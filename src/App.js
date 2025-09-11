import { Route, Routes } from "react-router-dom";
import {
  Home,
  SearchResults,
  Payment,
} from "./pages";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      
      <Route path="/hotels" element={<SearchResults />} />
      <Route path="/wishlists" element={<Wishlist />} />
      <Route path="/payment/:id" element={<Payment />} />
    </Routes>
  );
}

export default App;