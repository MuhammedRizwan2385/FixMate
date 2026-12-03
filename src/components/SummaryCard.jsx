import React from 'react'

function SummaryCard({title,count,icon,color}) {
  return (
    <div className='card shadow-sm border-0 p-3'>
      <div className='d-flex justify-content-between align-items-center'>
        <div>
            <p className='fw-bold mb-2'>{count}</p>
            <p className='text-muted mb-0'>{title}</p>
        </div>
        <div className={`bg-${color} bg-opacity-10 rounded-circle p-3`}>
             <i className={`bi bi-${icon} fs-3 text-${color}`}></i>
        </div>
      </div>
    </div>
  )
}

export default SummaryCard
