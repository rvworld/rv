import Link from 'next/link'
export default function NavBar(){
  return (
    <nav className="w-full bg-white/5 backdrop-blur p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="font-bold">RV ·</div>
        <div className="flex gap-3">
          <Link href='/'><a>Home</a></Link>
          <Link href='/trading'><a>Trading</a></Link>
          <Link href='/photo'><a>Photography</a></Link>
        </div>
      </div>
    </nav>
  )
}
