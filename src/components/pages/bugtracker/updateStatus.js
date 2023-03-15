import React from 'react'
import { Form, Select,Button } from 'antd'
import TextArea from 'antd/lib/input/TextArea'
import { updateBugTracker } from '../../../api/bugTracker'
import { useDispatch } from 'react-redux'

const {Option} = Select

function UpdateBugTrackerStatus({id}) {
    const [form] = Form.useForm()
    const dispatch = useDispatch()
    console.log(id);

    const onFinish = (value)=>{
        console.log(value)
        dispatch(updateBugTracker(id,value))
    }


  return (
    <div>
        <Form form = {form}
              onFinish= {onFinish}>
        
        <Form.Item label= "Status" name = "bug_status" rules={[{message:'Bug Status is required ',required:true,whitespace:true}]}>
                    <Select placeholder="Select the status">
                        <Option value = "in-progress">In-Progress</Option>
                        <Option value = "fixed">Fixed</Option>
                        <Option value = "not-an-issue">Not an Issue</Option>
                    </Select>
        </Form.Item>

        <Form.Item label= "Remarks" name = "bug_remarks" rules={[{message:'Bug Remarks is required ',required:true,whitespace:true}]}>
                    <TextArea placeholder='Write your description'/>
        </Form.Item> 

        <Form.Item wrapperCol={{ span: 20, offset: 9}}>
                    <Button style = {{marginTop:'10px'}} type="primary" htmlType="submit">Update Issue Status</Button>
        </Form.Item> 

        </Form>
    </div>
  )
}

export default UpdateBugTrackerStatus