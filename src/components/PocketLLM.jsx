import React, { useState, useEffect, useRef } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function PocketLLM() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(null);
  const [generating, setGenerating] = useState(false);
  
  const worker = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!worker.current) {
      worker.current = new Worker(new URL('../worker.js', import.meta.url), { type: 'module' });
      
      worker.current.addEventListener('message', e => {
        const data = e.data;
        switch (data.status) {
          case 'initiate':
            setReady(false);
            setProgress(`Loading ${data.file}...`);
            break;
          case 'progress':
            setProgress(`Downloading: ${Math.round(data.progress)}%`);
            break;
          case 'done':
            setProgress(null);
            break;
          case 'ready':
            setReady(true);
            setProgress(null);
            break;
          case 'update':
            setMessages(prev => {
              const newMsgs = [...prev];
              const last = newMsgs[newMsgs.length - 1];
              if (last && last.role === 'assistant') {
                // The worker's decode output includes special tokens.
                // Qwen uses <|im_start|>assistant\n
                const generatedText = data.output;
                const assistantResponse = generatedText
                  .split(/<\|im_start\|>\s*assistant\n?|<\|assistant\|>\n?/).pop()
                  .replace(/<\|im_end\|>|<\|endoftext\|>/g, '')
                  .trim();
                last.content = assistantResponse;
              }
              return newMsgs;
            });
            break;
          case 'complete':
            setGenerating(false);
            setMessages(prev => {
              const newMsgs = [...prev];
              const last = newMsgs[newMsgs.length - 1];
              if (last && last.role === 'assistant') {
                // `return_full_text: false` guarantees this is only the generated text
                last.content = data.output.replace(/<\|im_end\|>|<\|endoftext\|>/g, '').trim();
              }
              return newMsgs;
            });
            break;
          case 'error':
            setGenerating(false);
            alert('Error generating text: ' + data.error);
            break;
        }
      });
    }

    return () => {
      if (worker.current) {
        worker.current.terminate();
        worker.current = null;
      }
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const onSend = () => {
    if (!input.trim() || generating || !ready) return;
    
    const userMsg = { role: 'user', content: input };
    const newMsgs = [...messages, userMsg];
    setMessages([...newMsgs, { role: 'assistant', content: '...' }]);
    setInput('');
    setGenerating(true);

    worker.current.postMessage({ messages: newMsgs });
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '600px', position: 'relative', zIndex: 1 }}>
      <div className="messages-list">
        {!ready && (
          <div style={{ textAlign: 'center', marginTop: '2rem', opacity: 0.7 }}>
            <Loader2 className="animate-spin" size={32} style={{ margin: '0 auto', marginBottom: '1rem' }} />
            <p>{progress || 'Initializing AI Engine...'}</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.role === 'user' ? 'glass-bubble-user' : 'glass-bubble-bot'}>
            {msg.content === '...' ? (
              <div className="typing-dots"><span></span><span></span><span></span></div>
            ) : (
              msg.content
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-row">
        <input 
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onSend()}
          placeholder={ready ? "Message UCLA demo..." : "Loading model..."}
          disabled={!ready || generating}
        />
        <button 
          className="btn-glass"
          onClick={onSend}
          disabled={!input.trim() || !ready || generating}
        >
          {generating ? <Loader2 className="animate-spin" /> : <Send size={20} />}
        </button>
      </div>
      </div>
    </div>
  );
}
