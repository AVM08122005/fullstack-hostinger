import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [Message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);

  return (
    <>
      <h1>Welcome to chaicode frontend</h1>
      <h2>data: {Message}</h2>
    </>
  );
}

export default App;
