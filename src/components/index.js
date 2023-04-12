import React, {useState, useEffect} from 'react'
import { Layout, Affix } from 'antd';
import styled from 'styled-components'
import SideBar from './sidebar'
import Header from './header'
import {  Route, Switch, useRouteMatch } from 'react-router-dom';
import Loader from '../components/shared/loader'
import {fetchEmpProfile, authenticateSelector} from '../api/authSlice'
import Payslip from './pages/payslip';
import {useDispatch, useSelector} from 'react-redux';
import Todolist from './pages/todolist';
import EmpProfile from './pages/empProfile';
import Home from './pages/home/index'
import Leave from './pages/leave'
import BugTracker from './pages/bugtracker/index'
import io from 'socket.io-client'
import {AnimatePresence} from 'framer-motion'
import {notification} from 'antd'
import socket from '../socket'
import ShowNotification from './shared/showNotifcation'

 

const {  Content} = Layout;
 

export default function EmployeeHomePage({history, location}) {
    let { path } = useRouteMatch();
    
    const [collapsed, setCollapsed] = useState(false)
    const [msg,setmsg] = useState([]) 

     

    const dispatch = useDispatch()
    const {loading, token,  user} = useSelector(authenticateSelector)
   

    const openNotification = (data) => {

      const args = {
        message: data.msg,
        duration: 0,
        btn:<a href={`/dashboard/leaverequest`}>View</a>
      };
      notification.success(args);
    };


useEffect(()=>{

    
        dispatch(fetchEmpProfile(token))
        
        socket.on("employee",(data)=>{
          console.log(data)
          setmsg(data.leave)
          console.log("the array is ",msg)
        openNotification(data)
  
          
        })
}, [])

 


    const  toggle = () => {

        setCollapsed(!collapsed)

      
      };

      const changeTheme = () =>{

        return false
    
    }
 

 

    return (
      <> {

  loading? <Loader/> : <AdminWrap >
        <Layout>
        <Affix offsetTop={0} onChange={affixed => console.log(affixed)}>
     <SideBar collapsed={collapsed} color={false}  click={changeTheme}/>
     </Affix>

        <Layout className="site-layout">
        
        <Header click={toggle} collapsed={collapsed}/>
        


 
        <Content
      className="site-layout-background"
      style={{
        margin: '24px 16px',
        padding: 24,
        minHeight: 1000,
      }}
    >
          <AnimatePresence exitBeforeEnter initial={false} >

        
        <Switch location={location} key={location.pathname}>
 
<Route  exact path={`${path}/home`}  component={Home} />
 <Route  exact path={`${path}/payslip`}  component={Payslip} />
<Route exact path ={`${path}/todolist`} component = {Todolist}/>
<Route exact path ={`${path}/userprofile`} component ={EmpProfile}/>
<Route exact path ={`${path}/leaverequest`} component ={Leave}/>
 <Route exact path = {`${path}/show-notification`} component = {ShowNotification}/>
<Route exact path = {`${path}/bug-tracker`} component = {BugTracker}/>




 
</Switch>
 </AnimatePresence>
          </Content> 
        </Layout>
      </Layout>
    </AdminWrap>
     
      }
       </>
    )
}


const AdminWrap = styled.div`

.ant-layout {
.ant-layout-sider{
    height: 100vh;
    background:${props => !props.color ? "#001529" : "#FFFFFF"};
}
}

.logo {
height: 32px;
background: rgba(255, 255, 255, 0.2);
margin: 32px;



}
#components-layout-demo-custom-trigger .logo {
height: 32px;

margin: 16px;
}
.site-layout .site-layout-background {
background: #fff;
}
`