import React from 'react'
import TodoInput from './component/TodoInput'
import TodoItem from './component/TodoItem'
import TodoList from './component/TodoList'
import ItemContextProvider from './context/ItemContextProvider'

const App = () => {
   return (
     <ItemContextProvider>
         <TodoItem/>
         <TodoInput/>
         <TodoList/>
   </ItemContextProvider>
   )
 
}

export default App