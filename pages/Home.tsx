import React, { useMemo, useState } from 'react'
import { useProducts } from '../contexts/ProductContext'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import FilterBar from '../components/FilterBar'
import Pagination from '../components/Pagination'

const PAGE_SIZE = 6

export default function Home() {
  const { state } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [minPrice, setMinPrice] = useState<number | ''>('')
  const [maxPrice, setMaxPrice] = useState<number | ''>('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let list = state.products.filter(p => p.ten.toLowerCase().includes(q))
    if (category) list = list.filter(p => p.danhMuc === category)
    if (minPrice !== '') list = list.filter(p => p.gia >= Number(minPrice))
    if (maxPrice !== '') list = list.filter(p => p.gia <= Number(maxPrice))
    return list
  }, [state.products, search, category, minPrice, maxPrice])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  // reset page when filters change
  React.useEffect(() => setPage(1), [search, category, minPrice, maxPrice])

  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
      <SearchBar value={search} onChange={setSearch} />
      <FilterBar
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        maxPrice={maxPrice}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />

      <p>Hiển thị {total} sản phẩm — Trang {page} / {totalPages}</p>

      <div className="grid">
        {pageItems.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Pagination current={page} totalPages={totalPages} onChange={setPage} />
    </div>
  )
}
