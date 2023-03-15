import React, {useEffect, useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { MenuUnfoldOutlined, LogoutOutlined, MenuFoldOutlined, SearchOutlined } from '@ant-design/icons';
import { Layout, Badge, Input } from 'antd';
import styled from 'styled-components'
import {MdLocalHospital, MdNotifications} from 'react-icons/md'
import {UserOutlined  } from '@ant-design/icons';
import Dropdown from './shared/dropdown'
import {useLocation, Link} from 'react-router-dom'
import { motion } from "framer-motion"
import {LastWord} from './shared/lastpathword'
import Search from './shared/search'
import { useDebounce } from "use-debounce";
import{authenticateSelector} from '../api/authSlice'
import { leaveRequestSelector } from '../api/leaveRequest';
import {employeeSelector} from '../api/employee'




const { Header } = Layout;

export default function HeaderMenu({collapsed, click}) {
const  path = useLocation()
 
const {status_count,all_leave} = useSelector(leaveRequestSelector)
const {user} = useSelector(authenticateSelector)

// const [status_count,setStatus_count ] = useState(0)
const [notification,setNotification] = useState([])

 
console.log(status_count);

const handleNotification =()=>{
  console.log("cliecked notification")
  return(<span>Hello</span>)
}




    return (
      <HeaderMenuWrap>
      <Header className="site-layout-background" class="header">
      <div class="text">
      {collapsed ?
      <MenuUnfoldOutlined className="trigger" onClick={()=>click()}/>
       :<MenuFoldOutlined className="trigger" onClick={()=>click()}/>}  
        
       {LastWord(path.pathname.split('-').join(' ')) }
      </div>

       <div class="icon">
       <Link to = {`/dashboard/show-notification`}><Badge size="small" count={user?.notifications?.length} style={{marginTop:"-18px" ,marginRight:"8px"}}>
        <MdNotifications onClick={() => <Link></Link> } style = {{ fontSize:"28px", paddingRight:"8px", cursor:"pointer"}}  
                   className="text-brandColor text-3xl"/> 
          </Badge></Link>
        <Dropdown 
            username="admin"
            userIcon={<LogoutOutlined />}
            icon={<UserOutlined/>}/>
        </div>    
      </Header>
</HeaderMenuWrap>
  )
}

const HeaderMenuWrap = styled.div`
.n{

display:flex;
justify-content:flex-end;
padding:0.9rem ;
width:100%;

button{

  margin: auto;
}
}
.trigger {
font-size: 26px;
line-height: 64px;
padding: 2rem ;
cursor: pointer;
transition: color 0.3s;


}


.ant-badge-count{

top:25px;
}



#components-layout-demo-custom-trigger .trigger {
font-size: 18px;
padding: 0 24px;
cursor: pointer;
transition: color 0.3s;

}


.notification{

font-size:1.8rem;
padding: 1px;

}


`
