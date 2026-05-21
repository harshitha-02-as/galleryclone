import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Captured from "./Captured";
import Yourimages from "./Yourimages";


function App() {
  return (
    <BrowserRouter>
      <nav style={{ display:"flex",gap:"500px",padding:"20px"}}>
        <Link to="/">Captured  </Link>
        <Link to="/Yourimages">  Yourimages</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Captured />} />
        <Route path="/Yourimages" element={<Yourimages />} />
        
      </Routes>
    </BrowserRouter>
  );
}
export default App;
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);