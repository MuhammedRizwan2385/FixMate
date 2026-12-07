
import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import SummaryCard from '../components/SummaryCard'
import {
  getAllRepairsAPI,
  getAllCustomersAPI,
  getAllTechniciansAPI
} from '../services/allApi'

function Dashboard() {

  const [repairs, setRepairs] = useState([])
  const [customers, setCustomers] = useState([])
  const [technicians, setTechnicians] = useState([])

  const fetchDashboardData = async () => {
    try {
      const [repairData, customerData, technicianData] =
        await Promise.all([
          getAllRepairsAPI(),
          getAllCustomersAPI(),
          getAllTechniciansAPI()
        ])

      setRepairs(
  Array.isArray(repairData) ? repairData :
  Array.isArray(repairData?.data) ? repairData.data : []
)

setCustomers(
  Array.isArray(customerData) ? customerData :
  Array.isArray(customerData?.data) ? customerData.data : []
)

setTechnicians(
  Array.isArray(technicianData) ? technicianData :
  Array.isArray(technicianData?.data) ? technicianData.data : []
)

    } catch (error) {
      console.log('Dashboard data fetching failed:', error)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const pendingRepairs = repairs.filter(
    repair => repair.status === 'Received' ||
              repair.status === 'Diagnosing' ||
              repair.status === 'Waiting for Approval'
  ).length

  const inProgressRepairs = repairs.filter(
    repair => repair.status === 'Repairing'
  ).length

  const completedRepairs = repairs.filter(
    repair => repair.status === 'Completed' ||
              repair.status === 'Delivered'
  ).length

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

          {/* Repair Summary */}
          <h5 className="mt-4 mb-3">Repair Overview</h5>

          <div className="row g-3">

            <div className="col-md-6 col-xl-3">
              <SummaryCard
                title="Total Repairs"
                count={repairs.length}
                icon="phone"
                color="primary"
              />
            </div>

            <div className="col-md-6 col-xl-3">
              <SummaryCard
                title="Pending Repairs"
                count={pendingRepairs}
                icon="clock"
                color="warning"
              />
            </div>

            <div className="col-md-6 col-xl-3">
              <SummaryCard
                title="In Progress"
                count={inProgressRepairs}
                icon="tools"
                color="info"
              />
            </div>

            <div className="col-md-6 col-xl-3">
              <SummaryCard
                title="Completed Repairs"
                count={completedRepairs}
                icon="check-circle"
                color="success"
              />
            </div>

          </div>

          {/* Other Summary */}
          <h5 className="mt-5 mb-3">Management Overview</h5>

          <div className="row g-3">

            <div className="col-md-6 col-xl-4">
              <SummaryCard
                title="Total Customers"
                count={customers.length}
                icon="people-fill"
                color="primary"
              />
            </div>

            <div className="col-md-6 col-xl-4">
              <SummaryCard
                title="Total Technicians"
                count={technicians.length}
                icon="tools"
                color="success"
              />
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard
