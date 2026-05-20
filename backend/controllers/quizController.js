
import Result from "../models/Result.js";

export const getResults = async (req,res)=>{
  const results=await Result.find({user:req.user._id});
  res.json(results);
};
