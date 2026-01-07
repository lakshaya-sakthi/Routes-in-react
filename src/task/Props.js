import React from 'react'

function Props({name,department,CGPA}) {
  return (
    <div>
        <h2>Name:{name}</h2>
        <h2>Department:{department}</h2>
        <h2>{CGPA>=8?"Excelent":"Need improvement"}</h2>
    </div>
  )
}

export default Props