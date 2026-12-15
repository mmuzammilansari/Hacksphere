import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Teams() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    api.get("/teams").then((res) => setTeams(res.data));
  }, []);

  return (
    <div>
      <h1>Teams</h1>

      {teams.map((item) => (
        <div key={item.team_id}>
          <h3>{item.team_name}</h3>
          <p>Hackathon ID: {item.hackathon_id}</p>
          <p>Challenge ID: {item.challenge_id}</p>
        </div>
      ))}
    </div>
  );
}