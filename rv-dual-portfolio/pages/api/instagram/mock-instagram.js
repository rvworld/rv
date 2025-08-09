export default function handler(req,res){
  res.status(200).json({
    instagram: [
      {id:'1', image:'/placeholder.jpg', caption:'Sunset vibes'},
      {id:'2', image:'/placeholder.jpg', caption:'Street portrait'}
    ]
  })
}
