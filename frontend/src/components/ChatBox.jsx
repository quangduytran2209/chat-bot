import { useState } from "react";

export default function ChatBox() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    if (!question) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      setAnswer(data.answer);
    } catch (err) {
      setAnswer("Error: could not connect to backend");
    }
  };

  return (
    <div className="p-4 border rounded-xl shadow mt-4">
      <h2 className="font-bold text-lg mb-2">Chat with PDF</h2>
      <textarea
        className="w-full border rounded-lg p-2"
        rows="3"
        placeholder="Ask something..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button
        onClick={handleAsk}
        className="mt-2 px-4 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        Send
      </button>
      {answer && (
        <div className="mt-3 p-2 bg-gray-100 rounded-lg">
          <b>Answer:</b> {answer}
        </div>
      )}
    </div>
  );
}
