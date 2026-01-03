import { useEffect, useState } from "react";
import { getRestaurants } from "../utils/localStorage";

function CustomerDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    try {
      const res = getRestaurants();
      setData(res || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  return (
    <div>
      <h1>Customer Dashboard</h1>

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

export default CustomerDashboard;
