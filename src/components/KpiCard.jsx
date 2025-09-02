import React from 'react'

export default function KpiCard({ title, value, sub }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <div className="kpi-value">{value}</div>
      {sub ? <div className="kpi-sub">{sub}</div> : null}
    </div>
  )
}

