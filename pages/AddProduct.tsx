import React from 'react'
import ProductForm from '../components/ProductForm'
import { useProducts } from '../contexts/ProductContext'
import { useNavigate } from 'react-router-dom'

export default function AddProduct() {
  const { state, dispatch } = useProducts()
  const navigate = useNavigate()

  function handleSubmit(data: any) {
    const nextId = Math.max(...state.products.map(p => p.id), 0) + 1
    dispatch({ type: 'ADD', payload: { ...data, id: nextId } })
    navigate('/')
  }

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  )
}
