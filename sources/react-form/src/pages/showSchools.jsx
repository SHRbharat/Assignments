import { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    // axios.get("/api/getSchools").then((res) => {
    //   setSchools(res.data.data);
    // });
    axios.get("http://localhost:5000/api/getSchools").then((res) => {
      setSchools(res.data.data);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">School Directory</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {schools.map((school) => (
          <div key={school.id} className="bg-white shadow rounded-2xl p-4">
            <img src={school.image} alt={school.name} className="h-40 w-full object-cover rounded-xl mb-3" />
            <h2 className="text-xl font-bold">{school.name}</h2>
            <p>{school.address}</p>
            <p className="text-gray-500">{school.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
