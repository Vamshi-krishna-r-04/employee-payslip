import {Input,InputNumber,Button, Form,Upload,Row,Col,Image }from 'antd'
import { PlusOutlined,LoadingOutlined } from '@ant-design/icons';
import {createClient} from '../../../api/clients'
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import storage from '../../shared/storage'
import Loader from '../../shared/loader';
import {MdClose, MdDelete} from 'react-icons/md'





export default function CreateClient(){
    const dispatch = useDispatch();
    const [imgurl,setImgUrl] = useState([])
    const [loading,setLoading] = useState(false)

    const handleChange = info => {
      setLoading(true)
         
          storage
          .ref("images/" + info.file.name)
          .put(info.file.originFileObj)
          .then(snapshot => {
            return snapshot.ref.getDownloadURL();
          })
          .then(url => {
            console.log(url);
            setImgUrl([...imgurl, url])
            setLoading(false)
      
          })
          .catch(error => {
            console.log(error);
          });
      
        };
        const remove = (e, url) =>{
    
         setImgUrl(prev => prev.filter(item => item !== url))
         
         }


   
        const uploadButton = (
         <div>
           { loading ? <LoadingOutlined  /> : <PlusOutlined />}
           <div style={{ marginTop: 8, fontSize:"14px" }}>{loading ? "uploading" :""}</div>
         </div>
       );
 
    const onFinishClient= (values)=>{
      console.log(imgurl[0])
        const clientData = {
            first_name:values.first_name,
            last_name:values.last_name,
            company_name:values.company_name,
            designation:values.designation,
            phone_number:values.phone_number,
            email:values.email,
            address:values.address,
            GSTIN:values.GSTIN,
            company_PAN:values.company_PAN,
            username:values.username,
            password:values.password,
            company_logo:imgurl[0],

        }
        dispatch(createClient(clientData))
    }
    return(
        <div>
             <Form onFinish={onFinishClient}>
             <Form.Item
               label="First Name"
               name="first_name">
            <Input/>
         </Form.Item>
         <Form.Item
               label="Last Name"
               name="last_name">              
            <Input/>
         </Form.Item>
             <Form.Item
               label="Company Name"
               name="company_name">
            <Input/>
         </Form.Item>
        <Form.Item
               label="Designation"
               name="designation">
            <Input/>
         </Form.Item>
         <Form.Item
               label="Phone Number"
               name="phone_number">
            <InputNumber/>
         </Form.Item>
         <Form.Item
               label="Email"
               name="email">
            <Input/>
         </Form.Item>
         <Form.Item
               label="Address"
               name="address">
            <Input/>
         </Form.Item>
         <Form.Item
               label="GSTIN"
               name="GSTIN">
            <Input/>
         </Form.Item>
         <Form.Item
               label="Company PAN"
               name="company_PAN">
            <Input/>
         </Form.Item>
         <Form.Item
               label="Password"
               name="password">
            <Input/>
         </Form.Item>



         <Form.Item
        name="company_logo"
        label={<p>Upload Company Logo  <br/>  <small>Image size (180w*100h) pixels</small> <br/> <small>File type - PNG</small> </p>}
      >
      
      <Row gutter={10}>
            <Col span={5}>
                {
                imgurl.map((img, i)=>{

                  return <div className=" imglist " style={{height:"100px"}}>
                   
                  <Image    
                   preview={false}               
                   key={i}
                   style={{height:"100%", width:"100%", borderRadius: '0.25rem', display:'block', objectFit:'cover'}}
                   src={img}
                   placeholder={<Loader/> }              
                 />   

                  <h2 onClick={(e)=>remove(e, img)} className=" text-white  "> <MdDelete/></h2> 

                    </div>
                })
              }
              </Col>

                <Upload       
                        listType="picture-card"
                     
                        onChange={handleChange}
                        multiple={true}
                        style={{marginLeft:'0.5rem'}}
                        >
                        {imgurl.length >= 1 ? null : uploadButton}
                </Upload>
                </Row>

      </Form.Item> 
         {/* <Form.Item
               label="Upload Logo"
               name="company_logo">
         
         <Upload       
                        listType="picture-card"
                        onChange={handleChange}
                        multiple={true}
                        style={{marginLeft:'0.5rem'}}
                        >
                        {imgurl.length >= 1 ? null : uploadButton}
                </Upload>

</Form.Item> */}
         <Form.Item wrapperCol={{ span: 30, offset: 9}}>
                   <Button type="primary" htmlType='submit'>Save</Button>
            </Form.Item>
             </Form>
        </div>
    )
}