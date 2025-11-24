import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Product, ProductState, ProductAction } from '../types'
import { initialProducts } from '../data/initialProducts'

const initialState: ProductState = { products: initialProducts }

const ProductContext = createContext<{
  state: ProductState
  dispatch: React.Dispatch<ProductAction>
} | null>(null)

function reducer(state: ProductState, action: ProductAction): ProductState {
  switch (action.type) {
    case 'ADD':
      return { products: [action.payload, ...state.products] }
    case 'UPDATE':
      return { products: state.products.map(p => p.id === action.payload.id ? action.payload : p) }
    case 'DELETE':
      return { products: state.products.filter(p => p.id !== action.payload) }
    default:
      return state
  }
}

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  )
}

export const useProducts = () => {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within ProductProvider')
  return ctx
}
