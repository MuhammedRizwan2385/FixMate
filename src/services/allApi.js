import apiService from "../api/apiService";

// saveCustomerAPI-called by customer page when customer details are submitted.

export const saveCustomerAPI=async(customers)=>{
    return await apiService('POST','/customers',customers)
}
// getAllCustomersAPI - called when Customers page loads
export const getAllCustomersAPI=async()=>{
    return await apiService('GET','/customers',{})
}

// Update an existing customer
export const editCustomerAPI = async (customerId, customerDetails) => {
    return await apiService('PUT', `/customers/${customerId}`, customerDetails);
};

// delete an existing customer

export const deleteCustomerAPI=async(customerId)=>{
    return await apiService('DELETE',`/customers/${customerId}`);
};






// saveRepairAPI-called by repair page when repair details are submitted.

export const saveRepairAPI=async(repairs)=>{
    return await apiService('POST','/repairs',repairs)
}
// getAllRepairsAPI - called when repair page loads
export const getAllRepairsAPI=async()=>{
    return await apiService('GET','/repairs',{})
}

// editRepairAPI -Update an existing repair details
export const editRepairAPI = async (repairId, repairDetails) => {
    return await apiService('PUT', `/repairs/${repairId}`, repairDetails);
};

// deleteRepairAPI-delete an existing repair details

export const deleteRepairAPI=async(repairId)=>{
    return await apiService('DELETE',`/repairs/${repairId}`);
};


// Technician api functions

// saveTechnicianAPI-called by technician page when technician details are submitted.

export const saveTechniciansAPI=async(technicians)=>{
    return await apiService('POST','/technicians',technicians)
}
// getAllTechniciansAPI - called when technician page loads
export const getAllTechniciansAPI=async()=>{
    return await apiService('GET','/technicians',{})
}

// editTechnicianAPI -Update an existing technician details
export const editTechnicianAPI = async (technicianId, technicianDetails) => {
    return await apiService('PUT', `/technicians/${technicianId}`, technicianDetails);
};

// deleteTechnicianAPI-delete an existing technician details

export const deleteTechnicianAPI=async(technicianId)=>{
    return await apiService('DELETE',`/technicians/${technicianId}`);
};



// Payment API functions

// Save a new payment
export const savePaymentAPI = async (payment) => {
  return await apiService('POST', '/payments', payment);
};

// Get all payments
export const getAllPaymentsAPI = async () => {
  return await apiService('GET', '/payments', {});
};

// Update an existing payment
export const editPaymentAPI = async (paymentId, paymentDetails) => {
  return await apiService('PUT', `/payments/${paymentId}`, paymentDetails);
};

// Delete a payment
export const deletePaymentAPI = async (paymentId) => {
  return await apiService('DELETE', `/payments/${paymentId}`);
};