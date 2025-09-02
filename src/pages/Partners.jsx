import React, { useEffect, useMemo, useState } from 'react'
import { fetchPartners } from '../lib/api'
import Toolbar from '../components/Toolbar'
import Table from '../components/Table'

export default function Partners(){
  const [need,setNeed]=useState('Cloud,IR')
  const [rows,setRows]=useState([])

  const columns = useMemo(()=>[
    { header:'Partner', accessor:'name' },
    { header:'Capabilities', render:(r)=> r.capabilities.join(', ') },
    { header:'Fit Score', render:(r)=> r.blended.toFixed(2) },
    { header:'Notes', accessor:'fitNotes' },
  ],[])

  useEffect(()=>{
    const parsed = need.split(',').map(s=>s.trim()).filter(Boolean)
    fetchPartners({ need: parsed }).then(setRows)
  },[need])

  return (
    <div className="grid">
      <div className="card">
        <h3>Partner Recommendations (rules-first)</h3>
        <p className="small">Phase-1 demonstrates a transparent, rules-first ranking—ML can layer on later.</p>
        <Toolbar>
          <input className="input" value={need} onChange={e=>setNeed(e.target.value)} />
          <button className="button" onClick={()=>window.alert('Explainability: rank = 70% historical score + 30% capability overlap.')}>
            Explain Rank
          </button>
        </Toolbar>
        <Table keyField="id" rows={rows} columns={columns} />
      </div>
    </div>
  )
}

