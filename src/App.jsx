import { Routes, Route } from "react-router-dom";
import CryptoListPage from "./pages/CryptoListPage";
import CryptoDetailPage from "./pages/CryptoDetailPage";
import { ThemeToggle } from "./components/theme-toggle";

function App() {
  return (
    
    <div className="p-4 bg-white dark:bg-black text-black dark:text-white">

      <div className="flex justify-end mb-4">
        <ThemeToggle />
      </div>
      
      <Routes>
        <Route path="/" element={<CryptoListPage />} />
        <Route path="/coin/:id" element={<CryptoDetailPage />} />
      </Routes>
    </div>
  );
}

export default App;