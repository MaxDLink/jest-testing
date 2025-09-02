import React from 'react'

export default function Table({ columns, rows, keyField }) {
  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>{columns.map(c => <th key={c.key || c.header}>{c.header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r[keyField]}>
              {columns.map(c => <td key={c.key || c.header}>{c.render ? c.render(r) : r[c.accessor]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

