export default function handler(req,res){
  // example mock response — replace with real provider (Polygon, IEX) server-side
  res.status(200).json({
    ticker: 'AAPL',
    price: 173.24,
    change: +2.4,
    analysts: [
      {firm: 'Goldman Sachs', rating: 'Buy'},
      {firm: 'JP Morgan', rating: 'Overweight'}
    ],
    filings: [
      {type: '10-Q', date: '2025-08-01', url: '/api/filings/mock-filings'}
    ]
  })
}
