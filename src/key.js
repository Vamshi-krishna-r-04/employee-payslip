

const  keyUri = {

    // BACKEND_URI:'https://sea-turtle-app-eg2ub.ondigitalocean.app/api'
    //localhost url:'http://localhost:5000/api'

    // BACKEND_URI:'http://localhost:5000/api',

    // SOCKET_URI:"http://localhost:5000",

    
    SOCKET_URI:"https://dolphin-app-6sx5s.ondigitalocean.app",
    BACKEND_URI:'https://dolphin-app-6sx5s.ondigitalocean.app/api'

}

let token = localStorage.getItem('token')
const config = {
    headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
    }
  };

export  {keyUri, config }