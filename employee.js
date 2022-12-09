const Employee = require ('../model/employee')

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');



const maxAge = 3 * 24 * 60 * 60

const createToken = (id) =>{

return jwt.sign({id},  process.env.JWT_SECRET, {
    expiresIn:maxAge
})
  
}
exports. createEmployee = async (req,res)=>{
    console.log(req.body)

    try{
        const employee = new Employee(req.body);

        const gross = (req.body.salary.basic + req.body.salary.da + req.body.salary.conveyance+req.body.salary.hra)
        
        employee.salary.gross_salary = gross
    
      
        
        console.log('//////////////////////////////////')
        console.log(req.body.password)
        
        const salt = await bcrypt.genSalt(10)
        employee.password = await bcrypt.hash(req.body.password,salt) 
        employee.confirm_password = await bcrypt.hash(req.body.confirm_password,salt) 
        console.log('employee details is',employee)




        await employee.save()
        res.status (201).json({msg:"employee rigisterd successfull ", employee})
    }

    catch(error)
    {
       console.log(error)
        res.status (401).json({msg:"somthing went wrong"})
    }
}

exports.  getAllEmployee = async(req,res)=>{
try{
    const employee = await Employee.find()
    res.status(201).json({msg:'all employe get successfully', employee})
}
catch(error){
    
    res.status(401).json({msg:"somthing went wrong"})
}


}

exports . getOneEmployee =async (req,res)=> {
    console.log(req.params.id)

    try{
        const employee =await Employee.findById(req.params.id)
        console.log(employee)

    res.status(201).json({msg:"one employee register succesfully",employee})
    
    }
    catch(error){
        res.status(401).json({massege:"somthing went wrong"})
    }
}

exports . updateEmployee =async (req,res)=> {

    console.log(req.body.password);



    try{
        const employee= await Employee.findById(req.params.id)
        
        if(req.body.password ) {
 
            const salt = await bcrypt.genSalt(10)
            employee.password = await bcrypt.hash(req.body.password,salt) 
        }
        if(req.body.confirm_password){
            const salt = await bcrypt.genSalt(10)
            employee.confirm_password = await bcrypt.hash(req.body.confirm_password,salt) 

        }
        const gross = (req.body.salary.basic + req.body.salary.da + req.body.salary.conveyance+req.body.salary.hra)
 

        employee.salary.gross_salary = gross
        


        const employee1 =await Employee.updateOne({_id:req.params.id},req.body)

        
        // const employee = new Employee(req.body);

        // employee.password = employee1.password
        console.log("Emp is updated",employee)
        await employee.save();

    res.status(201).json({msg:" employee update succesfully",employee1})
    
    }
    catch(error)
  
    {
        console.log(error);
        
        res.status(401).json({massege:"somthing went wrong"})
    }
}

exports . deleteEmployee =async (req,res)=> {

    try{
        const employee =await Employee.findByIdAndDelete({_id:req.params.id},req.body)

    res.status(201).json({msg:" employee deleted succesfully",employee})
    
    }
    catch(error){
        res.status(401).json({massege:"something went wrong"})
    }
}








/*****************Employee***************/

exports.login = async (req, res) => {
    console.log(req.body)
    const {email, password} = req.body
    
    try{  

           const employee = await Employee.findOne({email :email})
           console.log("The login employee is",employee)
            
            if(!employee) {

                    return res.status(400).json({msg:'Invalid Username'})
                  }
           const isMatch = await bcrypt.compare(password, employee.password)
           if(!isMatch) {

            return  res.status(400).json({msg:'Invalid Password'})
        }
    
        
      const token = createToken(employee._id);

      res.status(201).json({msg:'login successfully', token, employee})
    
     }catch(error){
        res.status(401).json({err:"Somthing Went Wrong !",error})
     }
    }
    
    
    /********employee profile*********/
    exports.empProfile = async (req, res)=>{


        try {
    
           const employee = await Employee.findById(req.employee._id).select('-password')
            // console.log("Iside Employee Profile")
            // console.log({employee})
           if(!employee) {
    
            return res.status(401).json({json:"no Authorization"})
           }
    
        res.status(201).json(employee) 
    
        } catch (error) {
                res.status(401).json({msg:"Somthing went wrong"}) 
    
        }   
    }
    
    
    /******* Authenticate ********/
    exports.isAuthenticate = async (req, res, next) =>{

        if(
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        
        ){ 
            try {  
            
               let token = req.headers.authorization.split(' ')[1]
                         
                const decoded = jwt.verify(token, process.env.JWT_SECRET)
            
                req.employee = await Employee.findById(decoded.id).select('-password')
             
                next()
        
            } catch (error) {
        
                res.status(401).json({error:error.message}) 
            }
        }   else {

             res.status(500).json({msg:'UnAutherized Access'}) 
        }
    }

















