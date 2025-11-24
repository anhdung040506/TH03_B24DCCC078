import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProducts } from '../contexts/ProductContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { state } = useProducts()
  const navigate = useNavigate()
  const product = state.products.find(p => String(p.id) === id)
  if (!product) return <p>Sản phẩm không tồn tại</p>
  return (
    <div>
      <button onClick={() => navigate(-1)}>Quay lại</button>
      <h2>{product.ten}</h2>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VND</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
    </div>
  )
}
