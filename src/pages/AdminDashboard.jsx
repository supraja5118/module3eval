import { useEffect, useState } from "react";
import { getRestaurants, seedData } from "../utils/localStorage";

function AdminDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    try {
      seedData();
      const res = getRestaurants();
      setData(res || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>

      {data.length === 0 && <p>No restaurants found</p>}

      {data.map((r) => (
        <div key={r.id}>
          <img src={r.image} alt={r.name} width="200" />
          <h3>{r.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
