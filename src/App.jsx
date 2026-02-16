import { useState } from "react";
import "./App.css";

// Mock API
const mockApi = () => {
  return new Promise((resolve, reject) => {
    const random = Math.random();

    if (random < 0.4) {
      setTimeout(() => resolve({ status: 200 }), 1000);
    } else if (random < 0.7) {
      setTimeout(() => reject({ status: 503 }), 1000);
    } else {
      setTimeout(() => resolve({ status: 200 }), 7000); // delayed success
    }
  });
};

function App() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("idle");
  const [records, setRecords] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prevent duplicate records
  const addRecord = (data) => {
    setRecords((prev) => {
      const exists = prev.find((r) => r.requestId === data.requestId);
      if (exists) return prev;
      return [...prev, data];
    });
  };

  // Retry logic
  const submitWithRetry = async (data, retries = 3) => {
    try {
      setStatus(retries === 3 ? "pending" : "retrying");

      await mockApi();

      addRecord(data);
      setStatus("success");
      setIsSubmitting(false);
    } catch {
      if (retries > 0) {
        setTimeout(() => {
          submitWithRetry(data, retries - 1);
        }, 2000);
      } else {
        setStatus("failed");
        setIsSubmitting(false);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const data = {
      requestId: Date.now(),
      email,
      amount,
    };

    setIsSubmitting(true);
    submitWithRetry(data);
  };

  return (
    <div className="container">
      <h2>Eventually Consistent Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button disabled={isSubmitting}>
          {isSubmitting ? "Processing..." : "Submit"}
        </button>
      </form>

      <p>
        {status === "pending" && "Pending submission..."}
        {status === "retrying" && "Temporary error. Retrying..."}
        {status === "success" && "Submitted successfully!"}
        {status === "failed" && "Submission failed after retries."}
      </p>

      <h3>Saved Records</h3>
      <ul>
        {records.map((r) => (
          <li key={r.requestId}>
            {r.email} - {r.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
