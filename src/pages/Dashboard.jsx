import React from 'react'
import { useEffect, useState } from 'react'
import { fetchKpis } from '../lib/api'
import KpiCard from '../components/KpiCard'
import { currency, pct } from '../lib/format'

export default function Dashboard(){
  const [data,setData]=useState(null)
  useEffect(()=>{ fetchKpis().then(setData) },[])
  if(!data) return <div className="card">Loading…</div>

  return (
    <div className="grid">
      <div className="grid kpi">
        <KpiCard title="Revenue (QTD)" value={currency(data.revenueThisQ)} sub="Updated hourly" />
        <KpiCard title="Pipeline Value" value={currency(data.pipelineValue)} sub="Next 90 days" />
        <KpiCard title="On-Time Delivery" value={pct(data.onTimeRate)} sub="Last 30 days" />
        <KpiCard title="Avg Cycle Time" value={`${data.avgCycleDays.toFixed(1)} days`} sub="Rolling mean" />
      </div>

      <div className="card">
        <h3>Executive Snapshot</h3>
        <p className="small">
          Centralized KPIs for **Phase 1**: reliable metrics, low-latency dashboard, and export hooks.
        </p>
        <ul>
          <li>Deterministic layout for quick reads</li>
          <li>Design tokens: black-on-white, low-chrome, enterprise-friendly</li>
          <li>Swappable API layer (mock → Python REST)</li>
        </ul>
      </div>
    </div>
  )
}

