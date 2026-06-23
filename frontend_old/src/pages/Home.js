import React from 'react';
import { Link } from 'react-router-dom';

const steps = ['Upload PDF','Extract Text','Chunk & Embed','Store in H2','Ask Question','Retrieve Chunks','Gemini Answers'];
const features = [
  { icon:'📄', title:'Upload Legal PDFs', desc:'Contracts, agreements, court filings — any PDF with selectable text.' },
  { icon:'🔍', title:'Semantic Search', desc:'Cosine similarity on Gemini embeddings finds the most relevant clauses.' },
  { icon:'⚖', title:'AI-Powered Answers', desc:'Gemini reads the retrieved context and gives precise, grounded answers.' },
];

export default function Home() {
  return (
    <div style={{ background:'#0f0e17', flex:1 }}>
      {/* Hero */}
      <div style={{ textAlign:'center', padding:'5rem 2rem 3rem', background:'radial-gradient(ellipse at 50% 0%,rgba(201,168,76,0.1) 0%,transparent 65%)' }}>
        <div style={{ display:'inline-block', fontSize:'0.68rem', fontWeight:600, letterSpacing:'0.18em', textTransform:'uppercase', color:'#c9a84c', border:'1px solid rgba(201,168,76,0.3)', borderRadius:'100px', padding:'0.3rem 1rem', marginBottom:'1.5rem' }}>
          RAG · Retrieval Augmented Generation
        </div>
        <h1 style={{ fontSize:'clamp(2rem,5vw,3.5rem)', fontWeight:300, color:'#f4f0e8', lineHeight:1.2, marginBottom:'1rem' }}>
          Your Legal Documents,<br /><em style={{ fontStyle:'italic', color:'#e2c77a' }}>Finally Searchable</em>
        </h1>
        <p style={{ color:'rgba(244,240,232,0.5)', fontSize:'1rem', maxWidth:'440px', margin:'0 auto 2.5rem', lineHeight:1.7 }}>
          Upload a legal PDF. Ask any question in plain English. LawSphere retrieves the relevant clauses and lets Gemini answer.
        </p>
        <div style={{ display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/upload" style={{ background:'#c9a84c', color:'#0f0e17', padding:'0.75rem 1.75rem', borderRadius:'5px', textDecoration:'none', fontWeight:600, fontSize:'0.9rem' }}>
            Upload a Document
          </Link>
          <Link to="/chat" style={{ border:'1px solid rgba(201,168,76,0.4)', color:'#c9a84c', padding:'0.75rem 1.75rem', borderRadius:'5px', textDecoration:'none', fontSize:'0.9rem' }}>
            Ask the AI →
          </Link>
        </div>
      </div>

      {/* Features */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', borderTop:'1px solid rgba(201,168,76,0.08)', borderBottom:'1px solid rgba(201,168,76,0.08)' }}>
        {features.map(f => (
          <div key={f.title} style={{ padding:'2.5rem 2rem', borderRight:'1px solid rgba(201,168,76,0.08)' }}>
            <div style={{ fontSize:'1.75rem', marginBottom:'0.75rem' }}>{f.icon}</div>
            <h3 style={{ fontSize:'1.05rem', color:'#f4f0e8', marginBottom:'0.5rem', fontWeight:500 }}>{f.title}</h3>
            <p style={{ fontSize:'0.85rem', color:'rgba(244,240,232,0.45)', lineHeight:1.6 }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Pipeline */}
      <div style={{ padding:'3.5rem 2rem', textAlign:'center' }}>
        <h2 style={{ fontSize:'1.5rem', fontWeight:300, color:'rgba(244,240,232,0.6)', marginBottom:'2rem' }}>How It Works</h2>
        <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'center', gap:'0.5rem' }}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div>
                <div style={{ fontSize:'0.6rem', color:'#c9a84c', fontWeight:600, letterSpacing:'0.1em', marginBottom:'0.3rem' }}>{String(i+1).padStart(2,'0')}</div>
                <div style={{ fontSize:'0.78rem', color:'rgba(244,240,232,0.65)', background:'rgba(201,168,76,0.07)', border:'1px solid rgba(201,168,76,0.18)', padding:'0.35rem 0.8rem', borderRadius:'100px', whiteSpace:'nowrap' }}>{s}</div>
              </div>
              {i < steps.length-1 && <span style={{ color:'rgba(201,168,76,0.3)', paddingTop:'1rem' }}>→</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
