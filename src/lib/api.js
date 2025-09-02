// Simple mock “API” with tiny latency. Swap these for real fetch() later.
import { kpis, deliverables, partners } from '../mock/data'

const sleep = (ms) => new Promise(r => setTimeout(r, ms))

export async function fetchKpis(){
  await sleep(120)
  return kpis
}

export async function fetchDeliverables({ q='', status='' }={}){
  await sleep(160)
  let rows = deliverables
  if (q) rows = rows.filter(r =>
    [r.id, r.client, r.title, r.owner].join(' ').toLowerCase().includes(q.toLowerCase()))
  if (status) rows = rows.filter(r => r.status === status)
  return rows
}

export async function createDeliverable(payload){
  await sleep(150)
  const id = `D-${Math.floor(Math.random()*900+100)}`
  const row = { id, status:'Draft', ...payload }
  deliverables.unshift(row)
  return row
}

export async function fetchPartners({ need=['Cloud','IR'], limit=5 }={}){
  await sleep(140)
  const scored = partners
    .map(p => ({
      ...p,
      match: p.capabilities.filter(c => need.includes(c)).length,
      // naive score blend to demo “rules + score”
      blended: (p.score*0.7) + (p.capabilities.filter(c => need.includes(c)).length>0 ? 0.3 : 0)
    }))
    .sort((a,b) => b.blended - a.blended)
  return scored.slice(0, limit)
}

