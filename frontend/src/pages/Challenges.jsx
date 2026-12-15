import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Challenges() {
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    api.get("/challenges").then((res) => setChallenges(res.data));
  }, []);

  return (
    <div>
      <h1>Challenges</h1>

      {challenges.map((item) => (
        <div key={item.challenge_id}>
          <h3>{item.title}</h3>
          <p>Category: {item.category}</p>
          <p>Difficulty: {item.difficulty_level}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}