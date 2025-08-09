import { useState, useEffect } from 'react'

export default function ResearchHub(){
  const [data,setData] = useState(null)
  useEffect(()=>{
    fetch('/api/stocks/mock-stocks').then(r=>r.json()).then(setData)
  },[])

  return (
    <section className="rounded-lg p-6 bg-gradient-to-b from-gray-800 to-gray-900 text-white">
      <h2 className="text-2xl font-bold mb-2">Research Hub</h2>
      {!data && <div>Loading...</div>}
      {data && (
        <div>
          <div className="mb-2">{data.ticker} — ${data.price} <span className="text-green-400">{data.change}</span></div>
          <div className="text-sm">Analyst ratings:</div>
          <ul>
            {data.analysts.map((a,i)=>(<li key={i}>{a.firm} — {a.rating}</li>))}
          </ul>
        </div>
      )}
    </section>
  )
}
