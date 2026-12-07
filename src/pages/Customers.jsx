import React, { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { Button } from 'react-bootstrap'
import Modal from 'react-bootstrap/Modal'
import Form from 'react-bootstrap/Form'
import { BsFillPeopleFill } from "react-icons/bs"
import { FaBackward, FaEye, FaForward } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { deleteCustomerAPI, editCustomerAPI, getAllCustomersAPI, saveCustomerAPI } from '../services/allApi'
import { toast } from 'react-toastify'






function Customers() {
  

  // customers: stores the customer records fetched from JSON Server.
  // setCustomers :updates the customer records to JSON Server.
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

  // for editing
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  // for searching
  const[searchKey,setSearchKey]=useState("")
  // for searching 
  const filteredCustomers=useMemo(()=>{
    return customers.filter(item=>item.name.toLowerCase().includes(searchKey.toLowerCase())||item.phone.includes(searchKey)
  );
  },[customers,searchKey]);

    // pagination
  const[currentPage,setCurrentPage]=useState(1)
  const rowsPerPage=4
  const lastIndexOfCurrentPage=currentPage*rowsPerPage;
  const firstIndexofCurrentPage=lastIndexOfCurrentPage-rowsPerPage
  const currentCustomers=filteredCustomers.slice(firstIndexofCurrentPage,lastIndexOfCurrentPage)
  const totalPages=Math.ceil(filteredCustomers.length/rowsPerPage);

  // modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setIsEditing(false);
    setCustomer({
    name: "",
    phone: "",
    email: "",
    address:"",
  });
    setShow(true);
  }

  // api implementing function for saving customers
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
// handles editing customer
 const handleEdit = (selectedCustomer) => {
  setIsEditing(true);
  setSelectedCustomerId(selectedCustomer.id);
  setCustomer({
    name: selectedCustomer.name,
    phone: selectedCustomer.phone,
    email: selectedCustomer.email,
    address: selectedCustomer.address
  });

  setShow(true);
};

// function that implements edit customer api
const updateCustomer = async () => {
  const { name, phone } = customer;

  if (!name.trim() || !phone.trim()) {
    toast.info("Please fill the required fields");
    return;
  }

  try {
    const response = await editCustomerAPI(selectedCustomerId, customer);

    if (response.status === 200) {
      toast.success("Customer Updated Successfully");

      await getAllCustomers();

      setCustomer({
        name: "",
        phone: "",
        email: "",
        address: ""
      });

      setSelectedCustomerId(null);
      setIsEditing(false);
      handleClose();
    }
  } catch (err) {
    console.log("Error updating customer:", err);
    toast.warning("Unable to update customer. Please try again.");
  }
};


 const deleteCustomer = async (customer) => {
  if (window.confirm("Are you sure you want to delete this customer?")) {
    try {
      const response = await deleteCustomerAPI(customer.id);

      if (response.status === 200) {
        toast.success("Customer deleted successfully");
        await getAllCustomers();
      }
    }
    catch (err) {
      console.log("Error deleting customer:", err);
      toast.warning("Unable to delete customer. Please try again.");
    }
  }
};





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
                  onChange={e=>{setSearchKey(e.target.value);setCurrentPage(1)}}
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
                      <Modal.Title>
                        {isEditing?"Edit Customer":"Add New Customer"}
                        
                        </Modal.Title>
                      <p className="text-muted mb-0">
                        {isEditing? "Update customer details":"Register customer details"}
                      </p>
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
                    <Button variant="primary" onClick={isEditing?updateCustomer:saveCustomers}>
                     {isEditing?"Save Changes":"Save Customer"} 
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
                  {currentCustomers.length===0?(
                   <tr>
                    <td colSpan="6" className='text-center py-5'>
                      <div className="mb-3">
                       <BsFillPeopleFill size={40} className="text-secondary" />
                      </div>
                       <h5 className="text-muted">
                        {searchKey ? "No matching customers found" : "No customers yet"}
                        </h5>

                     <p className="text-muted mb-0">
                       Start by adding your first customer to FixMate.
                      </p>
                    </td>
                   </tr> 
                  ):(
                    currentCustomers.map((customer,index)=>(
                    <tr key={customer.id}>
                      <td>{firstIndexofCurrentPage +index+1}</td>
                      <td>{customer.name}</td>
                      <td>{customer.phone}</td> 
                      <td>{customer.email}</td>
                      <td>{customer.address}</td>
                      <td>
                        {/* <Button variant="primary" className='me-3 text-light'><FaEye className='text-light'/>View</Button> */}
                        <Button variant="warning" className='me-3 text-light 'size="sm" onClick={() => handleEdit(customer)}
                       ><MdEdit className='text-light' />Edit</Button>

                        <Button variant="danger" className='me-3 text-light' size="sm" onClick={()=>deleteCustomer(customer)} ><MdDelete className='text-light' />Delete</Button>
                      </td>
                    </tr>
                  )))}
                </tbody>
              </table>
              
            {/* Pagination */}
            {/* Pagination */}
                       <div className="d-flex align-items-center justify-content-between">
           
                         <span className="text-muted">
                           Showing {filteredCustomers.length === 0
                             ? 0
                             : firstIndexofCurrentPage + 1}
                           {" - "}
                           {Math.min(lastIndexOfCurrentPage, filteredCustomers.length)}
                           {" of "}
                           {filteredCustomers.length} customers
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

        </div>
      </div>
    
  )
}

export default Customers