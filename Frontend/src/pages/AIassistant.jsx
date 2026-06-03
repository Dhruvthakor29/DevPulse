import React, { useState } from "react";
import axios from "axios";

const AIassistant = () => {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your AI assistant. How can I help you today?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    // Add user message immediately
    setChat((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/chat",
        {
          message: userMessage,
        }
      );

      if (res.data.success) {
        setChat((prev) => [
          ...prev,
          {
            role: "assistant",
            text: res.data.response,
          },
        ]);
      }
    } catch (error) {
      setChat((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong. Please try again.",
        },
      ]);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(108vh-120px)] flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-white">
          AI Assistant
        </h1>
        <p className="text-gray-400 text-sm">
          Ask anything and get instant responses.
        </p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-db rounded-2xl shadow-lg p-6 overflow-y-auto space-y-6">
        {chat.map((msg, index) =>
          msg.role === "assistant" ? (
            <div
              key={index}
              className="flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold shrink-0">
                AI
              </div>

              <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-2xl max-w-[70%]">
                {msg.text}
              </div>
            </div>
          ) : (
            <div
              key={index}
              className="flex justify-end"
            >
              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-semibold shrink-0">
                  U
                </div>

                <div className="bg-indigo-600 text-white px-4 py-3 rounded-2xl max-w-[70%]">
                  {msg.text}
                </div>
              </div>
            </div>
          )
        )}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
              AI
            </div>

            <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-2xl">
              Thinking...
            </div>
          </div>     
        )}
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-4 py-3 rounded-xl bg-white border text-black border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onKeyDown={(e) =>
            e.key === "Enter" && handleSendMessage()
          }
        />

        <button
          onClick={handleSendMessage}
          disabled={loading}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default AIassistant;