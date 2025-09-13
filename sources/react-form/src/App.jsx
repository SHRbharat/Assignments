import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddSchool from "./pages/addSchool.jsx";
import ShowSchools from "./pages/showSchools.jsx";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">School Directory</h1>
          <div className="space-x-4">
            <Link to="/" className="text-blue-600 hover:underline">
              Show Schools
            </Link>
            <Link to="/add" className="text-blue-600 hover:underline">
              Add School
            </Link>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<ShowSchools />} />
          <Route path="/add" element={<AddSchool />} />
        </Routes>
      </div>
    </Router>
  );
}
