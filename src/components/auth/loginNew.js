import logo from '../../images/office6.png'
import banner from '../../images/menuIcons/office1990.png'
import {Form,Input,Button} from 'antd'
import { useEffect } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import {fetchlogin, authenticateSelector} from '../../api/authSlice'


export default function LoginNew({history}){

    const dispatch = useDispatch()
    const { isAuthenticate } = useSelector(authenticateSelector)


    const onFinish = (values) => {
        console.log('Success:', values);
        // console.log("history is:",history)
        dispatch(fetchlogin(values))

      };
      useEffect(()=>{

        
          if(isAuthenticate) {

  // history.push('/dashboard/home')
  window.location.href = '/dashboard/home'

          } else {
                history.push('/')
              }

}, [isAuthenticate])
      

      const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
      };


      const forgotPass = ()=>{
        return alert('forgot password')
      }



    return(

        <div className='flex'>
            <img className="img2" src={banner} style={{height:'100vh'}}/>
            <div className="box">
            <div>
       
            <div className="form">

            <Form onFinish={onFinish}>
            <img className="img1" src={logo} width="100px"/>
            <div className="inputBox">
            
            <Form.Item
                 name = 'email'
                 rules={[{ required: true, message: 'Please input your username!' }]}
                 >
            <Input className="border-none" placeholder="Enter Username"/>
            </Form.Item>
            {/* <input type="text" name ="email" required="required"/> */}
            {/* <span>Username</span>
            <i></i> */}
            </div>
            <div className="inputBox">
            <Form.Item
                 name = 'password'
                 className="border-none"
                 rules={[{ required: true, message: 'Please input your Password!' }]}
                 >
            <Input.Password  placeholder="Enter Password"/>
            </Form.Item>
            {/* <input type="password" required="required"/> */}
            {/* <span>Password</span> */}
            {/* <i></i> */}
        </div>
        {/* <div className="links">
        </div> */}
        {/* <input type="submit" value="Login"/> */}
        
      <Form.Item>
      <Button  size="large" className='submit' style={{boxShadow:"0px 2px 7px 0px grey", fontWeight:"400", borderRadius:"5px", fontSize:"1.4rem", padding:"0 2rem"}} type="primary" htmlType="submit">
        Login
        </Button>
      </Form.Item>
        </Form>
        </div>
        </div>
        </div>
        </div>
    )
}