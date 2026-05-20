import { useEffect, useState } from "react";
import axios from "axios";
import "./Analytics.css";

export default function Analytics() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/quiz/results",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setResults(res.data);
    };

    fetch();
  }, []);

  return (
    <div className="analytics-page">
      <h2 className="analytics-title">Quiz Results</h2>

      <div className="results-container">
        {results.map((r) => (
          <div key={r._id} className="result-card">
            <h3>Score</h3>
            <p>{r.score} / {r.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}