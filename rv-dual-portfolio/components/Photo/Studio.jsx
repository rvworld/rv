export default function Studio(){
  return (
    <section className="rounded-lg p-6 bg-gradient-to-b from-white/5 to-white/10">
      <h2 className="text-2xl font-bold mb-2">Studio</h2>
      <p className="mb-4">Mock Instagram sync & upload area</p>
      <div className="grid md:grid-cols-4 gap-4">
        {new Array(8).fill(0).map((_,i)=> (
          <div key={i} className="h-40 bg-gray-700 rounded"></div>
        ))}
      </div>
    </section>
  )
}
