import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function Submissions() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    api.get("/submissions").then((res) => setSubmissions(res.data));
  }, []);

  return (
    <div>
      <h1>Submissions</h1>

      {submissions.map((item) => (
        <div key={item.submission_id}>
          <h3>{item.project_title}</h3>
          <p>{item.project_description}</p>
          <p>GitHub: {item.github_link}</p>
          <p>Demo: {item.demo_link}</p>
        </div>
      ))}
    </div>
  );
}