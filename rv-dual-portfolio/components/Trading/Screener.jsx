import { useEffect, useState } from 'react'
export default function Screener(){
  const [scr, setScr] = useState(null)
  useEffect(()=>{fetch('/api/screener/mock-screener').then(r=>r.json()).then(setScr)},[])
  if(!scr) return <div>Loading screener...</div>
  return (
    <section className="rounded-lg p-6 bg-white/5">
      <h3 className="font-bold mb-3">Screener</h3>
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <h4>Gainers</h4>
          <ul>{scr.gainers.map((g,i)=><li key={i}>{g.symbol} {g.chg}</li>)}</ul>
        </div>
        <div>
          <h4>Losers</h4>
          <ul>{scr.losers.map((g,i)=><li key={i}>{g.symbol} {g.chg}</li>)}</ul>
        </div>
        <div>
          <h4>Active</h4>
          <ul>{scr.active.map((g,i)=><li key={i}>{g.symbol} {g.vol}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
