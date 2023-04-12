import React, { useEffect,useState } from 'react'
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom'
import { Button } from 'antd'
import {PlusOutlined} from '@ant-design/icons';
import Search from 'antd/lib/input/Search'
import { BugTrackerSelector, fetchAllBugTracker } from '../../../api/bugTracker';
import { useSelector } from 'react-redux';
import BugTrackerTable from './datatable'
import { authenticateSelector } from '../../../api/authSlice';
import { useDebounce } from "use-debounce";
import axios from 'axios'
import { keyUri } from '../../../key';

function BugTrackerIndex() {
  
  const dispatch = useDispatch()
  const {all_bugTracker}  = useSelector(BugTrackerSelector)
  const {user} = useSelector(authenticateSelector)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [debouncedText] = useDebounce(search, 1000)
  const [filter,setFilter]=useState([])

   
  useEffect(()=>{
    dispatch(fetchAllBugTracker())
   },[])

   
    useEffect(()=>{
     axios.get(keyUri.BACKEND_URI +`/bugTracker/${user?._id}?search=${debouncedText}`).then(({data})=>{    
       setFilter(data?.bugTracker)
      })
      setLoading(false)
    }, [ debouncedText])
     
  const searchDefect = (e) => {
    setLoading(true)
    setSearch(e.target.value)
    
  }
  return (
    <div>
      <Search placeholder="Search Defect" className="mx-3 mt-0 mb-6 float-right"  onChange={searchDefect}   style={{ width: 230 }} enterButton />
         <BugTrackerTable data = {filter?.length > 0 ?filter : all_bugTracker?.filter((item)=>item?.employee_assigned_to?._id == user?._id)}/>
        
              
</div>
  )
}

export default BugTrackerIndex