import React from 'react'
import { Product } from '../../src/types'
import { Link, useNavigate } from 'react-router-dom'
import { useProducts } from '../contexts/ProductContext'

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useProducts()
  const navigate = useNavigate()

  function handleDelete() {
    if (confirm(`Bạn có chắc muốn xóa "${product.ten}"?`)) {
      dispatch({ type: 'DELETE', payload: product.id })
    }
  }

  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p>{product.danhMuc} • {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <div className="card-actions">
        <Link to={`/products/${product.id}`}>Chi tiết</Link>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  )
}
