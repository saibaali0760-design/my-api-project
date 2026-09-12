import   mongoose from "mongoose";
const  authSchema = new mongoose.Schema({

name:{
    type: String,
    require:true
},
email:{
    type: String,
    require:true,
    unique:true

},
password:{
    type: String,
    require:true
},
age:{
type:Number,
require:true
},
hobbies:{
    type:[String],   
    require:true

},
gender:{
    type:String,
    enum:["male","female","other"],
    require:true
},
role:{
    type: Number,
     enum: [0, 1],
    default: 0
}
},
{
    timestamps:true
}
);
const Auth = mongoose.model("Auth", authSchema);
export default Auth;