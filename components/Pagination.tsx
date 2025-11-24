import React from 'react'

export default function Pagination({ current, totalPages, onChange }: { current: number; totalPages: number; onChange: (p: number) => void }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  return (
    <div className="pagination">
      <button disabled={current === 1} onClick={() => onChange(current - 1)}>Previous</button>
      {pages.map(p => (
        <button key={p} className={p === current ? 'active' : ''} onClick={() => onChange(p)}>{p}</button>
      ))}
      <button disabled={current === totalPages} onClick={() => onChange(current + 1)}>Next</button>
    </div>
  )
}
