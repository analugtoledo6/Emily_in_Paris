import { useEffect, useLayoutEffect, useState } from 'react'
import PerfumeCampaign from './PerfumeCampaign.jsx'

const closingTime = 650

function isCampaignHash() {
  return window.location.hash === '#perfume'
}

function CampaignDoor({ children }) {
  const [campaignOpen, setCampaignOpen] = useState(isCampaignHash)
  const [doorMoves, setDoorMoves] = useState(0)

  useEffect(() => {
    let timer

    function handleHashChange() {
      clearTimeout(timer)
      if (isCampaignHash() === campaignOpen) return
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setDoorMoves((current) => current + 1)
      timer = setTimeout(() => setCampaignOpen(!campaignOpen), reducedMotion ? 0 : closingTime)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [campaignOpen])

  useLayoutEffect(() => {
    if (campaignOpen) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('perfume-title').focus({ preventScroll: true })
    } else {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
  }, [campaignOpen])

  return (
    <>
      <div hidden={campaignOpen}>{children}</div>
      {campaignOpen && <PerfumeCampaign />}
      {doorMoves > 0 && <div className="perfume-door" key={doorMoves} aria-hidden="true"><i><b /></i><i><b /></i></div>}
    </>
  )
}

export default CampaignDoor
