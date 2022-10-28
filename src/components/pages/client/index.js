import { useState } from "react"
import { Button } from "antd"
import {PlusOutlined} from '@ant-design/icons'
import ModalForm from "../../shared/modal"
import CreateClient from "./createclient"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { fetchAllClient } from "../../../api/clients"



export default function ClientHome (){

    const dispatch = useDispatch()
    const [clientAddVisible,setClientAddVisible] = useState(false)
    useEffect(()=>{
        dispatch(fetchAllClient())
    },[])
    return(
        <div>
            <Button onClick={()=>setClientAddVisible(true)} type="primary" icon={<PlusOutlined />}>
                    Add Client</Button>

                
                
                    <ModalForm 
                    isVisible={clientAddVisible} 
                    title="CREATE CLIENT"
                    footer={false}
                    className=""
                    width="60%"
                    cancel={()=>setClientAddVisible(!clientAddVisible)}>
                      
                      <CreateClient cancel={()=>setClientAddVisible(!clientAddVisible)}/>
                     
                      
                      </ModalForm>
        </div>
    )
}