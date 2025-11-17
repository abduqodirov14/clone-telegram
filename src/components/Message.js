import React from 'react';

function Message({ message }) {
  return (
    <div className={`message ${message.isMine ? 'mine' : 'other'}`}>
      <div className="message-bubble">
        {message.media && (
          <div style={{ marginBottom: '8px' }}>
            {message.media.includes('image') ? (
              <img src={message.media} alt="Media" style={{ maxWidth: '200px', borderRadius: '10px' }} />
            ) : (
              <video src={message.media} controls style={{ maxWidth: '200px', borderRadius: '10px' }} />
            )}
          </div>
        )}
        <div className="message-text">{message.text}</div>
        <div className="message-time">{message.time}</div>
      </div>
    </div>
  );
}

export default Message;