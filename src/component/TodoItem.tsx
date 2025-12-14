import React from 'react'
import {useState,useContext} from 'react'
import ItemContext from '../context/ItemContext'

const TodoItem = () => {
  const {Items, setItems} = useContext(ItemContext)


  return (
    <>
    <div>
      No Of Tasks : {Items.length} No of
    </div>
    </>
  )
}

export default TodoItem