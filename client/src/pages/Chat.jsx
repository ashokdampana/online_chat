import { useEffect, useState, useRef } from 'react'
import { useSocket } from '../contexts/SocketContext';
import { useAuthContext } from '../contexts/AuthContext';
import api from '../services/api';
import '../styles/chat.css'

const Chat = () => {
  const socket = useSocket();
  const { user } = useAuthContext();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typing, setTyping] = useState({});
  const [chats, setChats] = useState({});
  const [onlineUsers, setOnlineUsers] = useState([]);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get('/api/chat/users');
        setUsers(res.data.users);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    fetchUsers();
  }, []);

  // Socket events
  useEffect(() => {
    if (!socket) return;

    socket.on('online_users', (userIds) => {
      setOnlineUsers(userIds);
    });

    socket.on('receive_message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('typing', ({ chatId, senderId }) => {
      if (selectedUser && chatId === chats[selectedUser._id]) {
        setTyping({ ...typing, [senderId]: true });
      }
    });

    socket.on('stop_typing', ({ chatId, senderId }) => {
      setTyping((prev) => ({ ...prev, [senderId]: false }));
    });

    socket.on('user_online', (userId) => {
      setOnlineUsers((prev) => [...new Set([...prev, userId])]);
    });

    socket.on('user_offline', (userId) => {
      setOnlineUsers((prev) => prev.filter((id) => id !== userId));
    });

    return () => {
      socket.off('online_users');
      socket.off('receive_message');
      socket.off('typing');
      socket.off('stop_typing');
      socket.off('user_online');
      socket.off('user_offline');
    };
  }, [socket, selectedUser, chats, typing]);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load chat when user is selected
  useEffect(() => {
    if (!selectedUser) return;

    const loadChat = async () => {
      try {
        // Get or create chat
        const chatRes = await api.post('/api/chat/create', {
          receiverId: selectedUser._id,
        });
        const chatId = chatRes.data.chat._id;
        setChats({ ...chats, [selectedUser._id]: chatId });

        // Load messages
        const messagesRes = await api.get(`/api/chat/${chatId}/messages`);
        setMessages(messagesRes.data.messages);
      } catch (error) {
        console.error('Error loading chat:', error);
      }
    };

    loadChat();
  }, [selectedUser]);

  // Handle typing
  const handleTyping = () => {
    if (!isTyping && selectedUser && chats[selectedUser._id]) {
      setIsTyping(true);
      socket.emit('typing', {
        chatId: chats[selectedUser._id],
        senderId: user.id,
        receiverId: selectedUser._id,
      });
    }

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stop_typing', {
        chatId: chats[selectedUser._id],
        senderId: user.id,
        receiverId: selectedUser._id,
      });
      setIsTyping(false);
    }, 1000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedUser) return;

    const chatId = chats[selectedUser._id];
    if (!chatId) return;

    socket.emit('send_message', {
      chatId,
      senderId: user.id,
      content: messageText,
    });

    setMessageText('');
    setIsTyping(false);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
  };

  return (
    <div className="chat-container">
      <div className="users-sidebar">
        <h2>Users</h2>
        <div className="users-list">
          {users.map((u) => (
            <div
              key={u._id}
              className={`user-item ${selectedUser?._id === u._id ? 'active' : ''}`}
              onClick={() => setSelectedUser(u)}
            >
              <div className="user-info">
                <h4>{u.username}</h4>
                <p>{u.email}</p>
              </div>
              {onlineUsers.includes(u._id) && <div className="online-badge">●</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="chat-window">
        {selectedUser ? (
          <>
            <div className="chat-header">
              <div className="header-info">
                <h2>{selectedUser.username}</h2>
                <p className={onlineUsers.includes(selectedUser._id) ? 'online' : 'offline'}>
                  {onlineUsers.includes(selectedUser._id) ? '● Online' : '○ Offline'}
                </p>
              </div>
            </div>

            <div className="messages-area">
              {messages.length === 0 ? (
                <div className="no-messages">
                  <p>No messages yet. Start the conversation!</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg._id}
                    className={`message ${msg.sender._id === user.id ? 'sent' : 'received'}`}
                  >
                    <div className="message-content">
                      <p>{msg.content}</p>
                      <span className="timestamp">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                ))
              )}
              {typing[selectedUser._id] && (
                <div className="message received">
                  <div className="message-content">
                    <p className="typing-indicator">● ● ●</p>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form className="message-input-form" onSubmit={handleSendMessage}>
              <input
                type="text"
                placeholder="Type a message..."
                value={messageText}
                onChange={(e) => {
                  setMessageText(e.target.value);
                  handleTyping();
                }}
              />
              <button type="submit">Send</button>
            </form>
          </>
        ) : (
          <div className="no-chat-selected">
            <p>Select a user to start chatting</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Chat
