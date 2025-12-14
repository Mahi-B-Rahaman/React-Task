import React from 'react'
import {useContext,useState} from 'react'
import ItemContext from '../context/ItemContext'


const TodoList = () => {
  const {Items, setItems} = useContext(ItemContext)
  return (
    <div>
      <h2>Todo Items</h2>
      <ul>
        {Items.map((item) => (
          <h1>{item}</h1>
      ))}
      </ul>
    </div>
  )
}

export default TodoList