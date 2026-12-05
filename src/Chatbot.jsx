
import React, { useState, useEffect, useRef } from "react";
import { getBotResponse, suggestedQuestions } from "./chatbotLogic";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 👋 I'm Rani's portfolio assistant. Ask me about her projects, technologies and experience!"
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (question = input) => {
    const value = question.trim();

    if (!value || typing) return;

    setMessages(prev => [
      ...prev,
      { sender: "user", text: value }
    ]);

    setInput("");
    setTyping(true);

    setTimeout(() => {
      const answer = getBotResponse(value);

      setMessages(prev => [
        ...prev,
        { sender: "bot", text: answer }
      ]);

      setTyping(false);
    }, 500);
  };

  const resetChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "Hi again! What would you like to know about Rani?"
      }
    ]);
  };

  return (
    <>
      <style>{`
        .chatbot-widget * {
          box-sizing: border-box;
        }

        
.chatbot-toggle {
  position: fixed;
  bottom: 25px;
  right: 25px;
  z-index: 9999;
  height: 54px;
  padding: 0 22px;
  border: none;
  border-radius: 30px;
  background: linear-gradient(135deg, #8061ef, #a17cff);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 5px 25px rgba(128,97,239,.4);
  transition: .25s;
  display: flex;
  align-items: center;
  gap: 10px;
}

.chatbot-toggle:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(128,97,239,.55);
}




        .chatbot-window {
          position: fixed;
          bottom: 100px;
          right: 25px;
          z-index: 9999;
          width: 370px;
          max-width: calc(100vw - 30px);
          height: 510px;
          max-height: calc(100vh - 125px);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #111426;
          color: white;
          border: 1px solid rgba(160,130,255,.25);
          border-radius: 17px;
          box-shadow: 0 15px 55px rgba(0,0,0,.4);
          font-family: inherit;
        }

        .chatbot-header {
          padding: 17px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(110deg,#282044,#171b32);
          border-bottom: 1px solid #34304c;
        }

        .chatbot-header strong {
          font-size: 14px;
        }

        .chatbot-header small {
          display: block;
          margin-top: 5px;
          color: #a9a5c4;
          font-size: 10px;
        }

        .chatbot-header button {
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 19px;
        }

        .chatbot-messages {
          flex: 1;
          padding: 15px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .chat-message {
          padding: 11px 13px;
          border-radius: 12px;
          max-width: 88%;
          font-size: 11px;
          line-height: 1.7;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .chat-message.bot {
          align-self: flex-start;
          background: #20253b;
          color: #e1e1ed;
          border-bottom-left-radius: 3px;
        }

        .chat-message.user {
          align-self: flex-end;
          background: linear-gradient(120deg,#6849ca,#8968ed);
          color: white;
          border-bottom-right-radius: 3px;
        }

        .chatbot-suggestions {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
        }

        .chatbot-suggestions button {
          background: #211d39;
          border: 1px solid #6650a5;
          color: #c9baff;
          border-radius: 20px;
          padding: 7px 10px;
          font-size: 10px;
          cursor: pointer;
        }

        .chatbot-suggestions button:hover {
          background: #39305c;
        }

        .chatbot-typing {
          color: #aaa;
          font-size: 10px;
        }

        .chatbot-footer {
          padding: 12px;
          border-top: 1px solid #34304c;
        }

        .chatbot-input-area {
          display: flex;
          gap: 8px;
          background: #1b2034;
          border: 1px solid #393653;
          border-radius: 10px;
          padding: 7px;
        }

        .chatbot-input-area input {
          flex: 1;
          min-width: 0;
          background: transparent;
          border: none;
          outline: none;
          color: white;
          padding: 7px;
          font-size: 11px;
        }

        .chatbot-input-area button {
          background: #8061ef;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 8px 13px;
          cursor: pointer;
        }

        .chatbot-reset {
          margin-top: 8px;
          background: transparent;
          border: none;
          color: #a9a5c4;
          font-size: 10px;
          cursor: pointer;
        }

        @media(max-width: 480px) {
          .chatbot-window {
            right: 10px;
            bottom: 85px;
            width: calc(100vw - 20px);
          }

          .chatbot-toggle {
          right: 12px;
         bottom: 17px;
         height: 48px;
         padding: 0 17px;
         font-size: 12px;
}
        }
      `}</style>

      <div className="chatbot-widget">

        {open && (
          <div className="chatbot-window">

            <div className="chatbot-header">
              <div>
                <strong>✨ Rani's AI Assistant</strong>
                <small>● Online · Portfolio Guide</small>
              </div>

              <button onClick={() => setOpen(false)}>
                ×
              </button>
            </div>

            <div className="chatbot-messages">

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`chat-message ${message.sender}`}
                >
                  {message.text}
                </div>
              ))}

              {messages.length === 1 && (
                <div className="chatbot-suggestions">
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => sendMessage(question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {typing && (
                <div className="chatbot-typing">
                  Assistant is typing...
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            <div className="chatbot-footer">

              <form
                className="chatbot-input-area"
                onSubmit={event => {
                  event.preventDefault();
                  sendMessage();
                }}
              >
                <input
                  value={input}
                  onChange={event => setInput(event.target.value)}
                  placeholder="Ask about Rani's projects..."
                />

                <button type="submit" disabled={typing || !input.trim()}>
                  ➤
                </button>
              </form>

              <button
                className="chatbot-reset"
                onClick={resetChat}
              >
                ↻ Start a new conversation
              </button>

            </div>
          </div>
        )}

        <button
          className="chatbot-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close Portfolio Assistant" : "Open Portfolio Assistant"}
        >
          {open ? "×" : "✦ Ask My Portfolio"}
        </button>

      </div>
    </>
  );
}
