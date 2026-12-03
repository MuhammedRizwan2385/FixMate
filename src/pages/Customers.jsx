import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { Button } from 'react-bootstrap'
import Modal from 'react-bootstrap/Modal'
import Form from 'react-bootstrap/Form'
import { BsFillPeopleFill } from "react-icons/bs"
import { FaEye } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { getAllCustomersAPI, saveCustomerAPI } from '../services/allApi'
import { toast } from 'react-toastify'



function Customers() {
  const [show, setShow] = useState(false);

  // customers: stores the customer records.
  // setCustomers :updates the customer records.
  //  [] -means initially we are giving it as empty


  // Stores all customers fetched from JSON Server
  const [customers, setCustomers] = useState([]);

  // Stores the details entered in the Add Customer form
  const [customer,setCustomer]=useState({
    name:"",
    phone:"",
    email:"",
    address:"",
  })

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const saveCustomers=async()=>{
    const {name,phone}=customer;
    if(!name.trim()||!phone.trim()){
      toast.info("Please Fill the Missing Fields")
      return;


    }

      try{
        const response=await saveCustomerAPI(customer)

        console.log(response.data)

         if(response.status==201){
          toast.success("Customer Added");
          setTimeout(2000);
           // Clear form fields
            setCustomer({
              name: '',
              phone: '',
              email: '',
              address: ''
            });

            // refresh customer list
            await getAllCustomers();

            // Close modal
            handleClose();
          }
        }
        catch(err){
          console.log("Error saving customer:", err);
          toast.warning("Unable to save customer. Please try again.");
        }

    }
   
  

  // getAllCustomers -it will fetch the details from json server and displays it
  const getAllCustomers=async()=>{
    try{
      const response=await getAllCustomersAPI();
      setCustomers(response.data);
    }
    catch(err){
      console.log("Error fetching customers:", err)
    }
  };

  useEffect(()=>{
    getAllCustomers()
  },[]);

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
          {/* Header Row: React Icon Badge + Title/Subtitle */}
          <div className="d-flex align-items-center gap-3 mb-4">
            <div 
              className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" 
              style={{ width: '52px', height: '52px' }}
            >
              <BsFillPeopleFill size={26} />
            </div>

            <div>
              <h3 className="fw-bold mb-0">Customer Management</h3>
              <p className="text-muted mb-0">
                Manage your customers efficiently
              </p>
            </div>
          </div>

          {/* Table Card Container (Outside the header flex row so it spans full width) */}
          <div className="bg-white rounded shadow-sm p-4">
            <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap">
              <div>
                <input 
                  type="search" 
                  className="form-control" 
                  placeholder="&#x1F50D; Search customers by name or phone..."
                  style={{ width: '350px' }} 
                />
              </div>

              <div>
                <Button variant="primary" onClick={handleShow}>+ Add Customer</Button>

                <Modal show={show} onHide={handleClose}>
                  <Modal.Header closeButton>
                    <div>
                      <Modal.Title>Add New Customer</Modal.Title>
                      <p className="text-muted mb-0">Register customer details</p>
                    </div>
                  </Modal.Header>
                  <Modal.Body>
                    <h6 className="mb-3">Customer Information</h6>

                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        value={customer.name}
                        placeholder="Enter customer name"
                        onChange={(e)=>setCustomer({...customer,name:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        required
                        type="tel"
                        placeholder="Enter phone number"
                        value={customer.phone}
                        onChange={(e)=>setCustomer({...customer,phone:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter email address"
                        value={customer.email}
                        onChange={(e)=>setCustomer({...customer,email:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter customer address"
                        value={customer.address}
                        onChange={(e)=>setCustomer({...customer,address:e.target.value})}
                      />
                    </Form.Group>
                  </Modal.Body>
                  <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={saveCustomers}>
                      Save Customer
                    </Button>
                  </Modal.Footer>
                </Modal>
              </div>
            </div>

            <div className="table-responsive mt-3">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {/* conditional rendering */}
                  {customers.length===0?(
                   <tr>
                    <td colSpan="6" className='text-center py-5'>
                      <div className="mb-3">
                       <BsFillPeopleFill size={40} className="text-secondary" />
                      </div>
                       <h5 className="text-muted">No customers yet</h5>

                     <p className="text-muted mb-0">
                       Start by adding your first customer to FixMate.
                      </p>
                    </td>
                   </tr> 
                  ):(
                    customers.map((customer,index)=>(
                    <tr key={customer.id}>
                      <td>{index+1}</td>
                      <td>{customer.name}</td>
                      <td>{customer.phone}</td> 
                      <td>{customer.email}</td>
                      <td>{customer.address}</td>
                      <td>
                        <Button variant="primary" className='me-3'><FaEye className='text-light'/>View</Button>
                        <Button variant="warning" className='me-3' ><MdEdit className='text-light' />Edit</Button>
                        <Button variant="danger" className='me-3' ><MdDelete className='text-light'  />Delete</Button>
                      </td>
                    </tr>
                  )))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Customers