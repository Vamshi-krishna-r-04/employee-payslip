import React,  {useEffect, useState} from 'react'
import styled from 'styled-components'
import {useDispatch, useSelector} from 'react-redux'
import {useParams} from 'react-router-dom'
import { Form, Input, Button, DatePicker, Upload, InputNumber, Switch  } from 'antd';
import {updateLeave} from '../../../api/leaveRequest'
import { UploadOutlined } from '@ant-design/icons';
import {authenticateSelector} from '../../../api/authSlice'
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons';
import { Select } from 'antd';
import moment from 'moment';
import io from 'socket.io-client'
import TextArea from 'antd/lib/input/TextArea';

const layout = {
    labelCol: { span: 5 },
    wrapperCol: { span: 10 },
  };
  


const ENDPOINT = "http://localhost:5000"
let socket = io(ENDPOINT)
export default function ShowLeave({current_leave}) {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false) 
    const {  user} = useSelector(authenticateSelector)
   
    const [approve,setApproove] = useState(false)
    const [reject , setReject] = useState(false)    
    const dispatch = useDispatch()
    const {id} = useParams()
    const [notification,setNotification] = useState([])


    
    useEffect(()=>{
      console.log(current_leave.reason);

    form.setFieldsValue({
        employee: current_leave?.employee?.full_name,
        division:current_leave?.division,
        nature_of_leave: current_leave?.nature_of_leave,
        date_from: moment(current_leave?.date_from),
        date_to: moment(current_leave?.date_to),
        reason: current_leave?.reason
        // DOJ:current_employee && moment(current_employee.DOJ).format('DD/MM/YYYY'),       
        });

        

  }, [current_leave]) 

  const onFinish = (values) => {
  if(values.comments === '')
     prompt("Please enter your comments")
  if(approve){
     
    
    const leavedata = {
      aproove : true,
      created:false,
      comments:values.comments,
      
      
    }
    dispatch(updateLeave(current_leave._id, leavedata))
    // alert(notification)
  }
    if(reject){
 
      const leavedata = {
        aproove : false,
        created:false,
        comments:values.comments,
        

      }
      dispatch(updateLeave(current_leave._id, leavedata))
    }  
    console.log("Inside show finish",values.comments);             
    form.resetFields()
           
};
        

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

 
  
  return (
    <EditLeaveWrap className="container ">

         <Form
  // {...layout}
  form={form}

  name="basic"
  initialValues={{ remember: false }}
  onFinish={onFinish}
  onFinishFailed={onFinishFailed}
>

<div className="grid grid-cols-2 gap-5">
<div>       
<h1>Leave From:{moment(current_leave.date_from).format("DD-MM-YYYY")}</h1>
<h1>Leave till:{moment(current_leave.date_to).format("DD-MM-YYYY")}</h1>
<h1>Number of Days:{moment(current_leave.date_to).format("DD") - moment(current_leave.date_from).format("DD")+1}</h1>
<h1 className = " text-red-400">Reason:{current_leave.reason}</h1>

        <Form.Item
          label="Comments"
          name="comments"
          rules={[{ required: true, message: 'Please input your Comments' }]}>
          
          <TextArea  placeholder='please add your comment here..' />

          </Form.Item>        

        <Form.Item wrapperCol={{ span: 30, offset: 6}}>
                <div style={{marginLeft:'30px',padding:'5px',display:'inline-block'}}>
                <Button  type="default" htmlType="submit" onClick={(e)=>current_leave.comments !== ''?setReject(true):""}>Reject</Button>
                </div>
                <Button  type="primary" htmlType="submit" onClick={(e)=>current_leave.comments !== ''?setApproove(true):""}>Approove</Button>
        </Form.Item>
        

        </div>
        </div>
</Form>


    </EditLeaveWrap>
  )
  }
const EditLeaveWrap = styled.div`

.multidelete{
  position:absolute;
  top:9%;
  left:14.25%;
  transform:translate(-50%, -50%);
  width:84.5%;
  height:3.5rem;
  background-color:#F1F6F9;
  font-size:1rem;
}
@media(max-width:1550px) {
  .multidelete{
    top:11%;
    width:79%;
    left:19.25%; 
   }
}
@media(max-width:1450px) {
  .multidelete{
    top:11%;
    width:75%;
    left:19.25%;
   }
}
@media(max-width:1750px) {
  .multidelete{
    top:10%;
    width:81.9%;
    left:16.6%;
   }
}
` 