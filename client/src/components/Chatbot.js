import React, { useState } from 'react';
import axios from 'axios';

const Chatbot = () => {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState([]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = { user: 'You', text: message };
    // Add user message to chat immediately
    setConversations((prev) => [...prev, userMsg]);
    setMessage('');

    try {
      // Send message to the backend
      const res = await axios.post('http://localhost:5000/api/chat', { message });
      
      // Add bot's reply to chat
      const botMsg = { user: 'Bot', text: res.data.reply };
      setConversations((prev) => [...prev, botMsg]);
    } catch (err) {
      // Show error message in chat if API fails
      const errorMsg = { user: 'Bot', text: 'Sorry, chatbot is unavailable. Try again!' };
      setConversations((prev) => [...prev, errorMsg]);
      console.error('Chatbot request failed:', err);
    }
  };

  return (
    <div className="chatbot-container">
      <h2>WasteWise Chatbot</h2>
      <p>Ask about waste disposal: e.g., "How to dispose of batteries?"</p>
      
      <div className="chat-messages">
        {conversations.map((conv, index) => (
          <div key={index} className={`message ${conv.user === 'You' ? 'user-message' : 'bot-message'}`}>
            <strong>{conv.user}:</strong> {conv.text}
          </div>
        ))}
      </div>
      
      <form onSubmit={sendMessage} className="chat-form">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your question..."
          className="chat-input"
        />
        <button type="submit" className="chat-send-button">Send</button>
      </form>
    </div>
  );
};

export default Chatbot;