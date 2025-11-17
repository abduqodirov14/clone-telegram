import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Contacts() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const contacts = [
    { id: 1, name: 'John Doe', lastMessage: 'Hello!', time: '10:30', online: true },
    { id: 2, name: 'Jane Smith', lastMessage: 'How are you?', time: '09:15', online: false },
    { id: 3, name: 'Group Chat', lastMessage: 'Meeting at 5pm', time: '08:45', online: true },
    { id: 4, name: 'Alice Johnson', lastMessage: 'See you later', time: '07:20', online: true },
    { id: 5, name: 'Bob Wilson', lastMessage: 'Thanks!', time: '06:45', online: false },
  ];

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleContactClick = (contactId) => {
    navigate(`/chat/${contactId}`);
  };

  return (
    <div style={{ height: '100vh', backgroundColor: '#f0f0f0' }}>
      <div style={{
        backgroundColor: '#0088cc',
        color: 'white',
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2>Contacts</h2>
        <button
          onClick={() => navigate('/profile')}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '18px'
          }}
        >
          👤
        </button>
      </div>
      <div style={{ padding: '16px' }}>
        <input
          type="text"
          placeholder="Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '20px',
            fontSize: '16px',
            marginBottom: '16px'
          }}
        />
      </div>
      <div>
        {filteredContacts.map(contact => (
          <div
            key={contact.id}
            onClick={() => handleContactClick(contact.id)}
            style={{
              padding: '12px 16px',
              cursor: 'pointer',
              borderBottom: '1px solid #f0f0f0',
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'white'
            }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#0088cc',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '12px',
              fontWeight: 'bold',
              position: 'relative'
            }}>
              {contact.name.charAt(0)}
              {contact.online && (
                <div style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: '#4CAF50',
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  border: '2px solid white'
                }}></div>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{contact.name}</div>
              <div style={{ color: '#666', fontSize: '14px' }}>{contact.lastMessage}</div>
            </div>
            <div style={{ color: '#999', fontSize: '12px' }}>{contact.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contacts;