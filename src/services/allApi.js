import apiService from "../api/apiService";

// saveCustomerAPI-called by customer page when customer details are submitted.

export const saveCustomerAPI=async(customers)=>{
    return await apiService('POST','/customers',customers)
}
// getAllCustomersAPI - called when Customers page loads
export const getAllCustomersAPI=async()=>{
    return await apiService('GET','/customers',{})
}
