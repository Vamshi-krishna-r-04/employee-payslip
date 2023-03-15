import React, { useEffect, useState } from 'react'
import {useDispatch,useSelector} from 'react-redux'
import  {Table,Space,Select} from 'antd'
import { Link, useHistory } from 'react-router-dom'
  import { fetchAllProject,projectSelector } from '../../../api/project'
import axios from 'axios'
import { keyUri, config } from '../../../key'
import { authenticateSelector } from '../../../api/authSlice'
import { BugTrackerSelector, fetchAllBugTracker } from '../../../api/bugTracker'
import ModalForm from '../../shared/modal'
import UpdateStatus from './updateStatus'



function Datatable({data}) {


    const dispatch = useDispatch()
    const history = useHistory()
    const {all_projects} = useSelector(projectSelector)
    const {all_bugTracker} = useSelector(BugTrackerSelector)
    const [filter,setFilter] = useState(null)
    const [page,setPage] = useState(1)

    const [statusVisible,setStatusVisible] = useState(false)
    const [id,setId] = useState(null)
    const {  user} = useSelector(authenticateSelector)

    console.log(all_bugTracker)
    useEffect(()=>{
        dispatch(fetchAllBugTracker())
    },[])

    const filterProject = (value)=>{
         console.log(value)
        axios.get(keyUri.BACKEND_URI +`/bugTracker/${user?._id}?project=${value}`).then(({data})=>{
        setFilter(data) 
        console.log(filter)
        })
    }

    const Setstatus = (event,value)=>{
        event.preventDefault()
        console.log(value)
        setId(value?._id)   
        value?.bug_status == 're-test' || value?.bug_status == 'completed' ?
          setStatusVisible(false):setStatusVisible(true) 
    }

    const cancel = (e) =>{
        return null
      }
    const columns = [
        {
            title:'Defect ID',
            key: 'defect_id',
            render: text => <p>{text.defect_id}</p>
       },
       {
          title:'Type',
          key:'bug_type',
          render: text => <p className="m-0">{text.issue_type}</p>
       },
       {
            title:'Issue Description',
            key:'issue_description',
            render: text => <p className="m-0">{text.issue_description}</p>
       },
       {
            title:'Priority',
            key:'bug_priority',
            render: text => <p className="m-0">{text.bug_priority}</p>
       },
        {
            title:'Status',
            key:'bug_status',
             render: text => <p className="m-0">{text?.bug_status}</p>
            
        },
        {
            title:'Remarks',
            key:'bug_remarks',
             render: text => <p className="m-0">{text?.bug_remarks}</p>
            
        },
        // {
        //     title:'Action',
        //     key:'action',
        //     render: (id) => (
        //         <Space size="middle">
                  
        //         <h5 className="text-secondary" >
        //         <Link to={`/dashboard/edit-issues/${id._id}`} >
    
        //           <FaRegEdit onClick={(e)=>console.log("edit") }className=" bg-color-red text-secondary"  /> 
        //            </Link>             
                  
        //           </h5>
        //       <h5 className="text-danger">
        //           <DeleteConfirm  confirm={(e)=>console.log("delete")} title="employee" cancel={cancel} >
        //               <FaRegTrashAlt style={{cursor:"pointer",color:"#e43d3d"}} />
        //           </DeleteConfirm>
        //       </h5>
        //       </Space>
        //       ),
            
        // },

    ]
  return (
    <div>
       <Select style={{maxWidth:'90%'}} placeholder= "Select Project Name" onChange={filterProject} >
                        {
                            all_bugTracker?.map((item)=>{
                                console.log(item)
                                if(item?.employee_assigned_to._id == user?._id){

                                    return <option key = {item?._id} value = {item._id}>{item?.project?.project_name}</option>
                                }
                            })
                        }
                    </Select>
    <Table rowKey={record => record._id}
            rowClassName={record => record?.status != 'fixed' && "disabled-row"}
           pagination={{
                   onChange(current) {
                   setPage(current);
                 }
            }}
            onRow={(record, rowIndex) => {
                return {
                    onClick: event =>Setstatus(event,record) }  // click row
                  
                //   onClick: event => {  history.push(`/admin/campus/${record._id}`) } , // click row
                
              }
            }
           columns= {columns}
           dataSource = {filter?filter:data }bordered 
           > 
    </Table>
    { 
        <ModalForm 
        isVisible={statusVisible} 
        title="Update Status"
        footer={false}
        className=""
        width="30%"
        cancel={()=>setStatusVisible(!statusVisible)}>
          {
             
          <UpdateStatus id = {id} cancel={()=>setStatusVisible(!statusVisible)}/>
          }


          
          </ModalForm>
    }
    </div>
     )
}

export default Datatable