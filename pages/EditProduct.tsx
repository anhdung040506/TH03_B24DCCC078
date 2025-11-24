import React from 'react'
import ProductForm from '../components/ProductForm'
import { useProducts } from '../contexts/ProductContext'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditProduct() {
  const { id } = useParams()
  const { state, dispatch } = useProducts()
  const navigate = useNavigate()
  const product = state.products.find(p => String(p.id) === id)
  if (!product) return <p>Sản phẩm không tồn tại</p>

  function handleSubmit(data: any) {
    dispatch({ type: 'UPDATE', payload: { ...data, id: product!.id } })
    navigate('/')
  }

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initialData={product} onSubmit={handleSubmit} />
    </div>
  )
}
