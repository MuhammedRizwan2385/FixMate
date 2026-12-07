import React from 'react'

function StatusBadge({status}) {

    const statusColors={
        Received:'primary',
        Diagnosing:'warning',
        'Waiting for Approval':'secondary',

        // object keys containing spaces must be written inside quotes.

        Repairing:'info',
        Completed:'success',
        Delivered:'success',
       
        Available:"success",
        Busy:"warning",
        Unavailable:"danger",
        Paid:"success",
        Pending:"warning"

    }


  return (
    <div>
      <span className={`badge bg-${statusColors[status]||'secondary'}`} >

        {status}  

        {/* It's a React prop. Props allow us to pass information from a parent component to a child component. */}

      </span>
    </div>
  )
}

export default StatusBadge
