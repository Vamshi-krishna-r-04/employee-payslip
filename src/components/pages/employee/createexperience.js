 import {DatePicker, Form,Input,Button} from 'antd';
import { useDispatch } from 'react-redux';
import { createemployee } from '../../../api/employee';



export default function CreateExperience() {
    const dispatch = useDispatch()
    const onFinishExperience=(values)=>{
        const employeedata = {
            company_name:values.company_name,
            company_department:values.company_department,
            company_designation:values.company_designation,
            company_experience:values.company_experience,
            work_location:values.work_location,
            w_from:values.w_from,
            w_to:values.w_to,
        }
    //  dispatch(createemployee(employeedata))
     console.log(employeedata);

    }
    return (
         <Form onFinish = {onFinishExperience}>
         <Form.Item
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
               name="w_from"
               rules={[{required:true,message:'Please input Work Location'}]}>
            <DatePicker picker='date'/>
         </Form.Item>
         <Form.Item
               label="To"
               name="w_to"
               rules={[{required:true,message:'Please input Work Location'}]}>
            <DatePicker picker='date'/>
         </Form.Item>

        <Form.Item wrapperCol={{ span: 60, offset: 9}}>
                   <Button type="primary" htmlType='submit'>Submit</Button>
        </Form.Item>

         </Form>
    )
}