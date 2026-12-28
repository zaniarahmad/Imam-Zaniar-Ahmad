'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import styles from './subscriber-dashboard.module.css';
import WebsiteSignups from './website-signups';
const labels={imam_zaniar:'Imam Zaniar’s website',sheikh_alaa:'Sheikh Alaa’s website'};
export default function SubscriberDashboard(){
 const[rows,setRows]=useState(null),[status,setStatus]=useState('loading'),[message,setMessage]=useState(''),[source,setSource]=useState('all'),[search,setSearch]=useState(''),[setup,setSetup]=useState(false);
 const[view,setView]=useState('book');
 async function load(){setStatus('loading');try{const r=await fetch('/api/admin/book/subscribers',{cache:'no-store'});if(r.status===401){setRows(null);setStatus('login');return;}const d=await r.json();if(!r.ok)throw Error(d.error);setRows(d.rows);setStatus('ready');}catch{setStatus('login');setMessage('Dashboard connection is not ready. Complete the initial setup, or try signing in again.');}}
 useEffect(()=>{load();},[]);
 async function signIn(event){event.preventDefault();setMessage('');const f=new FormData(event.currentTarget);setStatus('saving');try{const r=await fetch(setup?'/api/admin/book/setup':'/api/book-auth/sign-in/email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:f.get('email'),password:f.get('password'),...(setup?{code:f.get('code')}:{rememberMe:false})})});if(!r.ok){setMessage(setup?'Setup failed. Check your code, approved email and password (12 characters minimum).':'Sign-in failed. Check your email and password.');setStatus('login');return;}if(setup){setSetup(false);setStatus('login');setMessage('Account created. Sign in with your new password.');return;}await load();}catch{setStatus('login');setMessage('Unable to connect. Please try again.');}}
 async function signOut(){const r=await fetch('/api/book-auth/sign-out',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});if(r.ok){setRows(null);setStatus('login');setSearch('');}}
 const visible=(rows||[]).filter(r=>(source==='all'||r.sources.includes(source))&&r.email.toLowerCase().includes(search.toLowerCase()));
 return <section className={styles.shell}>
   <p className="eyebrow">Private dashboard</p><h1>Subscriber dashboard</h1>
   {rows?<div className={styles.switcher} role="group" aria-label="Subscriber lists">
     <button type="button" className={'button ' + (view==='book'?'button--primary':'button--ghost')} aria-pressed={view==='book'} onClick={()=>setView('book')}>Book subscribers</button>
     <button type="button" className={'button ' + (view==='website'?'button--primary':'button--ghost')} aria-pressed={view==='website'} onClick={()=>setView('website')}>Website signups</button>
     <button type="button" className="button button--ghost" onClick={signOut}>Sign out</button>
   </div>:null}
   {rows && view==='website' && <WebsiteSignups/>}
   <div hidden={Boolean(rows) && view==='website'}>
   {rows?<>
    <h2>Book subscribers</h2><p>One shared list for <em>Happily Ever After</em>, with each signup’s website source.</p>
    <div className={styles.toolbar}><label>Website<select value={source} onChange={e=>setSource(e.target.value)}><option value="all">Both websites</option><option value="imam_zaniar">Imam Zaniar’s website</option><option value="sheikh_alaa">Sheikh Alaa’s website</option></select></label><label>Find an email<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search subscribers" /></label><a className="button button--primary" href="/api/admin/book/subscribers?format=csv">Export all to CSV</a></div>
    <p className={styles.count}>{visible.length} shown · {rows.length} total · {rows.filter(r=>r.status==='subscribed').length} subscribed</p>
    <div className={styles.table}><table><thead><tr><th>Email</th><th>Signed up through</th><th>First signup</th><th>Status</th></tr></thead><tbody>{visible.map(r=><tr key={r.id}><td>{r.email}</td><td>{r.sources.map(s=><span className={styles.source} key={s}>{labels[s]}</span>)}</td><td>{new Date(r.created_at).toLocaleDateString('en-CA',{timeZone:'America/Toronto'})}</td><td>{r.status}</td></tr>)}</tbody></table>{visible.length===0?<p className={styles.empty}>No subscribers match this view.</p>:null}</div><p className={styles.note}>An email appearing on both websites remains one subscriber with both sources. CSV exports contain personal information and private unsubscribe links; keep them secure. The dashboard loads up to 10,000 subscribers.</p>
   </>:status==='loading'?<p role="status">Loading securely…</p>:<form onSubmit={signIn} className={styles.login}><h2>{setup?'Set up administrator access':'Sign in'}</h2><label>Email address<input name="email" type="email" required autoComplete="username" /></label><label>Password<input name="password" type="password" required minLength={setup?12:1} maxLength={128} autoComplete={setup?'new-password':'current-password'} /></label>{setup?<label>One-time setup code<input name="code" type="password" required autoComplete="off" /></label>:null}<button type="submit" className="button button--primary" disabled={status==='saving'}>{status==='saving'?'Please wait…':setup?'Create my administrator account':'Sign in'}</button><button type="button" className={styles.setupLink} onClick={()=>{setSetup(!setup);setMessage('');}}>{setup?'Back to sign in':'Initial administrator setup'}</button><p role="status">{message}</p></form>}
 {rows && <details><summary>Campaign and referral details</summary><p>Latest signup details for each website. A blank referrer can mean a direct visit or a browser that did not share it.</p><ul>{visible.map(row => <li key={row.id}>{row.email}<ul>{row.sources.map(site => {const a=row.attribution?.[site] || {};return <li key={site}>{labels[site]}: {[a.utm_source && `Source: ${a.utm_source}`,a.utm_medium && `Medium: ${a.utm_medium}`,a.utm_campaign && `Campaign: ${a.utm_campaign}`,a.referrer && `Referrer: ${a.referrer}`].filter(Boolean).join(' · ') || 'No campaign or referrer recorded'}</li>;})}</ul></li>)}</ul></details>}
 {!rows && <p><Link href="/admin/book-subscribers/reset">Reset my password</Link></p>}
   </div>
 </section>;
}
