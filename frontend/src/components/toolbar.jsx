import React from 'react'
export default function Toolbar({onSave,onExport}){
  return (
    <div style={{marginTop:16}}>
      <button style={{width:'100%',marginBottom:8}} onClick={onSave}>Save Project</button>
      <button style={{width:'100%'}} onClick={onExport}>Export JSX</button>
    </div>
  )
}
