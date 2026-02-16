import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import IncomePage from "./pages/IncomePage";
import ExpensePage from "./pages/ExpensePage";
import Home from "./pages/Home/Home";


function App() {
  return (
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/income" element={<IncomePage />} />
        <Route path="/expenses" element={<ExpensePage />} />
      </Routes>
  );
}

export default App;
