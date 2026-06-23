import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { uploadDocument } from '../services/api';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState('');
  const ref = useRef();

  const pick = (f) => {
    if (!f) return;
    if (f.type !== 'application/pdf') { setError('Only PDF files are accepted.'); return; }
    setError(''); setFile(f); setStatus('idle'); setResult(null);
  };

  const submit = async () => {
    if (!file) return;
    setStatus('uploading'); setProgress(0);
    try {
      const res = await uploadDocument(file, e => { if (e.total) setProgress(Math.round(e.loaded/e.total*100)); });
      setResult(res.data); setStatus('success');
    } catch (e) {
      setError(e.response?.data?.error || 'Upload failed. Check your Gemini API key.');
      setStatus('error');
    }
  };

  const reset = () => { setFile(null); setStatus('idle'); setResult(null); setProgress(0); setError(''); };

  const card = { background:'rgba(255,255,255,0.03)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:'8px', padding:'2rem', width:'100%', maxWidth:'540px' };
  const btnGold = { background:'#c9a84c', color:'#0f0e17', border:'none', padding:'0.65rem 1.5rem', borderRadius:'5px', fontSize:'0.875rem', fontWeight:600, cursor:'pointer' };
  const btnGhost = { background:'transparent', border:'1px solid rgba(244,240,232,0.15)', color:'rgba(244,240,232,0.55)', padding:'0.65rem 1.25rem', borderRadius:'5px', fontSize:'0.875rem', cursor:'pointer' };

  return (
    <div style={{ flex:1, background:'#0f0e17', padding:'3rem 1.5rem', display:'flex', flexDirection:'column', alignItems:'center', gap:'2rem' }}>
      <div style={{ textAlign:'center' }}>
        <h1 style={{ fontSize:'1.9rem', fontWeight:300, color:'#f4f0e8', marginBottom:'0.4rem' }}>Upload Legal Document</h1>
        <p style={{ fontSize:'0.85rem', color:'rgba(244,240,232,0.4)' }}>Upload a PDF to index it for AI-powered Q&amp;A</p>
      </div>

      <div style={card}>
        {status !== 'success' ? (
          <>
            {/* Drop zone */}
            <div
              onClick={() => ref.current.click()}
              onDragOver={e=>{e.preventDefault();setDrag(true);}}
              onDragLeave={()=>setDrag(false)}
              onDrop={e=>{e.preventDefault();setDrag(false);pick(e.dataTransfer.files[0]);}}
              style={{ border:`2px dashed ${drag?'#c9a84c':'rgba(201,168,76,0.25)'}`, borderRadius:'6px', padding:'2.5rem', textAlign:'center', cursor:'pointer', marginBottom:'1.25rem', background: drag ? 'rgba(201,168,76,0.04)' : 'transparent', transition:'all 0.2s' }}
            >
              <input ref={ref} type="file" accept=".pdf" style={{display:'none'}} onChange={e=>pick(e.target.files[0])} />
              {file ? (
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'1rem' }}>
                  <span style={{fontSize:'2rem'}}>📄</span>
                  <div style={{textAlign:'left'}}>
                    <div style={{color:'#f4f0e8', fontSize:'0.9rem', fontWeight:500}}>{file.name}</div>
                    <div style={{color:'rgba(244,240,232,0.35)', fontSize:'0.75rem', marginTop:'0.2rem'}}>{(file.size/1024).toFixed(1)} KB</div>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{fontSize:'2rem', opacity:0.5, marginBottom:'0.6rem'}}>⬆</div>
                  <div style={{color:'rgba(244,240,232,0.55)', fontSize:'0.9rem'}}>Drop your PDF here or <span style={{color:'#c9a84c', textDecoration:'underline'}}>browse</span></div>
                  <div style={{color:'rgba(244,240,232,0.25)', fontSize:'0.75rem', marginTop:'0.3rem'}}>PDF files up to 50MB</div>
                </>
              )}
            </div>

            {error && <div style={{background:'rgba(180,50,70,0.15)', border:'1px solid rgba(180,50,70,0.3)', color:'#f8a5b5', padding:'0.7rem 1rem', borderRadius:'5px', fontSize:'0.85rem', marginBottom:'1rem'}}>{error}</div>}

            {status === 'uploading' && (
              <div style={{marginBottom:'1.25rem'}}>
                <div style={{height:'4px', background:'rgba(255,255,255,0.08)', borderRadius:'100px', overflow:'hidden', marginBottom:'0.5rem'}}>
                  <div style={{height:'100%', width:`${progress}%`, background:'#c9a84c', borderRadius:'100px', transition:'width 0.3s'}} />
                </div>
                <div style={{fontSize:'0.78rem', color:'rgba(244,240,232,0.4)', textAlign:'center'}}>
                  {progress < 100 ? `Uploading… ${progress}%` : 'Processing chunks & generating embeddings…'}
                </div>
              </div>
            )}

            <div style={{display:'flex', justifyContent:'flex-end', gap:'0.75rem'}}>
              {file && status !== 'uploading' && <button style={btnGhost} onClick={reset}>Remove</button>}
              <button style={{...btnGold, opacity: (!file || status==='uploading') ? 0.4 : 1, cursor: (!file || status==='uploading') ? 'not-allowed' : 'pointer'}}
                disabled={!file || status==='uploading'} onClick={submit}>
                {status === 'uploading' ? 'Processing…' : 'Upload & Index'}
              </button>
            </div>
          </>
        ) : (
          <div style={{textAlign:'center', padding:'1rem 0'}}>
            <div style={{width:'52px', height:'52px', borderRadius:'50%', background:'rgba(201,168,76,0.12)', border:'1px solid rgba(201,168,76,0.4)', color:'#c9a84c', fontSize:'1.3rem', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 1.25rem'}}>✓</div>
            <h2 style={{fontSize:'1.2rem', fontWeight:400, color:'#f4f0e8', marginBottom:'1.5rem'}}>{result.message}</h2>
            <div style={{display:'flex', justifyContent:'center', gap:'3rem', marginBottom:'1rem'}}>
              <div><div style={{fontSize:'1.8rem', fontWeight:600, color:'#c9a84c'}}>{result.chunksStored}</div><div style={{fontSize:'0.75rem', color:'rgba(244,240,232,0.4)'}}>Chunks indexed</div></div>
              <div><div style={{fontSize:'1.8rem', fontWeight:600, color:'#c9a84c'}}>{(result.totalCharacters/1000).toFixed(1)}k</div><div style={{fontSize:'0.75rem', color:'rgba(244,240,232,0.4)'}}>Characters</div></div>
            </div>
            <p style={{fontSize:'0.78rem', color:'rgba(244,240,232,0.3)', marginBottom:'1.5rem', wordBreak:'break-all'}}>{result.documentName}</p>
            <div style={{display:'flex', justifyContent:'center', gap:'0.75rem'}}>
              <button style={btnGhost} onClick={reset}>Upload Another</button>
              <Link to="/chat" style={{...btnGold, textDecoration:'none', display:'inline-block'}}>Ask Questions →</Link>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{width:'100%', maxWidth:'540px', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'6px', padding:'1.5rem'}}>
        <h3 style={{fontSize:'0.9rem', fontWeight:500, color:'rgba(244,240,232,0.5)', marginBottom:'0.75rem'}}>What happens after upload?</h3>
        <ol style={{paddingLeft:'1.25rem', display:'flex', flexDirection:'column', gap:'0.4rem'}}>
          {['Text extracted using Apache PDFBox','Split into 500-char chunks with 100-char overlap','Each chunk embedded using Gemini text-embedding-004','Embeddings stored in H2 for fast retrieval'].map(s => (
            <li key={s} style={{fontSize:'0.8rem', color:'rgba(244,240,232,0.35)', lineHeight:1.5}}>{s}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
