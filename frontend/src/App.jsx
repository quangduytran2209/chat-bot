import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    const res = await fetch("http://127.0.0.1:8000/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    setMessages([...messages, data]);
    setText("");
  };

  const loadMessages = async () => {
    const res = await fetch("http://127.0.0.1:8000/messages");
    const data = await res.json();
    setMessages(data);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Chat DB</h1>
      <div className="flex gap-2 mt-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2"
          placeholder="Type message..."
        />
        <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2">
          Send
        </button>
        <button onClick={loadMessages} className="bg-gray-500 text-white px-4 py-2">
          Load
        </button>
      </div>
      <ul className="mt-4">
        {messages.map((m) => (
          <li key={m.id}>{m.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
