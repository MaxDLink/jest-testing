import React, { useEffect, useMemo, useState } from 'react'
import { fetchDeliverables, createDeliverable } from '../lib/api'
import Toolbar from '../components/Toolbar'
import Table from '../components/Table'
import Badge from '../components/Badge'

export default function Deliverables(){
  const [rows,setRows]=useState([])
  const [q,setQ]=useState('')
  const [status,setStatus]=useState('')
  const [form,setForm]=useState({ client:'', title:'', owner:'', due:'' })

  async function reload(){ setRows(await fetchDeliverables({ q, status })) }

  useEffect(()=>{ reload() },[]) // initial load
  useEffect(()=>{ reload() },[q,status]) // filters

  const columns = useMemo(()=>[
    { header:'ID', accessor:'id' },
    { header:'Client', accessor:'client' },
    { header:'Title', accessor:'title' },
    { header:'Owner', accessor:'owner' },
    { header:'Status', render:(r)=> <Badge tone={tone(r.status)}>{r.status}</Badge> },
    { header:'Due', accessor:'due' },
  ],[])

  function tone(s){
    if (s==='Approved') return 'ok'
    if (s==='In Review') return 'warn'
    return 'danger'
  }

  async function onCreate(e){
    e.preventDefault()
    if(!form.client || !form.title) return
    await createDeliverable(form)
    setForm({ client:'', title:'', owner:'', due:'' })
    await reload()
  }

  return (
    <div className="grid">
      <div className="card">
        <h3>Deliverable Manager (MVP)</h3>
        <p className="small">Create, filter, and track client deliverables. Phase-1 focuses on standardization and clarity.</p>
        <Toolbar>
          <input className="input" placeholder="Search…" value={q} onChange={e=>setQ(e.target.value)} />
          <select className="select" value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">All Statuses</option>
            <option>Draft</option>
            <option>In Review</option>
            <option>Approved</option>
          </select>
          <button className="button" onClick={()=>window.print()}>Export</button>
        </Toolbar>
        <Table keyField="id" columns={columns} rows={rows} />
      </div>

      <form className="card" onSubmit={onCreate}>
        <h3>New Deliverable</h3>
        <div className="toolbar">
          <input className="input" placeholder="Client" value={form.client} onChange={e=>setForm({...form,client:e.target.value})} />
          <input className="input" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
          <input className="input" placeholder="Owner" value={form.owner} onChange={e=>setForm({...form,owner:e.target.value})} />
          <input className="input" type="date" value={form.due} onChange={e=>setForm({...form,due:e.target.value})} />
          <button className="button primary" type="submit">Create</button>
        </div>
        <p className="small">This is a demo; data resets on refresh.</p>
      </form>
    </div>
  )
}

