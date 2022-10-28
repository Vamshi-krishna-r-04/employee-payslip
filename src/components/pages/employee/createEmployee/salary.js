import {Form,InputNumber,Button} from 'antd'
import { useDispatch } from 'react-redux'

export default function Salary({actionMethod,info}){
    const dispatch = useDispatch()
    const [form] = Form.useForm()
    const onfinishSalary =(values)=>{
        const salarydata={
            salary:{
                basic:values.basic,
                da:values.da,
                hra:values.hra,
                conveyance:values.conveyance,
                professional_tax:values.professional_tax, 
 
           },
        }
        dispatch(actionMethod())
        dispatch(info(salarydata))

    }
    return(
        <div className="mt-5 mx-5">
        <Form onFinish = {onfinishSalary}
              name ='salary'
              form = {form}
              labelCol={{span: 24}}
              wrapperCol={{span : 24}}
              initialValues={{remember:true}}>
        <div className="grid grid-cols-3 gap-4">
        <Form.Item
            label={<p className=" text-left m-0 w-40">Basic Salary</p>}
            name ="basic"
            rules={[{required:true, message: 'required!'}]}>
            <InputNumber placeholder='Basic Salary'/>
        </Form.Item>
        <Form.Item
            label={<p className=" text-left m-0 w-96">Dearness Allowance</p>}
            name ="da"
            rules={[{required:true, message: 'required!'}]}>
            <InputNumber placeholder='Dearness Allowance'/>
        </Form.Item>
        <Form.Item
            label={<p className=" text-left m-0 w-96">House Rent Allowance</p>}
            name ="hra"
            rules={[{required:true, message: 'required!'}]}>
            <InputNumber placeholder='House Rent Allowance'/>
        </Form.Item>

        <Form.Item
            label={<p className=" text-left m-0 w-96">Conveyance</p>}
            name ="conveyance"
            rules={[{required:true, message: 'required!'}]}>
            <InputNumber placeholder='Conveyance'/>
        </Form.Item>
        <Form.Item
            label={<p className=" text-left m-0 w-96">Professional Tax</p>}
            name ="professional_tax"
            rules={[{required:true, message: 'required!'}]}>
            <InputNumber placeholder='Professional Tax'/>
        </Form.Item>
        



        </div>
            <div className=' float-right'>
            <Form.Item>
            <Button type="primary" htmlType="submit">Submit</Button>
            </Form.Item>
            </div>
        </Form>
        </div>
    )
}