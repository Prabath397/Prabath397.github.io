import { useEffect, useState } from 'react';
import { useChat } from '../../hooks/useChat';
import { ChatPanel } from './ChatPanel';

export function ChatWidget() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const {
    messages,
    isLoading,
    isOpen,
    sendMessage,
    toggleChat,
    closeChat,
    clearChat,
  } = useChat();

  useEffect(() => {
    const greetingTimer = window.setInterval(() => {
      setGreetingIndex((current) => (current + 1) % 2);
    }, 3000);

    return () => window.clearInterval(greetingTimer);
  }, []);

  return (
    <div className="chat-widget-container">
      {!isOpen && (
        <div className="chat-mascot" aria-hidden="true">
          <div className="chat-mascot-stage">
            <span className="chat-mascot-greeting">
              {greetingIndex === 0 ? 'Hi there!' : "Let's Chat!"}
            </span>
            <div className="chat-mascot-character">
              <span className="chat-mascot-arm chat-mascot-arm-left" />
              <span className="chat-mascot-arm chat-mascot-arm-right" />
              <span className="chat-mascot-leg chat-mascot-leg-left" />
              <span className="chat-mascot-leg chat-mascot-leg-right" />
              <div className="chat-mascot-dancer">
                <svg className="chat-mascot-star" viewBox="0 0 100 100" role="presentation">
                  <defs>
                    <linearGradient id="mascot-star-face" x1="0" y1="0" x2="0.8" y2="1">
                      <stop offset="0" stopColor="#f5fdff" />
                      <stop offset="0.24" stopColor="#8be8ff" />
                      <stop offset="0.62" stopColor="#34b8ff" />
                      <stop offset="1" stopColor="#3977ed" />
                    </linearGradient>
                    <linearGradient id="mascot-star-side" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#1469c7" />
                      <stop offset="1" stopColor="#092b72" />
                    </linearGradient>
                    <linearGradient id="mascot-star-shine" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
                      <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M50 7 62 36 93 39 69 59 76 90 50 73 24 90 31 59 7 39 38 36Z" fill="url(#mascot-star-side)" transform="translate(0 5)" />
                  <path d="M50 5 62 34 93 37 69 57 76 88 50 71 24 88 31 57 7 37 38 34Z" fill="url(#mascot-star-face)" stroke="#d7f8ff" strokeWidth="2.3" strokeLinejoin="round" />
                  <path d="M25 37Q39 16 60 21" fill="none" stroke="url(#mascot-star-shine)" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
                  <ellipse cx="39" cy="49" rx="3" ry="4.2" fill="#092b57" />
                  <ellipse cx="61" cy="49" rx="3" ry="4.2" fill="#092b57" />
                  <path d="M42 59Q50 67 58 59" fill="none" stroke="#092b57" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="32" cy="57" r="3.2" fill="#ffb7d8" opacity="0.85" />
                  <circle cx="68" cy="57" r="3.2" fill="#ffb7d8" opacity="0.85" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        type="button"
        className={`chat-fab ${isOpen ? 'is-active' : ''}`}
        onClick={toggleChat}
        aria-label={isOpen ? 'Close portfolio assistant' : 'Open Ask My Portfolio assistant'}
        aria-expanded={isOpen}
      >
        <span className="chat-fab-icon">
          {isOpen ? (
            <i className="fas fa-xmark"></i>
          ) : (
            <i className="fas fa-comment-dots"></i>
          )}
        </span>
        {!isOpen && (
          <span className="chat-fab-label">
            Ask My Portfolio <span className="chat-fab-sparkle">✦</span>
          </span>
        )}
      </button>

      {/* Floating Chat Panel */}
      <ChatPanel
        isOpen={isOpen}
        onClose={closeChat}
        messages={messages}
        isLoading={isLoading}
        onSendMessage={sendMessage}
        onClearChat={clearChat}
      />
    </div>
  );
}
