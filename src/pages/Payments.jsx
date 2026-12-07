
import React, { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { Button } from 'react-bootstrap'
import Modal from 'react-bootstrap/Modal'
import Form from 'react-bootstrap/Form'
import { FaBackward, FaForward } from "react-icons/fa"
import { MdEdit, MdDelete } from "react-icons/md"
import {
  savePaymentAPI,
  getAllPaymentsAPI,
  editPaymentAPI,
  deletePaymentAPI,
  getAllRepairsAPI,
  getAllCustomersAPI
} from '../services/allApi'
import { toast } from 'react-toastify'
import { SiCashapp } from 'react-icons/si'
import StatusBadge from '../components/StatusBadge'
import PaymentReceipt from '../components/PaymentReceipt'
import { FaPrint } from 'react-icons/fa'

function Payments() {

  // Stores all payment records
  const [payments, setPayments] = useState([])

  // Stores all repairs and customers
  const [repairs, setRepairs] = useState([])
  const [customers, setCustomers] = useState([])

  // Stores payment form details
  const [payment, setPayment] = useState({
    repairId: "",
    amount: "",
    paymentDate: "",
    paymentMethod: "",
    status: "Pending"
  })
  const [selectedReceipt, setSelectedReceipt] = useState(null)


  // Editing states
  const [isEditing, setIsEditing] = useState(false)
  const [selectedPaymentId, setSelectedPaymentId] = useState(null)

  // Search and filter
  const [searchKey, setSearchKey] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 4

  // Modal
  const [show, setShow] = useState(false)

  const handleClose = () => setShow(false)

  const handleShow = () => {
    setIsEditing(false)
    setSelectedPaymentId(null)

    setPayment({
      repairId: "",
      amount: "",
      paymentDate: "",
      paymentMethod: "",
      status: "Pending"
    })

    setShow(true)
  }

  // Fetch all payments
  const getAllPayments = async () => {
    try {
      const response = await getAllPaymentsAPI()
      setPayments(response.data)
    } catch (err) {
      console.log("Error fetching payments:", err)
      toast.warning("Unable to fetch payments")
    }
  }

  // Fetch all repairs
  const getAllRepairs = async () => {
    try {
      const response = await getAllRepairsAPI()
      setRepairs(response.data)
    } catch (err) {
      console.log("Error fetching repairs:", err)
    }
  }



  // Fetch all customers
  const getAllCustomers = async () => {
    try {
      const response = await getAllCustomersAPI()
      setCustomers(response.data)
    } catch (err) {
      console.log("Error fetching customers:", err)
    }
  }

  // Fetch data when page loads
  useEffect(() => {
    getAllPayments()
    getAllRepairs()
    getAllCustomers()
  }, [])

  // Find repair using repair ID
  const getRepair = (repairId) => {
    return repairs.find(
      item => String(item.id) === String(repairId)
    )
  }
    const handlePrintReceipt = (selectedPayment) => {

  const repair = getRepair(selectedPayment.repairId)

  const customer = customers.find(
    item => String(item.id) === String(repair?.customer)
  )

  if (!repair) {
    toast.warning("Repair details not found")
    return
  }

  setSelectedReceipt({
    payment: selectedPayment,
    repair,
    customer
  })
}
  // Get customer name through the repair record
  const getCustomerName = (repair) => {
    return customers.find(
      item => String(item.id) === String(repair?.customer)
    )?.name || "Unknown"
  }

  // Format payment ID
  const getPaymentId = (id) => {
    return `PAY${String(id).padStart(3, '0')}`
  }

  // Format repair ID
  const getRepairId = (id) => {
    return `REP${String(id).padStart(3, '0')}`
  }

  // Repairs that do not already have a payment record
  const availableRepairs = repairs.filter(repairItem => {
    const alreadyHasPayment = payments.some(
      item => String(item.repairId) === String(repairItem.id)
    )

    const isCurrentEditingRepair = isEditing &&
      String(payment.repairId) === String(repairItem.id)

    return !alreadyHasPayment || isCurrentEditingRepair
  })

  // Search and status filtering
  const filteredPayments = useMemo(() => {
    return payments.filter(item => {
      const repair = repairs.find(
        repairItem => String(repairItem.id) === String(item.repairId)
      )

      const customerName = customers.find(
        customerItem => String(customerItem.id) === String(repair?.customer)
      )?.name || ""

      const matchesSearch =
        getPaymentId(item.id).toLowerCase().includes(searchKey.toLowerCase()) ||
        getRepairId(item.repairId).toLowerCase().includes(searchKey.toLowerCase()) ||
        customerName.toLowerCase().includes(searchKey.toLowerCase())

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [payments, repairs, customers, searchKey, statusFilter])

  // Pagination calculations
  const totalPages = Math.ceil(filteredPayments.length / rowsPerPage)

  const lastIndexOfCurrentPage = currentPage * rowsPerPage
  const firstIndexofCurrentPage = lastIndexOfCurrentPage - rowsPerPage

  const currentPayments = filteredPayments.slice(
    firstIndexofCurrentPage,
    lastIndexOfCurrentPage
  )

  // Handle repair selection
  const handleRepairChange = (e) => {
    const selectedRepairId = e.target.value

    const selectedRepair = getRepair(selectedRepairId)

    setPayment({
      ...payment,
      repairId: selectedRepairId,
      amount: selectedRepair?.cost ?? ""
    })
  }

  // Save a new payment
  const savePayment = async () => {

    if (
      !payment.repairId ||
      !payment.amount ||
      !payment.paymentDate ||
      !payment.paymentMethod ||
      !payment.status
    ) {
      toast.info("Please fill all required fields")
      return
    }

    if (Number(payment.amount) <= 0) {
      toast.info("Amount must be greater than zero")
      return
    }

    // Prevent duplicate payment records for the same repair
    const duplicatePayment = payments.some(
      item => String(item.repairId) === String(payment.repairId)
    )

    if (duplicatePayment) {
      toast.warning("A payment record already exists for this repair")
      return
    }

    try {
      const paymentDetails = {
        ...payment,
        amount: Number(payment.amount)
      }

      const response = await savePaymentAPI(paymentDetails)

      if (response.status === 201) {
        toast.success("Payment added successfully")

        await getAllPayments()

        setPayment({
          repairId: "",
          amount: "",
          paymentDate: "",
          paymentMethod: "",
          status: "Pending"
        })

        handleClose()
      }

    } catch (err) {
      console.log("Error saving payment:", err)
      toast.warning("Unable to save payment. Please try again.")
    }
  }

  // Handle editing a payment
  const handleEdit = (selectedPayment) => {
    setIsEditing(true)
    setSelectedPaymentId(selectedPayment.id)

    setPayment({
      repairId: String(selectedPayment.repairId),
      amount: selectedPayment.amount,
      paymentDate: selectedPayment.paymentDate,
      paymentMethod: selectedPayment.paymentMethod,
      status: selectedPayment.status
    })

    setShow(true)
  }

  // Update an existing payment
  const updatePayment = async () => {

    if (
      !payment.repairId ||
      !payment.amount ||
      !payment.paymentDate ||
      !payment.paymentMethod ||
      !payment.status
    ) {
      toast.info("Please fill all required fields")
      return
    }

    if (Number(payment.amount) <= 0) {
      toast.info("Amount must be greater than zero")
      return
    }

    try {
      const paymentDetails = {
        ...payment,
        amount: Number(payment.amount)
      }

      const response = await editPaymentAPI(
        selectedPaymentId,
        paymentDetails
      )

      if (response.status === 200) {
        toast.success("Payment updated successfully")

        await getAllPayments()

        setPayment({
          repairId: "",
          amount: "",
          paymentDate: "",
          paymentMethod: "",
          status: "Pending"
        })

        setSelectedPaymentId(null)
        setIsEditing(false)
        handleClose()
      }

    } catch (err) {
      console.log("Error updating payment:", err)
      toast.warning("Unable to update payment. Please try again.")
    }
  }

  // Delete a payment
  const deletePayment = async (selectedPayment) => {

    if (window.confirm("Are you sure you want to delete this payment?")) {
      try {
        const response = await deletePaymentAPI(selectedPayment.id)

        if (response.status === 200) {
          toast.success("Payment deleted successfully")
          setCurrentPage(1)
          await getAllPayments()
        }

      } catch (err) {
        console.log("Error deleting payment:", err)
        toast.warning("Unable to delete payment. Please try again.")
      }
    }
  }

  return (
    <div className="d-flex">

      {/* Sidebar */}
      <div style={{ width: '250px' }}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 bg-light min-vh-100">

        <Header />

        <div className="p-4">

          {/* Page Heading */}
          <div className="d-flex align-items-center gap-3 mb-4">

            <div
              className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ width: '52px', height: '52px' }}
            >
              <SiCashapp size={26} />
            </div>

            <div>
              <h3 className="fw-bold mb-0">Payments</h3>
              <p className="text-muted mb-0">
                Track and manage payment records for repairs.
              </p>
            </div>

          </div>

          {/* Payments Table Card */}
          <div className="bg-white rounded shadow-sm p-4">

            {/* Search and Add Payment */}
            <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap">

              <div className="d-flex gap-2 flex-wrap">

                <input
                  type="search"
                  className="form-control"
                  placeholder="Search by payment ID, repair or customer..."
                  value={searchKey}
                  onChange={e => {
                    setSearchKey(e.target.value)
                    setCurrentPage(1)
                  }}
                  style={{ width: '350px' }}
                />

                <Form.Select
                  style={{ width: '150px' }}
                  value={statusFilter}
                  onChange={e => {
                    setStatusFilter(e.target.value)
                    setCurrentPage(1)
                  }}
                >
                  <option value="All">All Status</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </Form.Select>

              </div>

              <Button variant="primary" onClick={handleShow}>
                + Add Payment
              </Button>

              {/* Add / Edit Payment Modal */}
              <Modal show={show} onHide={handleClose} centered>

                <Modal.Header closeButton>
                  <div>
                    <Modal.Title>
                      {isEditing ? "Edit Payment" : "Add New Payment"}
                    </Modal.Title>

                    <p className="text-muted mb-0">
                      {isEditing
                        ? "Update payment details"
                        : "Record a payment for a repair"}
                    </p>
                  </div>
                </Modal.Header>

                <Modal.Body>

                  <h6 className="mb-3">Payment Information</h6>

                  {/* Select Repair */}
                  <Form.Group className="mb-3">
                    <Form.Label>Select Repair</Form.Label>

                    <Form.Select
                      value={payment.repairId}
                      onChange={handleRepairChange}
                    >
                      <option value="">Choose a repair</option>

                      {availableRepairs.map(repairItem => (
                        <option key={repairItem.id} value={repairItem.id}>
                          {getRepairId(repairItem.id)} - {repairItem.brand} {repairItem.model}
                        </option>
                      ))}

                    </Form.Select>

                    {payment.repairId && (
                      <Form.Text className="text-muted">
                        Customer: {getCustomerName(getRepair(payment.repairId))}
                      </Form.Text>
                    )}

                  </Form.Group>

                  {/* Amount */}
                  <Form.Group className="mb-3">
                    <Form.Label>Amount (₹)</Form.Label>

                    <Form.Control
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="Enter payment amount"
                      value={payment.amount}
                      onChange={e =>
                        setPayment({ ...payment, amount: e.target.value })
                      }
                    />
                  </Form.Group>

                  {/* Payment Date */}
                  <Form.Group className="mb-3">
                    <Form.Label>Payment Date</Form.Label>

                    <Form.Control
                      type="date"
                      value={payment.paymentDate}
                      onChange={e =>
                        setPayment({ ...payment, paymentDate: e.target.value })
                      }
                    />
                  </Form.Group>

                  {/* Payment Method */}
                  <Form.Group className="mb-3">
                    <Form.Label>Payment Method</Form.Label>

                    <Form.Select
                      value={payment.paymentMethod}
                      onChange={e =>
                        setPayment({ ...payment, paymentMethod: e.target.value })
                      }
                    >
                      <option value="">Choose payment method</option>
                      <option value="Cash">Cash</option>
                      <option value="UPI">UPI</option>
                      <option value="Card">Card</option>
                    </Form.Select>
                  </Form.Group>

                  {/* Payment Status */}
                  <Form.Group className="mb-3">
                    <Form.Label>Payment Status</Form.Label>

                    <Form.Select
                      value={payment.status}
                      onChange={e =>
                        setPayment({ ...payment, status: e.target.value })
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Paid">Paid</option>
                    </Form.Select>
                  </Form.Group>

                </Modal.Body>

                <Modal.Footer>

                  <Button variant="secondary" onClick={handleClose}>
                    Cancel
                  </Button>

                  <Button
                    variant="primary"
                    onClick={isEditing ? updatePayment : savePayment}
                  >
                    {isEditing ? "Save Changes" : "Save Payment"}
                  </Button>

                </Modal.Footer>

              </Modal>

            </div>

            {/* Payments Table */}
            <div className="table-responsive mt-3">

              <table className="table table-hover align-middle">

                <thead>
                  <tr>
                    <th>#</th>
                    <th>Payment ID</th>
                    <th>Repair ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Payment Date</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {currentPayments.length === 0 ? (

                    <tr>
                      <td colSpan="9" className="text-center py-5">

                        <div className="mb-3">
                          <SiCashapp size={40} className="text-secondary" />
                        </div>

                        <h5 className="text-muted">
                          {searchKey || statusFilter !== "All"
                            ? "No matching payments found"
                            : "No payments yet"}
                        </h5>

                        <p className="text-muted mb-0">
                          Start by recording your first payment.
                        </p>

                      </td>
                    </tr>

                  ) : (

                    currentPayments.map((item, index) => {

                      const repair = getRepair(item.repairId)

                      return (
                        <tr key={item.id}>

                          <td>{firstIndexofCurrentPage + index + 1}</td>

                          <td>{getPaymentId(item.id)}</td>

                          <td>{getRepairId(item.repairId)}</td>

                          <td>{getCustomerName(repair)}</td>

                          <td>
                            ₹{Number(item.amount).toLocaleString('en-IN')}
                          </td>

                          <td>{item.paymentDate}</td>

                          <td>{item.paymentMethod}</td>

                          <td>
                            <StatusBadge status={item.status}/>
                          </td>

                          <td>

                              {item.status === "Paid" && (
                              <Button
                                variant="primary"
                                size="sm"
                                className="me-2"
                                onClick={() => handlePrintReceipt(item)}
                                title="Print Receipt"
                              >
                                <FaPrint />
                              </Button>
                              )}
                            <Button
                              variant="warning"
                              size="sm"
                              className="me-2 text-light"
                              onClick={() => handleEdit(item)}
                            >
                              <MdEdit />
                            </Button>

                            <Button
                              variant="danger"
                              size="sm"
                              className="text-light"
                              onClick={() => deletePayment(item)}
                            >
                              <MdDelete />
                            </Button>

                          </td>

                        </tr>
                      )
                    })

                  )}

                </tbody>

              </table>

            </div>

            {/* Pagination */}
            <div className="d-flex align-items-center justify-content-between">

              <span className="text-muted">
                Showing {filteredPayments.length === 0
                  ? 0
                  : firstIndexofCurrentPage + 1}
                {" - "}
                {Math.min(lastIndexOfCurrentPage, filteredPayments.length)}
                {" of "}
                {filteredPayments.length} payments
              </span>

              <div className="d-flex align-items-center">

                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="btn"
                >
                  <FaBackward />
                </button>

                {currentPage} of {totalPages || 1}

                <button
                  disabled={currentPage >= totalPages || totalPages === 0}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="btn"
                >
                  <FaForward />
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    {selectedReceipt && (
  <PaymentReceipt
    payment={selectedReceipt.payment}
    repair={selectedReceipt.repair}
    customer={selectedReceipt.customer}
    onClose={() => setSelectedReceipt(null)}
  />
)}
    </div>
  )
}

export default Payments
