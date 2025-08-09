import ResearchHub from '../components/Trading/ResearchHub'
import Screener from '../components/Trading/Screener'

export default function Trading(){
  return (
    <div className="p-8 space-y-6">
      <ResearchHub />
      <Screener />
    </div>
  )
}
