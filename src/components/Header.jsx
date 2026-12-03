import React from 'react'

function Header() {
  return (
    <nav className='navbar bg-white px-4 py-3 border-bottom'>

        <div className='container-fluid'>
            <h5 className="mb-0">
             Admin Dashboard
             </h5> 

             <div className='d-flex align-items-center gap-3'>
                {/* search box */}
                <input type="search" className='form-control' placeholder="search..."
                style={{width:'200px'}} />

                 <div className="d-flex align-items-center gap-2">
                    <div  className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"style={{ width: '38px', height: '38px' }}>
                                        A
                    </div>

                    <span className="fw-semibold">
                    Admin
                    </span>
                 </div>

            </div>

         </div>

        

    </nav>
  )
}

export default Header
