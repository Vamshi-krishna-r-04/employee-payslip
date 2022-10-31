

const  keyUri = {

    // BACKEND_URI:'https://sea-turtle-app-eg2ub.ondigitalocean.app/api'
    //localhost url:'http://localhost:5000/api'

    // BACKEND_URI:'http://localhost:5000/api'
    BACKEND_URI:'https://sea-turtle-app-eg2ub.ondigitalocean.app/api'

}

let token = localStorage.getItem('token')
const config = {
    headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
    }
  };

export  {keyUri, config }