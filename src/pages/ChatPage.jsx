import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import { contacts } from '../data';

function ChatPage() {
  const { contactId } = useParams();
  const contact = contacts.find(c => c.id === parseInt(contactId));


  const [messages, setMessages] = useState([]); 
  const [newMessage, setNewMessage] = useState('');


  const handleSendMessage = (e) => {
    e.preventDefault(); 
    if (newMessage.trim() === '') return;
    
    const messageToAdd = {
      id: Date.now(), // ID único para el mensaje
      text: newMessage,
    };
    setMessages([...messages, messageToAdd]);
    setNewMessage('');
  };

  if (!contact) {
    return <div>Contacto no encontrado</div>;
  }

  return (
    <div className="chat-page-body">
      <Header contact={contact} />
      <div className='chat-simple'>
        <p className='chat-simple-text'>hola ¿como estas?</p>
      </div>
      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className="message user-message">
            {message.text}
          </div>
        ))}
      </div>
      <form className="content-barChat" onSubmit={handleSendMessage}>
        <input
          type="text"
          name="BarraChat"
          className="writing-bar"
          placeholder="Escribe un mensaje..."
          value={newMessage} 
          onChange={(e) => setNewMessage(e.target.value)} 
        />
        <button type="submit" className="botton-send">
          <i className="bi bi-send-fill"></i>
        </button>
      </form>
    </div>
  );
}

export default ChatPage;