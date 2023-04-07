import React, {useEffect, useState} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { Tabs, Button, Input } from 'antd';
import {PlusOutlined, SearchOutlined} from '@ant-design/icons'
import ModalForm from '../../shared/modal'
import Loader from '../../shared/loader'
import EmployeeTable from './datatable'
import CreateEmployee from './createemployee'
import EditEmployee from './editemployee';
import {fetchAllEmployee,employeeSelector} from '../../../api/employee'
import {authenticateSelector} from '../../../api/authSlice'
import axios from 'axios'
import {keyUri} from '../../../key'
import {Link} from 'react-router-dom'


const { Search } = Input;


export default function EmployeeIndex() {

  const dispatch = useDispatch()
  const { loading ,all_employee} = useSelector(employeeSelector)
  const {user} = useSelector(authenticateSelector)
  const { employee_id } = useSelector(authenticateSelector) 
  const [employeeAddVisible, SetEmployeeAddVisible] = useState(false)
  // const [searchvalue, setSearchvalue] = useState('')

console.log(user);

  useEffect(()=>{
    

 dispatch(fetchAllEmployee({...user}))
    
    
     }, [dispatch])


  const handleCancel = () => {
    SetEmployeeAddVisible(false)
  };


  // const onSearch = e => {
  //   const searchvalue = e.target.value
  //   setSearchvalue(searchvalue)

  //   return  axios.get(keyUri.BACKEND_URI + `/all-department/${employee_id}?search=${searchvalue}`).then((data=>{
  //       setDepartments(data.data)
  //       }))

  // }

     return (
      <div>
         

      <div className="pt-5 ">
          <div className="flex pr-1 mb-2 items-center justify-between">    
           
            <Link to="/dashboard/createemployee"><Button onClick={()=><Link></Link>} type="primary" icon={<PlusOutlined />}>
                    Add Employee </Button></Link>
            
{/*   <Input
                        placeholder="Search "
                        allowClear
                        enterButton="Search"
                        size="middle"
                        onChange={onSearch}
                        style={{ width: 300 }}
                        prefix={<SearchOutlined />}
                        className="shadow"
                        /> */}
    
                </div>
                    {
                        loading ? <Loader/> :  <EmployeeTable data={all_employee}/>
                    }
                  
           
                  <ModalForm 
                    isVisible={employeeAddVisible} 
                    title="CREATE EMPLOYEE"
                    footer={false}
                    className=""
                    width="60%"
                    cancel={()=>SetEmployeeAddVisible(!employeeAddVisible)}>
                      
                      <CreateEmployee cancel={()=>SetEmployeeAddVisible(!employeeAddVisible)}/>
                     
                      
                      </ModalForm>






                </div>
     
      </div>
  )
}




