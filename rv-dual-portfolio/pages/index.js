import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home(){
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl text-center p-8">
        <h1 className="text-4xl font-bold mb-4">RV — Trading Lab & Photography Studio</h1>
        <p className="mb-6">Welcome — toggle between serious alpha and aesthetic euphoria.</p>
        <div className="flex justify-center gap-4">
          <Link href="/trading"><a className="px-4 py-2 bg-indigo-600 text-white rounded">Enter Trading Lab</a></Link>
          <Link href="/photo"><a className="px-4 py-2 border rounded">Visit Studio</a></Link>
        </div>
      </div>
    </motion.div>
  )
}
