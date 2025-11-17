import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Message from '../components/Message';
import '../App.css';

function Chat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const contacts = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Group Chat' },
    { id: 4, name: 'Alice Johnson' },
    { id: 5, name: 'Bob Wilson' },
  ];

  const contact = contacts.find(c => c.id === parseInt(id));

  useEffect(() => {
    // Load messages for this contact
    const sampleMessages = {
      1: [
        { id: 1, text: 'Hello!', sender: 'John Doe', time: '10:30', isMine: false },
        { id: 2, text: 'Hi there!', sender: 'Me', time: '10:31', isMine: true },
        { id: 3, text: 'How are you?', sender: 'John Doe', time: '10:32', isMine: false },
      ],
      2: [
        { id: 1, text: 'How are you?', sender: 'Jane Smith', time: '09:15', isMine: false },
        { id: 2, text: 'I\'m good, thanks!', sender: 'Me', time: '09:16', isMine: true },
      ],
      3: [
        { id: 1, text: 'Meeting at 5pm', sender: 'Alice', time: '08:45', isMine: false },
        { id: 2, text: 'Okay, see you there', sender: 'Me', time: '08:46', isMine: true },
      ],
    };
    setMessages(sampleMessages[id] || []);
  }, [id]);

  const handleSend = () => {
    if (input.trim()) {
      const newMessage = {
        id: Date.now(),
        text: input,
        sender: 'Me',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMine: true,
      };
      setMessages(prev => [...prev, newMessage]);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  if (!contact) {
    return <div>Contact not found</div>;
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        backgroundColor: '#0088cc',
        color: 'white',
        padding: '16px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <button
          onClick={() => navigate('/contacts')}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '18px',
            marginRight: '16px',
            cursor: 'pointer'
          }}
        >
          ←
        </button>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          color: '#0088cc',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '12px',
          fontWeight: 'bold'
        }}>
          {contact.name.charAt(0)}
        </div>
        <div>
          <div style={{ fontWeight: 'bold' }}>{contact.name}</div>
          <div style={{ fontSize: '14px' }}>online</div>
        </div>
      </div>
      <div style={{
        flex: 1,
        padding: '16px',
        overflowY: 'auto',
        backgroundColor: '#f0f0f0'
      }}>
        {messages.map(message => (
          <Message key={message.id} message={message} />
        ))}
      </div>
      <div style={{
        padding: '16px',
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e0e0e0',
        display: 'flex'
      }}>
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            flex: 1,
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '20px',
            outline: 'none',
            marginRight: '8px'
          }}
        />
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              // Simulate sending media
              const newMessage = {
                id: Date.now(),
                text: `📎 ${file.name}`,
                sender: 'Me',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isMine: true,
                media: URL.createObjectURL(file)
              };
              setMessages(prev => [...prev, newMessage]);
            }
          }}
          style={{ display: 'none' }}
          id="media-upload"
        />
        <label
          htmlFor="media-upload"
          style={{
            padding: '12px',
            backgroundColor: '#f0f0f0',
            border: 'none',
            borderRadius: '20px',
            cursor: 'pointer',
            marginRight: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          📎
        </label>
        <button
          onClick={handleSend}
          style={{
            padding: '12px 16px',
            backgroundColor: '#0088cc',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            cursor: 'pointer'
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;