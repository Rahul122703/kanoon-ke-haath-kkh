import { type NextRequest } from 'next/server'
async function greet() {
  try {
    const results = "hello world";
    return results;
  }
  catch(err){
    console.log(err);
  }
}

 
export async function GET(request: NextRequest) {
  try{
    const data = await greet();

    return Response.json(data)
  }
  catch(err){
    console.log(err);
    return Response.json({msg:"err"})
  }
  
}