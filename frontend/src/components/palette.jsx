import React from 'react'
import { v4 as uuid } from 'uuid'

export default function Palette({onAdd}){
  return (
    <div>
      <button style={{width:'100%',marginBottom:8}} onClick={()=> onAdd({id:uuid(),type:'text',text:'Hello',x:50,y:50})}>Add Text</button>
      <button style={{width:'100%',marginBottom:8}} onClick={()=> onAdd({id:uuid(),type:'button',text:'Click',x:120,y:120})}>Add Button</button>
      <button style={{width:'100%'}} onClick={()=> onAdd({id:uuid(),type:'image',src:'https://via.placeholder.com/150',x:200,y:200})}>Add Image</button>
    </div>
  )
}
