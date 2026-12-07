
import React from 'react'

function Header() {

  const toggleSidebar = () => {
    document.body.classList.toggle('fixmate-sidebar-open')
  }

  return (
    <nav className="navbar bg-white px-3 px-md-4 py-3 border-bottom">

      <div className="container-fluid">

        <div className="d-flex align-items-center gap-3">

          {/* Mobile Menu Button */}
          <button
            className="btn btn-outline-dark d-md-none"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            <i className="bi bi-list fs-4"></i>
          </button>

          <h5 className="mb-0">
            Admin Dashboard
          </h5>

        </div>

        <div className="d-flex align-items-center gap-2">

          <div
            className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: '38px', height: '38px' }}
          >
            A
          </div>

          <span className="fw-semibold">
            Admin
          </span>

        </div>

      </div>

    </nav>
  )
}

export default Header
