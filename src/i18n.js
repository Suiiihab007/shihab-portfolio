import { createContext, useContext } from 'react'
import bn from './bn.js'
export const Lang = createContext('en')
export function useT() {
  const lang = useContext(Lang)
  return s => (lang === 'bn' ? bn[s] ?? s : s)
}
