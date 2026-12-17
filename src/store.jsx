import { createContext, useContext } from 'react'
export const Store = createContext()
export const useStore = () => useContext(Store)
export const rs = n => 'Rs. ' + n.toLocaleString('en-PK')
