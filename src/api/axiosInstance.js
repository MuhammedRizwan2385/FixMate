import axios from "axios";

const axiosInstance=axios.create({
    baseURL:"https://fixmate-server-ntkz.onrender.com/",
    timeout:60000,
})


// Global error handling
axiosInstance.interceptors.response.use(
  (response) => {
    console.log("Response Received");
    return response;
  },

  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        console.log("Unauthorised Access - Redirect to login page");
      }
      else if (status === 404) {
        console.log("API Not Found");
      }
      else if (status === 500) {
        console.log("Something went wrong. Try again later!");
      }
      else {
        console.log("Server Error:", status);
      }
    }
    else if (error.request) {
      console.log("No response from server");
    }
    else {
      console.log("Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance