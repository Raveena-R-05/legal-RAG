import React, { useState, useEffect, useRef } from 'react';
import { askQuestion, listDocuments } from '../services/api';

const SUGGESTIONS = [
  'What are the termination conditions?',
  'Summarize the payment obligations.',
  'What is the governing law?',
  'Are there any confidentiality clauses?',
  'What are the indemnification provisions?',
];

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [docs, setDocs] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState('');
  const bottomRef = useRef();

  useEffect(() => {
    listDocuments().then(r => setDocs(r.data)).catch(()=>{});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (q) => {
    const text = (q || input).trim();
    if (!text || loading) return;
    setMessages(m => [...m, { role:'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const res = await askQuestion(text, selectedDoc || undefined);
      setMessages(m => [...m, { role:'ai', ...res.data }]);
    } catch (e) {
      setMessages(m => [...m, { role:'ai', text: e.response?.data?.error || 'Something went wrong.', error: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display:'flex', height:'calc(100vh - 60px)', background:'#0f0e17', overflow:'hidden' }}>

      {/* Sidebar */}
      <aside style={{ width:'240px', flexShrink:0, borderRight:'1px solid rgba(201,168,76,0.12)', padding:'1.5rem 1rem', display:'flex', flexDirection:'column', gap:'1.5rem', overflowY:'auto' }}>
        <div>
          <div style={{ fontSize:'0.62rem', fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(244,240,232,0.3)', marginBottom:'0.6rem' }}>Filter by document</div>
          <select value={selectedDoc} onChange={e=>setSelectedDoc(e.target.value)}
            style={{ width:'100%', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(201,168,76,0.2)', color:'#f4f0e8', padding:'0.5rem 0.75rem', borderRadius:'5px', fontSize:'0.8rem', outline:'none' }}>
            <option value="">All documents</option>
            {docs.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          {docs.length === 0 && <p style={{fontSize:'0.75rem', color:'rgba(244,240,232,0.3)', marginTop:'0.5rem'}}>No docs yet. <a href="/upload" style={{color:'#c9a84c'}}>Upload one →</a></p>}
        </div>
        <div>
          <div style={{ fontSize:'0.62rem', fontWeight:600, letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(244,240,232,0.3)', marginBottom:'0.6rem' }}>Try asking</div>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem' }}>
            {SUGGESTIONS.map(s => (
              <button key={s} onClick={()=>send(s)}
                style={{ background:'rgba(201,168,76,0.05)', border:'1px solid rgba(201,168,76,0.15)', color:'rgba(244,240,232,0.55)', padding:'0.5rem 0.75rem', borderRadius:'5px', fontSize:'0.75rem', textAlign:'left', cursor:'pointer', lineHeight:1.4 }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <div style={{ flex:1, overflowY:'auto', padding:'1.5rem', display:'flex', flexDirection:'column', gap:'1rem' }}>

          {messages.length === 0 && !loading && (
            <div style={{ margin:'auto', textAlign:'center', maxWidth:'380px', padding:'2rem' }}>
              <div style={{ fontSize:'2.5rem', opacity:0.25, marginBottom:'1rem' }}>⚖</div>
              <h2 style={{ fontSize:'1.3rem', fontWeight:300, color:'rgba(244,240,232,0.55)', marginBottom:'0.6rem' }}>Ask your legal documents anything</h2>
              <p style={{ fontSize:'0.82rem', color:'rgba(244,240,232,0.3)', lineHeight:1.65 }}>Upload a PDF first, then ask questions in plain English.</p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} style={{ display:'flex', justifyContent: msg.role==='user' ? 'flex-end' : 'flex-start' }}>
              <div style={{
                maxWidth:'70%', padding:'0.85rem 1.1rem', borderRadius: msg.role==='user' ? '8px 8px 2px 8px' : '8px 8px 8px 2px',
                background: msg.role==='user' ? '#c9a84c' : msg.error ? 'rgba(180,50,70,0.15)' : 'rgba(255,255,255,0.05)',
                border: msg.role==='user' ? 'none' : msg.error ? '1px solid rgba(180,50,70,0.3)' : '1px solid rgba(255,255,255,0.08)',
                color: msg.role==='user' ? '#0f0e17' : msg.error ? '#f8a5b5' : 'rgba(244,240,232,0.88)',
                fontSize:'0.875rem', lineHeight:1.65, whiteSpace:'pre-wrap',
              }}>
                {msg.text || msg.answer}
                {msg.sources && msg.sources.length > 0 && (
                  <div style={{ marginTop:'0.65rem', paddingTop:'0.65rem', borderTop:'1px solid rgba(255,255,255,0.07)', display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
                    <span style={{ fontSize:'0.68rem', color:'rgba(244,240,232,0.35)', background:'rgba(255,255,255,0.04)', padding:'0.2rem 0.5rem', borderRadius:'100px' }}>{msg.chunksUsed} chunks</span>
                    {msg.sources.map(s => <span key={s} style={{ fontSize:'0.68rem', color:'rgba(244,240,232,0.35)', background:'rgba(255,255,255,0.04)', padding:'0.2rem 0.5rem', borderRadius:'100px' }}>📄 {s}</span>)}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ display:'flex' }}>
              <div style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'8px 8px 8px 2px', padding:'0.9rem 1.1rem', display:'flex', gap:'5px', alignItems:'center' }}>
                {[0,1,2].map(n => (
                  <span key={n} style={{ width:'6px', height:'6px', borderRadius:'50%', background:'rgba(201,168,76,0.5)', display:'inline-block', animation:`bounce 1.2s ${n*0.2}s infinite` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', padding:'0.75rem 1.25rem 0.5rem', display:'flex', gap:'0.5rem', alignItems:'flex-end', background:'rgba(255,255,255,0.01)' }}>
          <textarea
            value={input} onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>{ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();} }}
            placeholder="Ask a question about your legal documents…" rows={1} disabled={loading}
            style={{ flex:1, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:'8px', color:'#f4f0e8', fontSize:'0.875rem', fontFamily:'inherit', padding:'0.75rem 1rem', resize:'none', outline:'none', maxHeight:'140px', lineHeight:1.5 }}
          />
          <button onClick={()=>send()} disabled={!input.trim()||loading}
            style={{ width:'42px', height:'42px', borderRadius:'8px', background:'#c9a84c', color:'#0f0e17', border:'none', fontSize:'1.1rem', fontWeight:700, cursor: (!input.trim()||loading)?'not-allowed':'pointer', opacity:(!input.trim()||loading)?0.35:1, flexShrink:0 }}>
            ↑
          </button>
        </div>
        <div style={{ textAlign:'center', fontSize:'0.68rem', color:'rgba(244,240,232,0.2)', padding:'0.3rem 0 0.6rem' }}>
          Enter to send · Shift+Enter for newline
        </div>
      </main>

      <style>{`@keyframes bounce { 0%,80%,100%{transform:translateY(0);opacity:0.4} 40%{transform:translateY(-6px);opacity:1} }`}</style>
    </div>
  );
}
