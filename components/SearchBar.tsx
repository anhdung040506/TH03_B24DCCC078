import React from 'react'

export default function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="searchbar">
      <input placeholder="Tìm sản phẩm..." value={value} onChange={e => onChange(e.target.value)} />
    </div>
  )
}
