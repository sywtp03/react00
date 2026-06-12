import React from 'react'

const WorkCard = ({title, category, year}) => {
  return (
    <article className='work-card'>
      <span>{category}</span>
      <h3>{title}</h3>
      <p>{year}</p>
    </article>
  )
}

export default WorkCard