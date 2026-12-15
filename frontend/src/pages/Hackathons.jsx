import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Hackathons() {
  const [hackathons, setHackathons] = useState([]);

  useEffect(() => {
    api.get("/hackathons").then((res) => {
      setHackathons(res.data);
    });
  }, []);

  return (
    <div>
      <h1>Hackathons</h1>

      {hackathons.map((item) => (
        <div key={item.hackathon_id}>
          <h3>{item.title}</h3>
          <p>Theme: {item.theme}</p>
          <p>Status: {item.status}</p>
        </div>
      ))}
    </div>
  );
}