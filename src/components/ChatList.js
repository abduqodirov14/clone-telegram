import React from 'react';

function ChatList({ chats, selectedChat, onSelectChat }) {
  return (
    <div className="chat-list">
      <div className="chat-list-header">Chats</div>
      {chats.map(chat => (
        <div
          key={chat.id}
          className={`chat-item ${selectedChat === chat.id ? 'selected' : ''}`}
          onClick={() => onSelectChat(chat.id)}
        >
          <div className="chat-avatar">{chat.name.charAt(0)}</div>
          <div className="chat-info">
            <div className="chat-name">{chat.name}</div>
            <div className="chat-last-message">{chat.lastMessage}</div>
          </div>
          <div className="chat-time">{chat.time}</div>
        </div>
      ))}
    </div>
  );
}

export default ChatList;