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
import { deleteTechnicianAPI, editTechnicianAPI, getAllTechniciansAPI, saveTechniciansAPI } from '../services/allApi'
import { toast } from 'react-toastify'
import StatusBadge from '../components/StatusBadge'



function Technicians() {
    
    
    
      // Stores all technician fetched from JSON Server
      const [technicians, setTechnicians] = useState([]);
    
      // Stores the details entered in the Add technician form
      const [technician,setTechnician]=useState({
        name:"",
        phone:"",
        email:"",
        specialization:"",
        availability:""
      })
    
      // for editing
      const [isEditing, setIsEditing] = useState(false);
      const [selectedTechnicianId, setSelectedTechnicianId] = useState(null);
    
      // for searching
      const[searchKey,setSearchKey]=useState("")
      // for searching 
      const filteredTechnicians=useMemo(()=>{
        return technicians.filter(item=>item.name.toLowerCase().includes(searchKey.toLowerCase())||item.phone.includes(searchKey)
      );
      },[technicians,searchKey]);
    
        // pagination
      const[currentPage,setCurrentPage]=useState(1)
      const rowsPerPage=4
      const lastIndexOfCurrentPage=currentPage*rowsPerPage;
      const firstIndexofCurrentPage=lastIndexOfCurrentPage-rowsPerPage
      const currentTechnicians=filteredTechnicians.slice(firstIndexofCurrentPage,lastIndexOfCurrentPage)
      const totalPages=Math.ceil(filteredTechnicians.length/rowsPerPage);
    
      // modal
      const [show, setShow] = useState(false);
      const handleClose = () => setShow(false);
      const handleShow = () => {
        setIsEditing(false);
        setTechnician({
         name:"",
        phone:"",
        email:"",
        specialization:"",
        availability:""
      });
        setShow(true);
      }
    
      // api implementing function for saving technicians
      const saveTechnicians=async()=>{
        const {name,phone,specialization,availability}=technician;
        if(!name.trim()||!phone.trim()|| !specialization ||!availability){
          toast.info("Please Fill the Missing Fields")
          return;
    
    
        }
    
          try{
            const response=await saveTechniciansAPI(technician)
    
            console.log(response.data)
    
             if(response.status==201){
              toast.success("Technician Added");
              setTimeout(2000);
               // Clear form fields
                setTechnician({
                  name:"",
                    phone:"",
                    email:"",
                    specialization:"",
                    availability:""
                });
    
                // refresh technician list
                await getAllTechnicians();
    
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
    
      useEffect(()=>{
        getAllTechnicians()
      },[]);
    // handles editing Technicians
     const handleEdit = (selectedTechnician) => {
      setIsEditing(true);
      setSelectedTechnicianId(selectedTechnician.id);
      setTechnician({
        name: selectedTechnician.name,
        phone: selectedTechnician.phone,
        email: selectedTechnician.email,
        specialization: selectedTechnician.specialization,
        availability:selectedTechnician.availability
      });
    
      setShow(true);
    };
    
    // function that implements edit technician api
    const updateTechnician = async () => {
      const { name, phone,specialization,availability } = technician;
    
       if(!name.trim()||!phone.trim()|| !specialization ||!availability){
        toast.info("Please fill the required fields");
        return;
      }
    
      try {
        const response = await editTechnicianAPI(selectedTechnicianId, technician);
    
        if (response.status === 200) {
          toast.success("Technician Updated Successfully");
    
          await getAllTechnicians();
    
         setTechnician({
         name:"",
        phone:"",
        email:"",
        specialization:"",
        availability:""
      });
    
          setSelectedTechnicianId(null);
          setIsEditing(false);
          handleClose();
        }
      } catch (err) {
        console.log("Error updating Technician:", err);
        toast.warning("Unable to update Technician. Please try again.");
      }
    };
    
    
     const deleteTechnician = async (technician) => {
      if (window.confirm("Are you sure you want to delete this Technician?")) {
        try {
          const response = await deleteTechnicianAPI(technician.id);
    
          if (response.status === 200) {
            toast.success("Technician deleted successfully");
            await getAllTechnicians();
          }
        }
        catch (err) {
          console.log("Error deleting technician:", err);
          toast.warning("Unable to delete technician. Please try again.");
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
              <h3 className="fw-bold mb-0">Technicians Management</h3>
              <p className="text-muted mb-0">
                Manage your repair technicians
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
                  placeholder="&#x1F50D; Search Technicians by name or phone..."
                  style={{ width: '350px' }} 
                />
              </div>

              <div>
                <Button variant="primary" onClick={handleShow}>+ Add Technician</Button>

                <Modal show={show} onHide={handleClose}>
                  <Modal.Header closeButton>
                    <div>
                      <Modal.Title>
                        {isEditing?"Edit Technician":"Add New Technician"}
                        
                        </Modal.Title>
                      <p className="text-muted mb-0">
                        {isEditing? "Update Technician details":"Register Technician details"}
                      </p>
                    </div>
                  </Modal.Header>
                  <Modal.Body>
                    <h6 className="mb-3">Technician Information</h6>

                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        value={technician.name}
                        placeholder="Enter technician name"
                        onChange={(e)=>setTechnician({...technician,name:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control
                        required
                        type="tel"
                        placeholder="Enter phone number"
                        value={technician.phone}
                        onChange={(e)=>setTechnician({...technician,phone:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter email address"
                        value={technician.email}
                        onChange={(e)=>setTechnician({...technician,email:e.target.value})}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                     <Form.Select
                      value={technician.specialization}
                      onChange={(e) => setTechnician({
                        ...technician,
                        specialization: e.target.value
                      })}
                    >
                      <option value="">Select Specialization</option>
                      <option value="Hardware Repair">Hardware Repair</option>
                      <option value="Display / Screen Repair">Display / Screen Repair</option>
                      <option value="Battery Replacement">Battery Replacement</option>
                      <option value="Charging Port Repair">Charging Port Repair</option>
                      <option value="Software Troubleshooting">Software Troubleshooting</option>
                      <option value="Water Damage Repair">Water Damage Repair</option>
                      <option value="Motherboard Repair">Motherboard Repair</option>
                      <option value="General Technician">General Technician</option>
                    </Form.Select>
                    </Form.Group>
                    <Form.Group className="mb-3">
                     <Form.Select
                      value={technician.availability}
                      onChange={(e) => setTechnician({
                        ...technician,
                        availability: e.target.value
                      })}
                    >
                      <option value="">Select Availability</option>
                      <option value="Available">Available</option>
                      <option value="Busy">Busy</option>
                      <option value="Unavailable">Unavailable</option>
                    </Form.Select>
                    </Form.Group>
                  </Modal.Body>
                  <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={isEditing?updateTechnician:saveTechnicians}>
                     {isEditing?"Save Changes":"Save Technician"} 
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
                    <th>Specialization</th>
                    <th>Availability</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {/* conditional rendering */}
                  {currentTechnicians.length===0?(
                   <tr>
                    <td colSpan="7" className='text-center py-5'>
                      <div className="mb-3">
                       <BsFillPeopleFill size={40} className="text-secondary" />
                      </div>
                       <h5 className="text-muted">
                        {searchKey ? "No matching Technicians found" : "No technicians yet"}
                        </h5>

                     <p className="text-muted mb-0">
                       Start by adding your first technician to FixMate.
                      </p>
                    </td>
                   </tr> 
                  ):(
                    currentTechnicians.map((technician,index)=>(
                    <tr key={technician.id}>
                      <td>{firstIndexofCurrentPage +index+1}</td>
                      <td>{technician.name}</td>
                      <td>{technician.phone}</td> 
                      <td>{technician.email}</td>
                      <td>{technician.specialization}</td>
                      <td>{
                      <StatusBadge status={ technician.availability}/>
                      }
                      </td>
                      <td>
                        {/* <Button variant="primary" className='me-3 text-light'><FaEye className='text-light'/>View</Button> */}
                        <Button variant="warning" size="sm" className='me-3 text-light ' onClick={() => handleEdit(technician)}
                       ><MdEdit className='text-light' />Edit</Button>

                        <Button variant="danger" size="sm" className='me-3 text-light' onClick={()=>deleteTechnician(technician)} ><MdDelete className='text-light' />Delete</Button>
                      </td>
                    </tr>
                  )))}
                </tbody>
              </table>
              
            {/* Pagination */}
             {/* Pagination */}
                        <div className="d-flex align-items-center justify-content-between">
            
                          <span className="text-muted">
                            Showing {filteredTechnicians.length === 0
                              ? 0
                              : firstIndexofCurrentPage + 1}
                            {" - "}
                            {Math.min(lastIndexOfCurrentPage, filteredTechnicians.length)}
                            {" of "}
                            {filteredTechnicians.length} technicians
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

export default Technicians
