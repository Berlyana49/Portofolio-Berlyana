import React, { useEffect, useRef, useState } from 'react';
import { PixelBotAvatar } from './PixelArt';
import { askPixelBot, QUICK_PROMPTS } from '../services/pixelBotService';
import { retroSound } from '../utils/retroSound';

const WELCOME_MSG = {
  id: 'welcome',
  sender: 'bot',
  text: 'Hai! Saya PixelBot, asisten AI portofolio Berlyana Avriliyanti.\nPilih pertanyaan cepat di bawah atau ketik pertanyaanmu tentang profil, skill, magang di PT Radar Teknologi, maupun proyek!',
  actionType: null,
  target: null,
  actionLabel: null,
  secondaryUrl: null,
  secondaryLabel: null,
};

function renderFormattedText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function PixelBotWidget({ onOpenProjectById }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const feedRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    retroSound.click();
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const startedAt = Date.now();
    const reply = await askPixelBot(text);
    const elapsed = Date.now() - startedAt;
    const minTypingDelay = Math.max(0, 480 - elapsed);

    window.setTimeout(() => {
      retroSound.open();
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: reply.text,
          actionType: reply.actionType || null,
          target: reply.target || null,
          actionLabel: reply.actionLabel || null,
          secondaryUrl: reply.secondaryUrl || null,
          secondaryLabel: reply.secondaryLabel || null,
        },
      ]);
      setIsTyping(false);
    }, minTypingDelay);
  };

  const handleToggle = () => {
    retroSound.click();
    setIsOpen((prev) => !prev);
  };

  const handleClose = () => {
    retroSound.click();
    setIsOpen(false);
    if (launcherRef.current) {
      window.requestAnimationFrame(() => launcherRef.current?.focus());
    }
  };

  const handleAction = (msg) => {
    retroSound.click();
    if (msg.actionType === 'project' && msg.target) {
      const projectsSection = document.querySelector('#projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (typeof onOpenProjectById === 'function') {
        onOpenProjectById(msg.target);
      }
      return;
    }

    if (msg.actionType === 'section' && msg.target) {
      const targetEl = document.querySelector(msg.target);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="pixelbot-launcher-wrap">
      {isOpen && (
        <section
          className="pixelbot-drawer"
          role="dialog"
          aria-label="Obrolan asisten AI PixelBot"
        >
          <div className="pixelbot-head">
            <div className="pixelbot-identity">
              <span className="rpg-brand__badge" style={{ width: '36px', height: '36px' }}>
                <PixelBotAvatar size={24} />
              </span>
              <div>
                <h2 className="pixelbot-title">PixelBot</h2>
                <p className="pixelbot-subtitle">● PORTFOLIO AI ASSISTANT</p>
              </div>
            </div>

            <button
              type="button"
              className="quest-modal__close"
              onClick={handleClose}
              aria-label="Tutup jendela obrolan PixelBot"
            >
              ✕
            </button>
          </div>

          <div ref={feedRef} className="pixelbot-messages" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${msg.sender === 'user' ? 'chat-bubble--user' : 'chat-bubble--bot'}`}
              >
                <div>{renderFormattedText(msg.text)}</div>
                {(msg.actionLabel || msg.secondaryUrl) && (
                  <div className="chat-actions-row">
                    {msg.actionLabel && msg.target && (
                      <button
                        type="button"
                        className="chat-jump-btn"
                        onClick={() => handleAction(msg)}
                      >
                        <span>{msg.actionLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </button>
                    )}
                    {msg.secondaryUrl && msg.secondaryLabel && (
                      <a
                        href={msg.secondaryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="chat-jump-btn chat-jump-btn--secondary"
                        onClick={() => retroSound.click()}
                      >
                        <span>{msg.secondaryLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="chat-bubble chat-bubble--bot" aria-label="PixelBot sedang mengetik">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                  <em style={{ fontStyle: 'normal', marginLeft: '4px' }}>typing...</em>
                </div>
              </div>
            )}
          </div>

          <div className="pixelbot-prompts" role="group" aria-label="Pertanyaan cepat untuk PixelBot">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                className="quick-prompt-chip"
                onClick={() => sendMessage(prompt.label)}
              >
                {prompt.label}
              </button>
            ))}
          </div>

          <form
            className="pixelbot-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(inputValue);
            }}
          >
            <label htmlFor="pixelbot-chat-input" className="sr-only">
              Tulis pesan untuk PixelBot
            </label>
            <input
              ref={inputRef}
              id="pixelbot-chat-input"
              type="text"
              className="pixelbot-input"
              placeholder="Tanya PixelBot..."
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
            />
            <button type="submit" className="pixelbot-send-btn" disabled={isTyping}>
              SEND
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className="pixelbot-launcher"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup asisten AI PixelBot' : 'Buka asisten AI PixelBot'}
        onClick={handleToggle}
      >
        <PixelBotAvatar size={26} />
        <span className="pixelbot-launcher-full">
          {isOpen ? 'Tutup PixelBot' : 'Tanya PixelBot'}
        </span>
        <span className="pixelbot-launcher-compact" aria-hidden="true">
          {isOpen ? 'Tutup' : 'AI'}
        </span>
      </button>
    </div>
  );
}
