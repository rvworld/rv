export default function handler(req,res){
  res.status(200).json({
    filings: [
      {company:'AAPL', type:'10-Q', date:'2025-08-01', link:'/public/placeholder.pdf'}
    ]
  })
}
