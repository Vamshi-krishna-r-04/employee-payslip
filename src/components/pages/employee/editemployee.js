import React,  {useEffect, useState} from 'react'
import styled from 'styled-components'
import {useDispatch, useSelector} from 'react-redux'
import {useParams} from 'react-router-dom'
import { Form, Input, Button, DatePicker, Upload, InputNumber, Switch ,Tabs,Select } from 'antd';
import {updateEmployee, fetchOneEmployee, employeeSelector} from '../../../api/employee'
import { UploadOutlined } from '@ant-design/icons';
import {authenticateSelector} from '../../../api/authSlice'
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons';
 
import moment from 'moment';
import CreateEmployee from './createemployee';

const { Option } = Select;
const layout = {
  labelCol: { span: 8},
  wrapperCol: { span: 16 },
};
 
  
  
export default function EditEmployee({current_employee}) {
  const [tab, setTab] = useState("employee");  
  const [experienceAddVisible, SetexperienceAddVisible] = useState(false)

    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false)
    
    // const {current_employee} = useSelector(employeeSelector)
    console.log(current_employee);
    
    const dispatch = useDispatch()
    
    
    const {id} = useParams()

    
  const changeTab =(key)=>{
    setTab(key)
    console.log(tab)
  }


     

    useEffect(()=>{
  
      form.setFieldsValue({
        first_name: current_employee?.employee?.first_name,
        last_name: current_employee?.employee?.last_name,
        dob: moment(current_employee?.employee?.dob),
        gender: current_employee?.employee?.gender,
        nationality: current_employee?.employee?.nationality,
        phone_number: current_employee?.employee?.phone_number,
        personal_email: current_employee?.employee?.personal_email,
        present_address: current_employee?.employee?.present_address,
        work_location: current_employee?.employee?.work_location,
        doj: moment(current_employee?.employee?.doj),
        acceptance_date: moment(current_employee?.employee?.acceptance_date),
        division: current_employee?.employee?.division,
        designation: current_employee?.employee?.designation,
        emp_id: current_employee?.employee?.emp_id,
        office_email: current_employee?.employee?.office_email,
        permanent_address: current_employee?.employee?.permanent_address,
        p_city:current_employee?.employee?.p_city,
        p_state:current_employee?.employee?.p_state,
        p_pincode:current_employee?.employee?.p_pincode,


        email:current_employee?.employee?.office_email,
        password: current_employee?.password,

        full_name:current_employee?.personal?.full_name,
        father_name: current_employee?.personal?.father_name,
        mother_name: current_employee?.personal?.mother_name,
        city: current_employee?.personal?.city,
        pincode: current_employee?.personal?.pincode,
        state: current_employee?.personal?.state,
        marital_status: current_employee?.personal?.marital_status,
        father_occupation: current_employee?.personal?.father_occupation,
        birth_place:current_employee?.personal?.birth_place,


        company_name:current_employee?.experience?.company_name,
        company_department:current_employee?.experience?.company_department,
        company_designation:current_employee?.experience?.company_designation,
        company_experience:current_employee?.experience?.company_experience,
        work_location:current_employee?.experience?.work_location,
        work_from:moment(current_employee?.experience?.work_from),
        work_to:moment(current_employee?.experience?.work_to),


        hs_institute_name:current_employee?.education?.high_school?.hs_institute_name,
        hs_board_name:current_employee?.education?.high_school?.hs_board_name,
        hs_from:moment(current_employee?.education?.high_school?.hs_from),
        hs_to:moment(current_employee?.education?.high_school?.hs_to),
        hs_percentage:current_employee?.education?.high_school?.hs_percentage,
        i_institute_name:current_employee?.education?.intermediate?.i_institute_name,
        i_board_name:current_employee?.education?.intermediate?.i_board_name,
        i_specialisation:current_employee?.education?.intermediate?.i_specialisation,
        i_from:moment(current_employee?.education?.intermediate?.i_from),
        i_to:moment(current_employee?.education?.intermediate?.i_to),
        i_percentage:current_employee?.education?.intermediate?.i_percentage,
        b_institute_name:current_employee?.education?.bachelors?.b_institute_name,
        b_board_name:current_employee?.education?.bachelors?.b_board_name,
        b_specialisation:current_employee?.education?.bachelors?.b_specialisation,
        b_from:moment(current_employee?.education?.bachelors?.b_from),
        b_to:moment(current_employee?.education?.bachelors?.b_to),
        b_percentage:current_employee?.education?.bachelors?.b_percentage,

        bank_name:current_employee?.bank?.bank_name,
        branch_name:current_employee?.bank?.branch_name,
        account_number:current_employee?.bank?.account_number,
        IFSC_code:current_employee?.bank?.IFSC_code,
        adhaar_number:current_employee?.bank?.adhaar_number,
        pancard:current_employee?.bank?.pancard,


        

        basic:current_employee?.salary?.basic,
        da:current_employee?.salary?.da,
        hra:current_employee?.salary?.hra,
        conveyance:current_employee?.salary?.conveyance,
        professional_tax:current_employee?.salary?.professional_tax, 


        





        // DOJ:current_employee && moment(current_employee.DOJ).format('DD/MM/YYYY'),

        
        });

        

  }, [current_employee])

    const onFinish = (values) => {
      let myrole="employee"
  
        const employeedata = {
          employee:{

               first_name:values.first_name,
               last_name:values.last_name,
               dob:values.dob,
               gender:values.gender,
               nationality:values.nationality,
               phone_number:values.phone_number,
               personal_email:values.personal_email,
               present_address:values.present_address,
               work_location:values.work_location,
               doj:values.doj,
               acceptance_date:values.acceptance_date,
               division:values.division,
               designation:values.designation,
               emp_id:values.emp_id,
               office_email:values.office_email,
               permanent_address:values.permanent_address,
               p_city:values.p_city,
               p_pincode:values.p_pincode,
               p_state:values.p_state,
          },
         

               email:values.office_email,
               password:values.password,
     
          personal:{

               full_name:values.first_name+" "+values.last_name,
               father_name:values.father_name,
               mother_name:values.mother_name,
               marital_status:values.marital_status,
               father_occupation:values.father_occupation,
               birth_place:values.birth_place,
               city:values.p_city,
               pincode:values.pincode,
               state:values.state, 
          },
          education:{
               high_school:{
                    hs_institute_name:values.hs_institute_name,
                    hs_board_name:values.hs_board_name,
                    hs_from:values.hs_from,
                    hs_to:values.hs_to,
                    hs_percentage:values.hs_percentage,
                    
               },
               intermediate:{
                    i_institute_name:values.i_institute_name,
                    i_board_name:values.i_board_name,
                    i_specialisation:values.i_specialisation,
                    i_from:values.i_from,
                    i_to:values.i_to,
                    i_percentage:values.i_percentage,

               },
               bachelors:{
                    b_institute_name:values.b_institute_name,
                    b_board_name:values.b_board_name,
                    b_specialisation:values.b_specialisation,
                    b_from:values.b_from,
                    b_to:values.b_to,
                    b_percentage:values.b_percentage,

               },

          },
          experience:{

               company_name:values.company_name,
               company_department:values.company_department,
               company_designation:values.company_designation,
               company_experience:values.company_experience,
               work_location:values.work_location,
               work_from:values.work_from,
               work_to:values.work_to,
          },
          bank:{
               bank_name:values.bank_name,
               branch_name:values.branch_name,
               account_number:values.account_number,
               IFSC_code:values.IFSC_code,
               adhaar_number:values.adhaar_number,
               pancard:values.pancard,

          },
          salary:{
               basic:values.basic,
               da:values.da,
               hra:values.hra,
               conveyance:values.conveyance,
               professional_tax:values.professional_tax, 

          }                

           
        }
        
      
   dispatch(updateEmployee(current_employee._id,employeedata))
   form.resetFields()
  
  };
  

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  
  return (
    <EditEmployeeWrap className="container ">

         <Form
//   {...layout}
  form={form}

  name="basic"
  initialValues={{ remember: true }}
  onFinish={onFinish}
  onFinishFailed={onFinishFailed}
>

<div className="">
<div>       

               <Tabs activeKey={tab}>
                  <Tabs.TabPane tab="Employee" key="employee" >  
                  <Form.Item
                      label="First Name"
                      name="first_name"
                      rules={[{ required: true, message: 'Please input first Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Last Name"
                      name="last_name"
                      rules={[{ required: true, message: 'Please input last Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Date of Birth"
                      name="dob"
                      rules={[{ required: true, message: 'Please input date of birth' }]}>
                      <DatePicker picker="date" /> 
                 </Form.Item>
                 <Form.Item
                      label="Gender"
                      name="gender"
                      rules={[{ required: true, message: 'Please input gender' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Nationality"
                      name="nationality"
                      rules={[{ required: true, message: 'Please input nationality' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Phone Number"
                      name="phone_number"
                      rules={[{ required: true, message: 'Please input phone_number' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Personal Email"
                      name="personal_email"
                      rules={[{ required: true, message: 'Please input personal_email' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Present Address"
                      name="present_address"
                      rules={[{ required: true, message: 'Please input present_address' }]}>
                  <Input/>
                 </Form.Item>      
                 <Form.Item
                      label="Work Location"
                      name="work_location"
                      rules={[{ required: true, message: 'Please input present_address' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Joining Date"
                      name="doj"
                      rules={[{ required: true, message: 'Please input present_address' }]}>
                      <DatePicker picker="date" /> 
                 </Form.Item>
                 <Form.Item
                      label="Offer Acceptance Date"
                      name="acceptance_date"
                      rules={[{ required: true, message: 'Please input Offer Acceptance Date' }]}>
                      <DatePicker picker="date" /> 
                 </Form.Item>
                 <Form.Item
                      label="Division"
                      name="division"
                      rules={[{ required: true, message: 'Please input division' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Designation"
                      name="designation"
                      rules={[{ required: true, message: 'Please input designation' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Employee ID"
                      name="emp_id"
                      rules={[{ required: true, message: 'Please input emp_id' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Office Email"
                      name="office_email"
                      rules={[{ required: true, message: 'Please input office_email' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Permanent Address"
                      name="permanent_address"
                      rules={[{ required: true, message: 'Please input Permanent Address' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="City"
                      name="p_city"
                      rules={[{ required: true, message: 'Please input Permanent Address' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="pincode"
                      name="p_pincode"
                      rules={[{ required: true, message: 'Please input Permanent Address' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="State"
                      name="p_state"
                      rules={[{ required: true, message: 'Please input Permanent Address' }]}>
                  <Input/>
                 </Form.Item>
                 
                <Form.Item wrapperCol={{ span: 60, offset: 20}}>
                   <Button type="primary" onClick={()=>changeTab("login")}>Next</Button>
                </Form.Item>
              
            
                 {/* </div> */}
               </Tabs.TabPane>
                
                  <Tabs.TabPane tab="Login" key="login">
               
                  <Form.Item
                      label="User Name"
                      name="email"
                      rules={[{ required: true, message: 'Please input User Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Password"
                      name="password"
                      rules={[{ required: true, message: 'Please input Password' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Confirm Password"
                      name="password"
                      rules={[{ required: true, message: 'Please repeat the Password' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item>
                   <div style={{padding:'5px',display:'inline-block',marginLeft:'400px'}}>
                   <Button type="primary" onClick={()=>changeTab("employee")}>Back</Button>
                   </div>
                   <div style={{display:'inline-block',padding:'5px'}}>
                   <Button type="primary" onClick={()=>changeTab("personal")}>Next</Button>
                   </div>
                </Form.Item>
        


                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Personal" key="personal">

                    <div className='personal'>
                   
                    <Form.Item
                      label="Employee Name"
                      name="full_name"
                      rules={[{ required: true, message: 'Please input employee Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Father's Name"
                      name="father_name"
                      rules={[{ required: true, message: 'Please input Father Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Mother's Name"
                      name="mother_name"
                      rules={[{ required: true, message: 'Please input Mother Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Date of Birth"
                      name="dob"
                      rules={[{ required: true, message: 'Please input date of birth' }]}>
                      <DatePicker picker="date" /> 
                 </Form.Item>
                 <Form.Item
                      label="Phone Number"
                      name="phone_number"
                      rules={[{ required: true, message: 'Please input phone_number' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Present Address"
                      name="present_address"
                      rules={[{ required: true, message: 'Please input present_address' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="City"
                      name="city"
                      rules={[{ required: true, message: 'Please input City' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Pincode"
                      name="pincode"
                      rules={[{ required: true, message: 'Please input Pincode' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                     label="State"
                     name="state"
                     rules={[{ required: true, message: 'Please select the state' }]}>
                 <Select
                    className="shadow" 
                    placeholder="select State">
                  <Option value ="karnataka">Karnataka</Option>
                  <Option value ="kerala">Kerala</Option>
                  <Option value ="andra pradesh">AndraPradesh</Option>
                 </Select>
       
                </Form.Item>

                <Form.Item
                      label="Marital Status"
                      name="marital_status"
                      rules={[{ required: true, message: 'Please input Marital Status' }]}>
                  <Input/>
                 </Form.Item>

                 <Form.Item
                      label="Father's Occupation"
                      name="father_occupation"
                      rules={[{ required: true, message: 'Please input Marital Status' }]}>
                  <Input/>
                 </Form.Item>
                 
                 <Form.Item
                      label="Nationality"
                      name="nationality"
                      rules={[{ required: true, message: 'Please input Nationality' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Birth Place"
                      name="birth_place"
                      rules={[{ required: true, message: 'Please input Birth Place' }]}>
                  <Input/>
                 </Form.Item>

                 <Form.Item
                      label="Email-ID"
                      name="personal_email"
                      rules={[{ required: true, message: 'Please input office_email' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Permanent Address"
                      name="permanent_address"
                      rules={[{ required: true, message: 'Please input Permanent Address' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="City"
                      name="city"
                      rules={[{ required: true, message: 'Please input City' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Pincode"
                      name="pincode"
                      rules={[{ required: true, message: 'Please input Pincode' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                     label="State"
                     name="state"
                     rules={[{ required: true, message: 'Please select the state' }]}>
                 <Select
                    className="shadow" 
                    placeholder="select State">
                  <Option value ={1}>Karnataka</Option>
                  <Option value ={2}>Kerala</Option>
                  <Option value ={3}>AndraPradesh</Option>
                 </Select>
       
                </Form.Item>
                <Form.Item wrapperCol={{ span: 60, offset: 20}}>
                   <Button type="primary" onClick={()=>changeTab("login")}>Back</Button>
                   <Button type="primary" onClick={()=>changeTab("education")}>Next</Button>
                </Form.Item>
                </div>


                {/* Education */}
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Education" key="education">
                    <div className='education'>
                    <h3>High School</h3>
                    <Form.Item
                      label="Institute Name"
                      name="hs_institute_name"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                      <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Name of the Board"
                      name="hs_board_name"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                  <Input/>
                 </Form.Item>
                 <p>Year of Studying</p>
                 <Form.Item
                      label="From"
                      name="hs_from"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                 <DatePicker picker="year"/>
                 </Form.Item>
                 <Form.Item
                      label="To"
                      name="hs_to"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                 <DatePicker picker="year"/>
                 </Form.Item>
                 <Form.Item
                      label="Percentage"
                      name="hs_percentage"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                <InputNumber/>
                 </Form.Item>
                 <h3>Intermediate</h3>
                    <Form.Item
                      label="Institute Name"
                      name="i_institute_name"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Name of the Board"
                      name="i_board_name"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Specialisation"
                      name="i_specialisation"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                  <Input/>
                 </Form.Item>
                 <p>Year of Studying</p>
                 <Form.Item
                      label="From"
                      name="i_from"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                 <DatePicker picker="year"/>
                 </Form.Item>
                 <Form.Item
                      label="To"
                      name="i_to"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                 <DatePicker picker="year"/>
                 </Form.Item>
                 <Form.Item
                      label="Percentage"
                      name="i_percentage"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                <InputNumber/>
                 </Form.Item>

                 <h3>High School</h3>
                    <Form.Item
                      label="Institute Name"
                      name="b_institute_name"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Name of the Board"
                      name="b_board_name"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                  <Input/>
                 </Form.Item>
                 <Form.Item
                      label="Specialisation"
                      name="b_specialisation"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                  <Input/>
                 </Form.Item>
                 <p>Year of Studying</p>
                 <Form.Item
                      label="From"
                      name="b_from"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                 <DatePicker picker="year"/>
                 </Form.Item>
                 <Form.Item
                      label="To"
                      name="b_to"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                 <DatePicker picker="year"/>
                 </Form.Item>
                 <Form.Item
                      label="Percentage"
                      name="b_percentage"
                      rules={[{ required: true, message: 'Please input Institute Name' }]}>
                <InputNumber/>
                 </Form.Item> 
                 <Form.Item wrapperCol={{ span: 60, offset: 20}}>
                   <Button type="primary" onClick={()=>changeTab("personal")}>Back</Button>
                   <Button type="primary" onClick={()=>changeTab("experience")}>Next</Button>
                </Form.Item>
                     </div>
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Experience" key="experience">
                    <div>
                    <Button onClick={()=>SetexperienceAddVisible(true)} type="primary" icon={<PlusOutlined />}>
                    Add Experience</Button>
                    {/* <ModalForm  */}
                    {/* isVisible={experienceAddVisible} 
                    cancel={()=>SetexperienceAddVisible(!experienceAddVisible)}
                    footer={false}> */}
                      {/* <CreateExperience/> */}




                      <Form.Item 
                       cancel={()=>SetexperienceAddVisible(!experienceAddVisible)}
               label="Company Name"
               name="company_name"
               rules={[{required:true,message:'Please input Company Name'}]}>
            <Input/>
         </Form.Item>
         <Form.Item
               label="Division"
               name="company_department"
               rules={[{required:true,message:'Please input Company Name'}]}>
            <Input/>
         </Form.Item>
         <Form.Item
               label="Designation"
               name="company_designation"
               rules={[{required:true,message:'Please input Company Designation'}]}>
            <Input/>
         </Form.Item>
         <Form.Item
               label="Experience"
               name="company_experience"
               rules={[{required:true,message:'Please input Company Designation'}]}>
            <Input/>
         </Form.Item>
         <Form.Item
               label="Location"
               name="work_location"
               rules={[{required:true,message:'Please input Work Location'}]}>
            <Input/>
         </Form.Item>
         <h5>Work Period</h5>
         <Form.Item
               label="From"
               name="work_from"
               rules={[{required:true,message:'Please input Work Location'}]}>
            <DatePicker picker='date'/>
         </Form.Item>
         <Form.Item
               label="To"
               name="work_to"
               rules={[{required:true,message:'Please input Work Location'}]}>
            <DatePicker picker='date'/>
         </Form.Item>

         <Form.Item wrapperCol={{ span: 60, offset: 20}}>
                   <Button type="primary" onClick={()=>changeTab("education")}>Back</Button>
                   <Button type="primary" onClick={()=>changeTab("bank")}>Next</Button>
                 
        </Form.Item>

                       
                     {/* </ModalForm> */}
              
                    </div>

               
                  
                  </Tabs.TabPane> 
                  <Tabs.TabPane tab="Bank" key="bank">
                  <Form.Item
                  label="Name of the Bank"
                  name="bank_name"
                  rules={[{required:true,message:'Please input Bank Name'}]}>
             <Input/>
            </Form.Item>
            <Form.Item
                  label="Branch Name"
                  name="branch_name"
                  rules={[{required:true,message:'Please input Branch Name'}]}>
             <Input/>
            </Form.Item>
            <Form.Item
                  label="Account Number"
                  name="account_number"
                  rules={[{required:true,message:'Please input Account Name'}]}>
             <InputNumber/>
            </Form.Item>
            <Form.Item
                  label="IFSC Code"
                  name="IFSC_code"
                  rules={[{required:true,message:'Please input IFSC Code'}]}>
             <Input/>
            </Form.Item>
            <Form.Item
                  label="Adhaar Card Number"
                  name="adhaar_number"
                  rules={[{required:true,message:'Please input Adhaar Card Number'}]}>
             <InputNumber/>
            </Form.Item>
            <Form.Item
                  label="Pancard Number"
                  name="pancard"
                  rules={[{required:true,message:'Please input pancard number'}]}>
             <Input/>
            </Form.Item>

            <Form.Item wrapperCol={{ span: 60, offset: 20}}>
                   <Button type="primary" onClick={()=>changeTab("experience")}>Back</Button>
                   <Button type="primary" onClick={()=>changeTab("salary")}>Next</Button>
                 
        </Form.Item>
            
                  </Tabs.TabPane>


                   <Tabs.TabPane tab = "Salary Details" key ="salary">
               <Form.Item
                  label="Basic"
                  name="basic"
                  rules={[{required:true,message:'Please input Basic Salary'}]}>
             <InputNumber/>
            </Form.Item>
            <Form.Item
                  label="DA"
                  name="da"
                  rules={[{required:true,message:'Please input DA'}]}>
             <InputNumber/>
            </Form.Item>
            <Form.Item
                  label="HRA"
                  name="hra"
                  rules={[{required:true,message:'Please input HRA'}]}>
             <InputNumber/>
            </Form.Item>
            <Form.Item
                  label="Conveyance"
                  name="conveyance"
                  rules={[{required:true,message:'Please input Conveyance'}]}>
             <InputNumber/>
            </Form.Item>
            <Form.Item
                  label="Professional Tax"
                  name="professional_tax"
                  rules={[{required:true,message:'Please input Basic Salary'}]}>
             <InputNumber/>
            </Form.Item>


               <Form.Item wrapperCol={{ span: 60, offset: 9}}>
                   <Button type="primary" htmlType='submit'>Submit</Button>
            </Form.Item>
               </Tabs.TabPane>       
                  </Tabs>                
                  

  </div>
  </div>


  
 </Form>

    </EditEmployeeWrap>
)    
}


const EditEmployeeWrap = styled.div`



`