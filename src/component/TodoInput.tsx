import React from 'react'
import  {useState,useContext} from 'react'
import ItemContext from '../context/ItemContext'



const TodoInput = () => {

const {Items, setItems} = useContext(ItemContext)
    let [inputValue, setInputValue] = useState('')

const HandleSubmit = () => {

    setItems([...Items, inputValue])
    setInputValue('')
    console.log(Items)

}



  return (
    <>
        <div>
            <input type="text"
             placeholder='Add Task' 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)} 
            />
            <button onClick={HandleSubmit}>Add Task</button>
        </div>
    </>
  
  )

}


export default TodoInput
