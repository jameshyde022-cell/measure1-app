'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import MeasureTool from '../components/MeasureTool';

const gold='#e8b84b', ink='#f0ebe0', dim='#d6d0c4';
export default function Home(){
  const [user,setUser]=useState(null); const [msg,setMsg]=useState(null);
  useEffect(()=>{
    const q=new URLSearchParams(window.location.search);
    if(q.get('checkout')==='success') setMsg('Payment received — your Pro plan is now active.');
    if(q.get('checkout')==='cancel') setMsg('Checkout canceled — you are still on the Free plan.');
    supabase.auth.getUser().then(({data})=>setUser(data.user??null)).catch(()=>{});
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setUser(s?.user??null));
    return ()=>subscription.unsubscribe();
  },[]);
  return (<main style={{background:'#0d0d0d',color:ink,fontFamily:'monospace'}}>
    <nav style={{display:'flex',justifyContent:'space-between',padding:'14px 24px',borderBottom:'1px solid #1a1a1a',fontSize:12,letterSpacing:'.12em'}}>
      <span>MEASURE <span style={{color:gold}}>PRO</span></span>
      <span style={{display:'flex',gap:18}}>
        <a href="#tool" style={{color:ink}}>TRY IT</a><a href="#pricing" style={{color:ink}}>PRICING</a>
        {user ? <button onClick={()=>supabase.auth.signOut()} style={{background:'none',border:'none',color:gold,cursor:'pointer',fontFamily:'monospace'}}>LOG OUT ({user.email})</button>
              : <a href="/login" style={{color:gold}}>LOG IN</a>}
      </span>
    </nav>
    {msg && <div style={{padding:'10px 20px',background:'#123018',color:'#a5d6a7',fontSize:12}}>{msg}</div>}
    <section style={{maxWidth:820,margin:'0 auto',padding:'56px 24px 8px',textAlign:'center'}}>
      <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:44,lineHeight:1.1,margin:'0 0 14px'}}>Ghost mannequin photos.<br/>Measurement sheets.</h1>
      <p style={{color:dim,fontSize:14,lineHeight:1.8}}>For eBay, Poshmark, Depop, Mercari, Etsy and Shopify clothing sellers. Upload one garment photo, get a clean ghost-mannequin or model image, add measurement lines, and export a listing-ready spec sheet — in minutes, no studio.</p>
      <p style={{fontSize:12,color:dim}}>1. Upload &nbsp;→&nbsp; 2. AI clean-up / ghost mannequin &nbsp;→&nbsp; 3. Click two points per measurement &nbsp;→&nbsp; 4. Export</p>
      <a href="#tool" style={{display:'inline-block',marginTop:14,padding:'12px 22px',background:gold,color:'#0d0d0d',fontSize:11,letterSpacing:'.14em',textDecoration:'none'}}>START FREE — NO CARD</a>
    </section>
    <div id="tool"><MeasureTool user={user}/></div>
    <section id="pricing" style={{maxWidth:820,margin:'0 auto',padding:'48px 24px',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16}}>
      <div style={{border:'1px solid #222',padding:24}}>
        <h2 style={{fontFamily:"'Playfair Display',serif"}}>Free</h2><p style={{fontSize:28}}>$0</p>
        <ul style={{color:dim,fontSize:13,lineHeight:2}}><li>Measurement annotation</li><li>1 export / day</li><li>1 background removal / day</li></ul>
        <a href="/login" style={{color:gold}}>Create free account</a>
      </div>
      <div style={{border:`1px solid ${gold}`,padding:24}}>
        <h2 style={{fontFamily:"'Playfair Display',serif"}}>Pro</h2><p style={{fontSize:28}}>$12.95<span style={{fontSize:13,color:dim}}>/month</span></p>
        <ul style={{color:dim,fontSize:13,lineHeight:2}}><li>7-day free trial</li><li>Unlimited exports</li><li>AI ghost mannequin, model &amp; flat-lay images</li><li>Cancel anytime</li></ul>
        <a href="/login" style={{color:gold}}>Start 7-day free trial</a>
      </div>
    </section>
    <footer style={{padding:'20px 24px',borderTop:'1px solid #1a1a1a',fontSize:11,color:dim,display:'flex',justifyContent:'space-between'}}>
      <span>Measure Pro — built for clothing resellers.</span><a href="/privacy" style={{color:dim}}>Privacy</a>
    </footer>
  </main>);
}
