import React, { useState } from "react";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! 👋 How can I help you?" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "user", text: input }];

    let reply = "Sorry, I don't understand.";
    const msg = input.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
      reply = "Hello! I'm your shoe expert. Are you looking for sports, formal, or outdoor shoes today? 👟";
    } 
    else if (msg.includes("run") || msg.includes("sport") || msg.includes("gym")) {
      reply = "For active use, I recommend the 'AeroStride Pro'. It has great arch support and breathable mesh! 🏃‍♂️";
    } 
    else if (msg.includes("casual") || msg.includes("daily") || msg.includes("walk")) {
      reply = "Our 'CloudWalk Sneakers' are perfect for daily wear. They're stylish and feel like walking on pillows! ☁️";
    } 
    else if (msg.includes("hike") || msg.includes("outdoor") || msg.includes("trail")) {
      reply = "You'll need the 'TerraGuard Boots'. They have waterproof lining and deep lugs for maximum grip! 🥾";
    } 
    else if (msg.includes("price") || msg.includes("cost") || msg.includes("deal")) {
      reply = "Our sneakers start at $45, and professional gear goes up to $120. Check our 'Sale' tab for 20% off! 🏷️";
    } 
    else if (msg.includes("help") || msg.includes("size")) {
      reply = "I can help with recommendations! Most our shoes run true to size, but we suggest sizing up 0.5 for running shoes.";
    }

    newMessages.push({ sender: "bot", text: reply });

    setMessages(newMessages);
    setInput("");
  };

  return (
    <>
      {/* INTERNAL CSS FOR CHATBOT */}
      <style>{`
        .chat-toggle {
          position: fixed;
          bottom: 25px;
          right: 25px;
          width: 60px;
          height: 60px;
          background: #0084ff; /* Messenger Blue */
          color: white;
          border: none;
          border-radius: 50%;
          font-size: 30px;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease;
        }

        .chat-toggle:hover {
          transform: scale(1.1);
        }

        .chatbot {
          position: fixed;
          bottom: 100px;
          right: 25px;
          width: 350px;
          height: 500px;
          background: white;
          border-radius: 15px;
          box-shadow: 0 5px 25px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          z-index: 1000;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .chat-header {
          background: #0084ff;
          color: white;
          padding: 15px;
          font-weight: bold;
          text-align: center;
          cursor: pointer;
          font-size: 1.1rem;
        }

        .chat-body {
          flex: 1;
          padding: 15px;
          overflow-y: auto;
          background: #f0f2f5;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .chat-body p {
          margin: 0;
          padding: 10px 14px;
          border-radius: 18px;
          max-width: 80%;
          font-size: 14px;
          line-height: 1.4;
        }

        /* Styling individual messages */
        .msg-bot {
          align-self: flex-start;
          background: white;
          color: black;
          border-bottom-left-radius: 4px;
        }

        .msg-user {
          align-self: flex-end;
          background: #0084ff;
          color: white;
          border-bottom-right-radius: 4px;
        }

        .chat-input {
          display: flex;
          padding: 15px;
          border-top: 1px solid #ddd;
          background: white;
        }

        .chat-input input {
          flex: 1;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 20px;
          outline: none;
          margin-right: 8px;
        }

        .chat-input button {
          background: none;
          border: none;
          color: #0084ff;
          font-weight: bold;
          cursor: pointer;
          font-size: 15px;
        }

        .chat-input button:hover {
          color: #0073e6;
        }
      `}</style>

      <button className="chat-toggle" onClick={() => setOpen(!open)}>
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div className="chatbot">
          <div className="chat-header" onClick={() => setOpen(false)}>
            Chat Support
          </div>

          <div className="chat-body">
            {messages.map((m, i) => (
              <p key={i} className={m.sender === "bot" ? "msg-bot" : "msg-user"}>
                {m.text}
              </p>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;