
import { useEffect, useRef, useState } from "react";
import { Search, Send, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";

function LiveChat() {
  const { chats, sendMessage, clearUnread } = useApp();

  const [selectedChatId, setSelectedChatId] = useState(chats[0]?.id ?? null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const messagesEndRef = useRef(null);

  const selectedChat = chats.find(
    (chat) => chat.id === selectedChatId
  );

  const filteredChats = chats.filter((chat) =>
    chat.customer.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChat?.messages]);

  const selectChat = (chatId) => {
    setSelectedChatId(chatId);
    clearUnread(chatId);
  };

  const handleSend = (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || !selectedChatId) return;

    sendMessage(selectedChatId, trimmedMessage);
    setMessage("");
  };

  return (
    <div className="live-chat-page">
      <div className="mb-4">
        <h2 className="fw-bold mb-1">Live Chat</h2>
        <p className="text-muted mb-0">
          Manage customer conversations and provide instant support.
        </p>
      </div>

      <div className="card border-0 shadow-sm chat-container">
        <div className="row g-0 h-100">
          {/* Conversation List */}
          <div className="col-md-4 col-lg-3 chat-sidebar">
            <div className="p-3 border-bottom">
              <h5 className="fw-bold mb-3">Conversations</h5>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Search size={16} />
                </span>

                <input
                  className="form-control"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="chat-list">
              {filteredChats.map((chat) => {
                const lastMessage =
                  chat.messages[chat.messages.length - 1];

                return (
                  <button
                    key={chat.id}
                    className={`chat-contact ${
                      selectedChatId === chat.id ? "active" : ""
                    }`}
                    onClick={() => selectChat(chat.id)}
                  >
                    <div className="chat-contact-avatar">
                      {chat.customer.charAt(0)}
                      <span
                        className={`online-indicator ${
                          chat.online ? "online" : ""
                        }`}
                      />
                    </div>

                    <div className="chat-contact-info">
                      <div className="d-flex justify-content-between gap-2">
                        <strong>{chat.customer}</strong>

                        {chat.unread > 0 && (
                          <span className="badge bg-danger">
                            {chat.unread}
                          </span>
                        )}
                      </div>

                      <small className="text-muted">
                        {lastMessage?.text || "No messages yet"}
                      </small>
                    </div>
                  </button>
                );
              })}

              {filteredChats.length === 0 && (
                <p className="text-muted text-center p-3">
                  No conversations found.
                </p>
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className="col-md-8 col-lg-9 chat-main">
            {selectedChat ? (
              <>
                <div className="chat-header p-3 border-bottom">
                  <div className="d-flex align-items-center gap-3">
                    <div className="chat-contact-avatar">
                      {selectedChat.customer.charAt(0)}
                    </div>

                    <div>
                      <h6 className="fw-bold mb-1">
                        {selectedChat.customer}
                      </h6>

                      <small className="text-muted">
                        {selectedChat.online ? "Online" : "Offline"}
                      </small>
                    </div>
                  </div>
                </div>

                <div className="chat-messages">
                  {selectedChat.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`message-row ${
                        msg.sender === "agent" ? "sent" : "received"
                      }`}
                    >
                      <div className="message-bubble">
                        <p className="mb-1">{msg.text}</p>
                        <small>{msg.time}</small>
                      </div>
                    </div>
                  ))}

                  <div ref={messagesEndRef} />
                </div>

                <form className="chat-input-area" onSubmit={handleSend}>
                  <input
                    className="form-control"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />

                  <button
                    type="submit"
                    className="btn btn-danger"
                    disabled={!message.trim()}
                  >
                    <Send size={18} />
                  </button>
                </form>
              </>
            ) : (
              <div className="chat-empty">
                <MessageCircle size={50} />
                <h5 className="mt-3">Select a conversation</h5>
                <p className="text-muted">
                  Choose a customer to start chatting.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveChat;
