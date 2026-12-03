
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import SummaryCard from '../components/SummaryCard'
// import StatusBadge from '../components/StatusBadge'



function Dashboard() {
  return (
    <div className="d-flex">

      {/* Sidebar */}
      <div style={{ width: '250px' }}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-grow-1">

        <Header />

        <div className="p-4">
          <h2>Welcome to FixMate</h2>
          <p className="text-muted">
            Mobile Repair Service Management System
          </p>

          <div className="card shadow-sm p-4 mt-4">
            <h5>Dashboard Overview</h5>
            <p className="mb-0">
              Your dashboard content will appear here.
              <div className="row g-3 mt-2">

  <div className="col-md-6 col-xl-3">
    <SummaryCard
      title="Total Repairs"
      count={128}
      icon="phone"
      color="primary"
    />
  </div>

  <div className="col-md-6 col-xl-3">
    <SummaryCard
      title="Pending Repairs"
      count={24}
      icon="clock"
      color="warning"
    />
  </div>

  <div className="col-md-6 col-xl-3">
    <SummaryCard
      title="In Progress"
      count={18}
      icon="tools"
      color="info"
    />
  </div>

  <div className="col-md-6 col-xl-3">
    <SummaryCard
      title="Completed Repairs"
      count={86}
      icon="check-circle"
      color="success"
    />
  </div>

</div>
            </p>
          </div>
          

          
        </div>

      </div>
    </div>
  )
}

export default Dashboard
