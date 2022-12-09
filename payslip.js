const Payslip = require ('../model/payslip')
const Employee = require('../model/employee')

exports.createPayslip = async (req,res)=>{
 
    console.log('testinggggggs')
    try{
       
      const employee = await Employee.findById({_id:req.body.employee})

      console.log(employee)
      const net = (employee?.salary?.gross_salary -  employee?.salary?.professional_tax - req.body.deductions_LOP -  req.body.deductions_WFH)
      console.log(net)
      const payslip = new Payslip 
      payslip.Net_Salary = net
      payslip.month = req.body.month
      payslip.deductions_LOP = req.body.deductions_LOP
      payslip.deductions_WFH = req.body.deductions_WFH
      payslip.employee = employee._id

      console.log('///////////')
      console.log(payslip)
      await payslip.save()
       
        res.status (201).json({msg:"payslip registerd successfully ", payslip})
    }

    catch(error)
    {  
        res.status (401).json({msg:"something went wrong"})
    }
}

exports.  getAllPayslip = async(req,res)=>{
try{
    
    const payslip = await Payslip.find().populate('employee').exec()
    res.status(201).json({msg:'all employee get successfully', payslip})
}
catch(error){
    
    res.status(401).json({msg:"something went wrong"})
}


}

exports . getOnePayslip =async (req,res)=> {

    try{
        const payslip = await Payslip.findbyId(req.params.id)
 
        res.status(201).json({msg:"one payslip register succesfully", payslip})
    
    }
    catch(error){
        res.status(401).json({message:"something went wrong"})
    }
}


exports . getEmployeePayslip =async (req,res)=> {
       const role = req.query.role
       console.log(role)
    try{
        if(role === 'employee'){
            const payslip = await Payslip.find({employee:req.params.id}).populate('employee').exec()
            res.status(201).json({msg:"One employee payslip got succesfully", payslip})
        }
        else {
            const payslip = await Payslip.find().populate('employee').exec()
            res.status(201).json({msg:"All payslip got succesfully", payslip})
        }
            
    
    }
    catch(error){
        res.status(401).json({message:"something went wrong"})
    }
}

exports . updatePayslip =async (req,res)=> {
    console.log(req.body)

    try{

        const payslip =await Payslip.updateOne({_id:req.params.id},req.body)

    res.status(201).json({msg:" payslip update succesfully",payslip})
    
    }
    catch(error)
  
    {
        console.log(error);
        
        res.status(401).json({message:"something went wrong"})
    }
}

exports . deletePayslip =async (req,res)=> {

    try{
        
        const payslip =await Payslip.findByIdAndDelete({_id:req.params.id},req.body)

    res.status(201).json({msg:" payslip deleted succesfully",payslip})
    
    }
    catch(error){
        res.status(401).json({message:"something went wrong"})
    }
}


