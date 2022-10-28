import {Form,Input, InputNumber,Button} from 'antd';
import { useDispatch } from 'react-redux';
import { createemployee } from '../../../api/employee';

export default function BankDetails(){
    const dispatch = useDispatch()
    const onFinishBankdetails = (values)=>{
        const employeedata = {
            bank_name:values.bank_name,
            branch_name:values.branch_name,
            account_number:values.account_number,
            IFSC_code:values.IFSC_code,
            adhaar_number:values.adhaar_number,
            pancard:values.pancard,

        }
     dispatch(createemployee(employeedata))
        console.log("Bank details",employeedata)
    }
    return(
        <div>
            <Form onFinish={onFinishBankdetails}>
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
            <Form.Item wrapperCol={{ span: 60, offset: 9}}>
                   <Button type="primary" htmlType='submit'>Save</Button>
            </Form.Item>
                
            </Form>
        </div>
    )
}