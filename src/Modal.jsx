import React, { useState } from 'react';

const Modal = ({setModal, modal, setImagen}) => {
  
  const [texto, setTexto] = useState("")

  function cambiarImagen(){
    setImagen(texto)
    setModal(false)
  }

  return (
    <div className='modal'>
      <h3>Link de imagen: </h3>
      <input type="text" value={texto} onChange={(e)=>setTexto(e.target.value)} />
      <div className='modal-buttons'>
        <button onClick={()=>cambiarImagen()} >Aceptar</button>
        <button onClick={()=>setModal(false)} >Cancelar</button>
      </div>
    </div>
  );
};

export default Modal;