import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import Books from "./Books";
import Issues from "./Issues";
import History from "./History";
import Fines from "./Fines";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/books" element={<Books />} />
        <Route path="/issues" element={<Issues />} />
        <Route path="/history" element={<History />} />
        <Route path="/fines" element={<Fines />} />
      </Routes>
    </Router>
  );
}

export default App;
