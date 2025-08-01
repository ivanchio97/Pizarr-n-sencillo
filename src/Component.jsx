import React, { useState } from 'react';

const Component = ({value}) => {


  const empty = <div className='empty'>
      <button onClick={()=>convert(1)}><i class="bi bi-type"></i></button>
      <button onClick={()=>convert(2)}><i class="bi bi-image"></i></button>
      <button onClick={()=>convert(3)}><i class="bi bi-youtube"></i></button>
    </div>


  const text = <div contentEditable={true} className='text-component' ></div>

  const image = <div> <img src = "" /> </div>

  const [content, setContent] = useState(empty)

  function convert(value){
    if(value == 1){
      setContent(text)
    }
    else if(value == 2){
      setContent(image)
    }
  }

  return (
    <div>
      {content}
    </div>
  );
};

export default Component;