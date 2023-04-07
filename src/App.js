import React from 'react';
import './App.less'
import { BrowserRouter as Router, Route } from 'react-router-dom';
import Dashboard from './components'
import PrivateVendorRoute from './components/auth/privateRoute'
import { Button } from 'antd';
import NewPassword from './components/auth/newPaassword';
import Login from './components/auth/login 31Oct'
import employee from './api/employee';

function App() {

  return (  
  
  <Router>
 

   <PrivateVendorRoute path="/dashboard" component={Dashboard} />
   <Route path="/" component={Login} exact/>
   <Route path = "/newPassword/:id" component={NewPassword }/>

   
  
 
    </Router>
  );
}

export default App;
