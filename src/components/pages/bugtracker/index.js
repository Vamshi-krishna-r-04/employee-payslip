import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom'
import { Button } from 'antd'
import {PlusOutlined} from '@ant-design/icons';
import { BugTrackerSelector, fetchAllBugTracker } from '../../../api/bugTracker';
import { useSelector } from 'react-redux';
import BugTrackerTable from './datatable'
import { authenticateSelector } from '../../../api/authSlice';

function BugTrackerIndex() {
  
  const dispatch = useDispatch()
  const {all_bugTracker}  = useSelector(BugTrackerSelector)
  const {user} = useSelector(authenticateSelector)
   useEffect(()=>{
   dispatch(fetchAllBugTracker())
  },[])
  return (
    <div>
         {
          <BugTrackerTable data = {all_bugTracker?.filter((item)=>item?.employee_assigned_to?._id == user?._id)}/>
         }
              
</div>
  )
}

export default BugTrackerIndex