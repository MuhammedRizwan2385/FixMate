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
import { deleteRepairAPI, editRepairAPI, getAllCustomersAPI, getAllRepairsAPI, saveCustomerAPI, saveRepairAPI,getAllTechniciansAPI } from '../services/allApi'
import { toast } from 'react-toastify'

import { HiDeviceMobile } from 'react-icons/hi'
import StatusBadge from '../components/StatusBadge'



function Repairs() {
   // repairs: stores the repair records fetched from JSON Server.
  // setRepairs :updates the repairs records to JSON Server.
  //  [] -means initially we are giving it as empty


  // Stores all repairs fetched from JSON Server
  const [repairs, setRepairs] = useState([]);

  // Stores the details entered in the Add repairs form
  const [repair,setRepair]=useState({
    technicianId:"",
    customer:"",
    brand:"",
    model:"",
    description:"",
    cost:"",
    status:"",
  })

    // Stores all customers fetched from JSON Server
    const [customers, setCustomers] = useState([]);
  
    // Stores the details entered in the Add Customer form
    const [customer,setCustomer]=useState({
      name:"",
      phone:"",
      email:"",
      address:"",
    })

    
        
          // Stores all technician fetched from JSON Server
          const [technicians, setTechnicians] = useState([]);




  // for editing
  
  const [isEditing, setIsEditing] = useState(false);
  const [selectedRepairId, setSelectedRepairId] = useState(null);

  // for searching
  const[searchKey,setSearchKey]=useState("")
  // for searching 
  const filteredRepairs=useMemo(()=>{
    return repairs.filter(item=>item.brand.toLowerCase().includes(searchKey.toLowerCase())||item.model.toLowerCase().includes(searchKey.toLowerCase())
  );
  },[repairs,searchKey]);

    // pagination
  const[currentPage,setCurrentPage]=useState(1)
  const rowsPerPage=4
  const lastIndexOfCurrentPage=currentPage*rowsPerPage;
  const firstIndexofCurrentPage=lastIndexOfCurrentPage-rowsPerPage
  const currentRepairs=filteredRepairs.slice(firstIndexofCurrentPage,lastIndexOfCurrentPage)
  const totalPages=Math.ceil(filteredRepairs.length/rowsPerPage);

  // modal of repairs
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => {
    setIsEditing(false);
    setRepair({
    
   customer:"",
   technicianId:"",
    brand:"",
    model:"",
    description:"",
    cost:"",
    status:"",
  });
    setShow(true);
  }

  // modal of customers
const [showCustomerModal, setShowCustomerModal] = useState(false);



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
            setShowCustomerModal(false);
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

  // api implementing function for saving customers

  const saveRepairs=async()=>{
    const {customer}=repair;
    if(!customer.trim()){
      toast.info("Please Fill the Missing Fields")
      return;


    }

      try{
        const response=await saveRepairAPI(repair)

        console.log(response.data)

         if(response.status==201){
          toast.success("Repair Added");
          setTimeout(2000);
           // Clear form fields
            setRepair({
            customer:"",
             technicianId:"",
            brand:"",
            model:"",
            description:"",
            cost:"",
            status:"",
            });

            // refresh customer list
            await getAllRepairs();

            // Close modal
            handleClose();
          }
        }
        catch(err){
          console.log("Error saving customer:", err);
          toast.warning("Unable to save customer. Please try again.");
        }

    }
   
   // getAllTechnicians -it will fetch the details from json server and displays it
        const getAllTechnicians=async()=>{
          try{
            const response=await getAllTechniciansAPI();
            setTechnicians(response.data);
            
            
          }
          catch(err){
            console.log("Error fetching customers:", err)
          }
        };

  // getAllRepairs -it will fetch the details from json server and displays it

  const getAllRepairs=async()=>{
    try{
      const response=await getAllRepairsAPI();
      setRepairs(response.data);
      
      
    }
    catch(err){
      console.log("Error fetching customers:", err)
    }
  };

  useEffect(()=>{
    getAllRepairs();
    getAllCustomers();
    getAllTechnicians();
  },[]);

// handles editing customer

 const handleEdit = (selectedRepair) => {
  setIsEditing(true);
  setSelectedRepairId(selectedRepair.id);
  setRepair({
     technicianId:selectedRepair.technicianId,
    customer:selectedRepair.customer,
    brand:selectedRepair.brand,
    model:selectedRepair.model,
    description:selectedRepair.description,
    cost:selectedRepair.cost,
    status:selectedRepair.status,
  });

  setShow(true);
};

// function that implements edit customer api

const updateRepair = async () => {
   const {customer}=repair;
    if(!customer.trim()){
      toast.info("Please Fill the Missing Fields")
      return;


    }

  try {
    const response = await editRepairAPI(selectedRepairId, repair);

    if (response.status === 200) {
      toast.success("Repair Updated Successfully");

      await getAllRepairs();

      setRepair({
             technicianId:"",
            customer:"",
            brand:"",
            model:"",
            description:"",
            cost:"",
            status:"",
      });

      setSelectedRepairId(null);
      setIsEditing(false);
      handleClose();
    }
  } catch (err) {
    console.log("Error updating repair:", err);
    toast.warning("Unable to update repair. Please try again.");
  }
};


 const deleteRepair = async (repair) => {
  if (window.confirm("Are you sure you want to delete this repair?")) {
    try {
      const response = await deleteRepairAPI(repair.id);

      if (response.status === 200) {
        toast.success("Repair deleted successfully");
        await getAllRepairs();
      }
    }
    catch (err) {
      console.log("Error deleting repair:", err);
      toast.warning("Unable to delete repair. Please try again.");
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
              <HiDeviceMobile size={26} />
            </div>

            <div>
              <h3 className="fw-bold mb-0">Repair Management</h3>
              <p className="text-muted mb-0">
               Track and manage all customer repair requests efficiently    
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
                  placeholder="&#x1F50D; Search repairs by brand or model..."
                  style={{ width: '350px' }} 
                />
              </div>

              <div>
                <Button variant="primary" onClick={handleShow}>+ Add Repair</Button>

                <Modal show={show} onHide={handleClose}>
                  <Modal.Header closeButton>
                    <div>
                      <Modal.Title>
                        {isEditing?"Edit Repair Details":"Add New Repair"}
                        
                        </Modal.Title>
                    </div>
                  </Modal.Header>
                  <Modal.Body>
                    <h6 className="mb-3">Customer Details</h6>

                     <Form.Group className="mb-3">
                      <Form.Select aria-label="Choose Existing Customer" value={repair.customer} onChange={(e)=>setRepair({...repair,customer:e.target.value})}>
                          <option value="">Select Customer</option>
                          {customers.map((client)=>(
                            <option key={client.id} value={client.id} >
                              {client.name} - {client.phone}
                            </option>
                          

                          ))}
                          
                      </Form.Select>
                      <p>Search and select a customer already registered in FixMate.</p>

                      <h6 className='text-center'>OR</h6>
                      <div className="d-flex justify-content-center align-items-center">
                                <Button variant="primary"  onClick={()=>setShowCustomerModal(true)}>+ Add Customer</Button>
                      </div>
               

                <Modal show={showCustomerModal} onHide={()=>setShowCustomerModal(false)}>
                  <Modal.Header closeButton>
                    <div>
                      <Modal.Title>
                        Add New Customer
                        
                        </Modal.Title>
                      <p className="text-muted mb-0">
                        Register customer details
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
                    <Button variant="secondary" onClick={()=>setShowCustomerModal(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={saveCustomers}>
                     Save Customer
                    </Button>
                  </Modal.Footer>
                </Modal>
                    </Form.Group>
                    
                    <h6 className="mb-3">Device Details</h6>

                     <Form.Group className="mb-3">
                      <Form.Select    value={repair.brand} onChange={(e)=>setRepair({...repair,brand:e.target.value})}aria-label="Phone Brand">
                          <option value="">Select Brand</option>
                          <option value="Samsung">Samsung</option>
                          <option value="Apple">Apple</option>
                          <option value="Realme">Realme</option>
                      </Form.Select>
                    </Form.Group>
                   

                    <Form.Group className="mb-3">
                      <Form.Label>Phone Model</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        placeholder="Enter phone model"
                        value={repair.model}
                        onChange={(e)=>setRepair({...repair,model:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Problem Description</Form.Label>
                      <Form.Control
                        as="textarea" rows={3}
                        placeholder="Describe the issue..."
                        value={repair.description}
                        onChange={(e)=>setRepair({...repair,description:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Select aria-label="Choose Existing Technician" value={repair.technicianId} onChange={(e)=>setRepair({...repair,technicianId:e.target.value})}>
                          <option value="">Select Technician</option>
                          {technicians.map((technician)=>(
                            <option key={technician.id} value={technician.id} >
                              {technician.name} - {technician.specialization}
                            </option>
                          

                          ))}
                          
                      </Form.Select>
                      <p>select a technician already registered in FixMate.</p>
                      </Form.Group>

                    <h6 className="mb-3">Repair Details</h6>
                    <Form.Group className="mb-3">
                      <Form.Label>Estimated Cost</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter amount"
                        value={repair.cost}
                        onChange={(e)=>setRepair({...repair,cost:e.target.value})}
                      />
                    </Form.Group>
                    <Form.Group className="mb-3">
                       <Form.Select value={repair.status} onChange={(e)=>setRepair({...repair,status:e.target.value})}
                       aria-label="Repair Status">

                            <option value="">Select Status</option>
                           <option value="Received"> Received</option>
                          <option value="Diagnosing">Diagnosing</option>
                          <option value="Waiting for Approval">Waiting for Approval</option>
                          <option value="Repairing">Repairing</option>
                          <option value="Completed">completed</option>
                          <option value="Delivered">Delivered</option>
                          
                          
                      </Form.Select>
                    </Form.Group>
                  </Modal.Body>
                  <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={isEditing?updateRepair:saveRepairs}>
                     {isEditing?"Save Changes":"Save Repair"} 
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
                    <th>Customer Name</th>
                    <th>Brand</th>
                    <th>Model</th>
                    <th>Description</th>
                    <th>Technician</th>
                    <th>Cost</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {/* conditional rendering */}
                  {currentRepairs.length===0?(
                   <tr>
                    <td colSpan="9" className='text-center py-5'>
                      <div className="mb-3">
                       <HiDeviceMobile size={40} className="text-secondary" />
                      </div>
                       <h5 className="text-muted">
                        {searchKey ? "No matching repairs found" : "No repairs yet"}
                        </h5>

                     <p className="text-muted mb-0">
                       Start by adding your first repair to FixMate.
                      </p>
                    </td>
                   </tr> 
                  ):(
                    currentRepairs.map((repair,index)=>(
                    <tr key={repair.id}>
                      <td>{firstIndexofCurrentPage +index+1}</td> 
                      <td>
                        {
                          customers.find(client=>String(client.id)==String(repair.customer))?.name||"Unknown"
                        }

                        {/* But repair.customer will now contain the customer's ID, not their name.

                        To display the actual name, find the matching customer: */}

                      </td>
                      <td>{repair.brand}</td> 
                      <td>{repair.model}</td>
                      <td>{repair.description}</td>
                      <td>
                        { technicians.find(item=>String(item.id)==String(repair.technicianId))?.name||"Not Assigned"}
                      </td>
                      <td>{repair.cost}</td>
                      <td><StatusBadge status={repair.status}/></td>
                      
                      <td>
                        {/* <Button variant="primary" className='me-3 text-light'><FaEye className='text-light'/>View</Button> */}
                        <Button variant="warning" size="sm" className='me-3 text-light ' onClick={() => handleEdit(repair)}
                       ><MdEdit className='text-light' />Edit</Button>

                        <Button variant="danger" size="sm" className='me-3 text-light' onClick={()=>deleteRepair(repair)} ><MdDelete className='text-light' />Delete</Button>
                      </td>
                    </tr>
                  )))}
                </tbody>
              </table>
              
            {/* Pagination */}
             {/* Pagination */}
                        <div className="d-flex align-items-center justify-content-between">
            
                          <span className="text-muted">
                            Showing {filteredRepairs.length === 0
                              ? 0
                              : firstIndexofCurrentPage + 1}
                            {" - "}
                            {Math.min(lastIndexOfCurrentPage, filteredRepairs.length)}
                            {" of "}
                            {filteredRepairs.length} repairs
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

export default Repairs
