import React from 'react';
import './App.less'
import { BrowserRouter as Router, Route } from 'react-router-dom';
import Dashboard from './components'
import PrivateVendorRoute from './components/auth/privateRoute'
import { Button } from 'antd';
import Login from './components/auth/login 31Oct'
import employee from './api/employee';

function App() {

  return (  
  
  <Router>
    <main className="App">

   <PrivateVendorRoute path="/dashboard" component={Dashboard} />
   <Route path="/" component={Login} exact/>
   
  
     </main>
    </Router>
  );
}

export default App;
