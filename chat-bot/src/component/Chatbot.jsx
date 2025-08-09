import React, { useState, useEffect, useRef } from "react";
import upload2 from "../assets/upload2.png";

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const divRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // unnecessary default action prevent panna
      sendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: input }]);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Network response not ok");
      }

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } catch (error) {
      alert("Error: " + error.message);
    }

    setInput("");
  };

  return (
    <>
      <div className="h-[700px] w-[1200] ">
        <div className="mb-4 h-[690px] overflow-y-auto p-2 rounded-[40px] px-[300px]">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`my-2 ${
                m.role === "user" ? "text-right" : "text-left"
              }`}
            >
              <span
                className={`inline-block p-2 rounded-[40px] text-white ${
                  m.role === "user" ? "bg-[rgb(48,48,48)]" : ""
                }`}
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div
          className="flex justify-center w-[1000px] ml-[250px] rounded-[40px] "
          style={{ backgroundColor: "rgb(48, 48, 48)" }}
        >
          <input
            type="text"
            className=" w-[1000px] h-[50px] rounded-[40px] px-[19px] text-white text-[14px] focus:outline-none"
            style={{ backgroundColor: "rgb(48, 48, 48)" }}
            placeholder="Ask Anything"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="pr-[4px] cursor-pointer" onClick={sendMessage}>
            <img src={upload2} alt="" className="rounded-[50%]" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Chatbot;
