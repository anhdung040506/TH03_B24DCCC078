import React, { useState } from 'react'
import { Category, Product } from '../types'

const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác']

export default function ProductForm({ initialData, onSubmit }: { initialData?: Product; onSubmit: (data: Omit<Product, 'id'> | Product) => void }) {
  const [ten, setTen] = useState(initialData?.ten ?? '')
  const [danhMuc, setDanhMuc] = useState<Category | ''>(initialData?.danhMuc ?? '')
  const [gia, setGia] = useState<number | ''>(initialData?.gia ?? '')
  const [soLuong, setSoLuong] = useState<number | ''>(initialData?.soLuong ?? '')
  const [moTa, setMoTa] = useState(initialData?.moTa ?? '')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const e: Record<string, string> = {}
    if (!ten || ten.trim().length < 3) e.ten = 'Tên sản phẩm bắt buộc, tối thiểu 3 ký tự.'
    if (gia === '' || Number(gia) <= 0 || isNaN(Number(gia))) e.gia = 'Giá phải là số dương.'
    if (soLuong === '' || !Number.isInteger(Number(soLuong)) || Number(soLuong) < 0) e.soLuong = 'Số lượng phải là số nguyên dương.'
    if (!danhMuc) e.danhMuc = 'Vui lòng chọn danh mục.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const data = { ten: ten.trim(), danhMuc: danhMuc as Category, gia: Number(gia), soLuong: Number(soLuong), moTa }
    onSubmit(data as any)
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>
        Tên sản phẩm
        <input value={ten} onChange={e => setTen(e.target.value)} />
        {errors.ten && <small className="error">{errors.ten}</small>}
      </label>

      <label>
        Danh mục
        <select value={danhMuc} onChange={e => setDanhMuc(e.target.value as Category)}>
          <option value="">Chọn danh mục</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.danhMuc && <small className="error">{errors.danhMuc}</small>}
      </label>

      <label>
        Giá
        <input type="number" value={gia as any} onChange={e => setGia(e.target.value ? Number(e.target.value) : '')} />
        {errors.gia && <small className="error">{errors.gia}</small>}
      </label>

      <label>
        Số lượng
        <input type="number" value={soLuong as any} onChange={e => setSoLuong(e.target.value ? Number(e.target.value) : '')} />
        {errors.soLuong && <small className="error">{errors.soLuong}</small>}
      </label>

      <label>
        Mô tả
        <textarea value={moTa} onChange={e => setMoTa(e.target.value)} />
      </label>

      <div className="form-actions">
        <button type="submit">Lưu</button>
      </div>
    </form>
  )
}
