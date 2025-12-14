import React, { useState } from 'react'
import ItemContext from './ItemContext'

const ItemContextProvider = ({ children }) => {
  const [Items, setItems] = useState([])

  return (
    <ItemContext.Provider value={{ Items, setItems }}>
      {children}
    </ItemContext.Provider>
  )
}

export default ItemContextProvider