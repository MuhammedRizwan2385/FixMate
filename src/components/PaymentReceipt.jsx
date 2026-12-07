
import React from 'react'
import Modal from 'react-bootstrap/Modal'
import { Button } from 'react-bootstrap'
import { FaPrint, FaWrench } from 'react-icons/fa'

function PaymentReceipt({ payment, repair, customer, onClose }) {

  const paymentId = `PAY${String(payment.id).padStart(3, '0')}`
  const repairId = `REP${String(repair.id).padStart(3, '0')}`

  const formattedDate = new Date(
    payment.paymentDate + 'T00:00:00'
  ).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })

 const handlePrint = () => {
  const originalTitle = document.title

  document.title = `${customer?.name || 'Customer'}_Payment_Receipt`

  window.print()

  document.title = originalTitle
}

  return (
    <>
      {/* Print-specific styling */}
      <style>
        {`
          @media print {
            body * {
              visibility: hidden !important;
            }

            .receipt-print-area,
            .receipt-print-area * {
              visibility: visible !important;
            }

            .receipt-print-area {
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              margin: 0 !important;
              padding: 25px !important;
              background: white !important;
              box-shadow: none !important;
            }

            .no-print {
              display: none !important;
            }

            @page {
              size: A4;
              margin: 10mm;
            }
          }
        `}
      </style>

      <Modal show={true} onHide={onClose} centered size="lg">

        <Modal.Header closeButton className="no-print">
          <Modal.Title>
            <FaPrint className="text-primary me-2" />
            Payment Receipt
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          {/* Receipt Template */}
          <div
            className="receipt-print-area border rounded p-4"
            style={{ backgroundColor: '#fff', color: '#172554' }}
          >

            {/* Business Header */}
            <div className="text-center border-bottom pb-3 mb-4">

              <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
                <FaWrench size={32} className="text-primary" />

                <h2 className="fw-bold text-primary mb-0">
                  FixMate
                </h2>
              </div>

              <h5 className="fw-semibold mb-1">
                Mobile Repair Service Center
              </h5>

              <p className="text-muted mb-0">
                Repair • Manage • Grow
              </p>

            </div>

            {/* Receipt Title */}
            <div className="text-center mb-4">

              <h4 className="fw-bold">
                PAYMENT RECEIPT
              </h4>

              <span className="badge bg-success fs-6">
                PAYMENT {payment.status.toUpperCase()}
              </span>

            </div>

            {/* Receipt Information */}
            <div className="row mb-4">

              <div className="col-6 mb-3">
                <small className="text-muted">Receipt Number</small>
                <h6 className="fw-bold">{paymentId}</h6>
              </div>

              <div className="col-6 mb-3">
                <small className="text-muted">Payment Date</small>
                <h6 className="fw-bold">{formattedDate}</h6>
              </div>

              <div className="col-6 mb-3">
                <small className="text-muted">Repair ID</small>
                <h6 className="fw-bold">{repairId}</h6>
              </div>

              <div className="col-6 mb-3">
                <small className="text-muted">Payment Method</small>
                <h6 className="fw-bold">{payment.paymentMethod}</h6>
              </div>

            </div>

            {/* Customer Information */}
            <div className="border-top pt-3 mb-4">

              <h6 className="fw-bold text-primary mb-3">
                Customer Information
              </h6>

              <div className="row">

                <div className="col-6 mb-2">
                  <small className="text-muted">Customer Name</small>
                  <p className="fw-semibold mb-0">
                    {customer?.name || 'Unknown'}
                  </p>
                </div>

                <div className="col-6 mb-2">
                  <small className="text-muted">Phone Number</small>
                  <p className="fw-semibold mb-0">
                    {customer?.phone || 'Not available'}
                  </p>
                </div>

              </div>

            </div>

            {/* Repair Information */}
            <div className="border-top pt-3 mb-4">

              <h6 className="fw-bold text-primary mb-3">
                Repair Information
              </h6>

              <table className="table table-bordered">

                <thead className="table-light">
                  <tr>
                    <th>Device</th>
                    <th>Problem Description</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>
                      {repair.brand} {repair.model}
                    </td>

                    <td>
                      {repair.description || 'Not specified'}
                    </td>
                  </tr>
                </tbody>

              </table>

            </div>

            {/* Amount */}
            <div
              className="rounded p-3 mb-4"
              style={{ backgroundColor: '#eaf2ff' }}
            >

              <div className="d-flex justify-content-between align-items-center">

                <h5 className="fw-bold mb-0">
                  Amount {payment.status === 'Paid' ? 'Paid' : 'Recorded'}
                </h5>

                <h3 className="fw-bold text-primary mb-0">
                  ₹{Number(payment.amount).toLocaleString('en-IN')}
                </h3>

              </div>

            </div>

            {/* Footer */}
            <div className="text-center border-top pt-4">

              <h6 className="fw-semibold">
                Thank you for choosing FixMate!
              </h6>

              <p className="text-muted mb-3">
                We appreciate your business.
              </p>

              <div className="d-flex justify-content-end mt-4">
                <div className="text-center" style={{ width: '180px' }}>
                  <div className="border-bottom mb-2"></div>
                  <small>Authorized Signature</small>
                </div>
              </div>

              <p className="text-muted small mt-4 mb-0">
                This is a computer-generated payment receipt.
              </p>

            </div>

          </div>

        </Modal.Body>

        <Modal.Footer className="no-print">

          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>

          <Button variant="primary" onClick={handlePrint}>
            <FaPrint className="me-2" />
            Print Receipt
          </Button>

        </Modal.Footer>

      </Modal>
    </>
  )
}

export default PaymentReceipt
