export default function handler(req,res){
  res.status(200).json({
    gainers: [ {symbol:'AAPL',chg:'+9%'}, {symbol:'TSLA',chg:'+8%'} ],
    losers: [ {symbol:'MMM',chg:'-6%'} ],
    active: [ {symbol:'SPY',vol:'120M'} ]
  })
}
