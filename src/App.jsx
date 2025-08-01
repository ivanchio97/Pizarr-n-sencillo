import { useState } from 'react'
import Component from './Component'
import Modal from './Modal'

function App() {

  const [imagen, setImagen] = useState("")
  const [modal, setModal] = useState(false)

  function openModal(){
    setModal(true)
  }

  return (
    <div className='board'>
      <div className='titulo'>
        <img src={imagen} onClick = {()=>openModal()} />
        <input type="text" placeholder='Titulo'  pellCheck={false} />
        <img src={imagen} onClick = {()=>openModal()}  />
        { modal && <Modal setModal = {setModal} modal={modal} setImagen={setImagen} />}
      </div>
      

      <div className='information' contentEditable={true} pellCheck={false} >
        
      </div>
    </div>
    
  )
}

export default App
