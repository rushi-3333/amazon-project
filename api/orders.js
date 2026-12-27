import {MongoClient} from "mongodb";
import {randomBytes,randomUUID,createHash} from "node:crypto";
import {price} from "../server/catalog.js";
const database="rushi_storefront";
let opening;
async function connect(){
  const uri=process.env.MONGO_URI;
  if(!uri||new URL(uri).pathname!=="/"+database)throw Error();
  const client=await new MongoClient(uri,{maxPoolSize:6,serverSelectionTimeoutMS:5000}).connect();
  const db=client.db(database);
  await db.collection("orders").createIndex({owner:1,date:-1});
  await db.collection("orders").createIndex({owner:1,request:1},{unique:true});
  return db;
}
export default async function handler(req,res){
  res.setHeader("Cache-Control","private, no-store");
  const fail=(code=400)=>res.status(code).json({error:code===503?"Ordering is unavailable. Your cart has been kept.":"Check your request."});
  try{
    if(!["GET","POST","DELETE"].includes(req.method))return fail(405);
    if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return fail(403);
    const db=await(opening??=connect().catch(e=>{opening=null;throw e}));
    let token=req.headers.cookie?.match(/(?:^|; *)guest=([0-9a-f]{48})(?:;|$)/)?.[1];
    if(!token){
      token=randomBytes(24).toString("hex");
      res.setHeader("Set-Cookie","guest="+token+"; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax"+(process.env.VERCEL||process.env.NODE_ENV==="production"?"; Secure":""));
    }
    const owner=createHash("sha256").update(token).digest("hex");
    const orders=db.collection("orders");
    const projection={_id:0,owner:0,request:0};
    if(req.method==="GET")return res.json(await orders.find({owner},{projection}).sort({date:-1}).limit(50).toArray());
    if(!req.headers["content-type"]?.startsWith("application/json")||!req.body)return fail();
    const {items,request,kind,id}=req.body;
    if(req.method==="DELETE"){
      if(typeof id!=="string")return fail();
      const r=await orders.updateOne({id,owner,status:"placed"},{$set:{status:"cancelled"}});
      return r.modifiedCount?res.json({status:"cancelled"}):fail(404);
    }
    if(kind&&database==="rushi_darshi_foods"){
      if(!["booking","contact","newsletter"].includes(kind))return fail();
      const fields={};
      for(const k of ["name","phone","email","message","persons","date"]){
        const v=req.body[k];
        if(typeof v==="string")fields[k]=v.trim().slice(0,1200);
      }
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email))return fail();
      if(kind==="booking"&&(!fields.name||!fields.phone||!["2","3","4","5"].includes(fields.persons)||
        !/^\d{4}-\d{2}-\d{2}$/.test(fields.date)||fields.date<new Date().toISOString().slice(0,10)))return fail();
      if(kind==="contact"&&(!fields.message||!fields.name))return fail();
      await db.collection("requests").insertOne({kind,...fields,createdAt:new Date(),status:"received"});
      return res.status(201).json({received:true});
    }
    if(!Array.isArray(items)||!items.length||items.length>50||!items.every(r=>Number.isInteger(r?.quantity)&&r.quantity>=1&&r.quantity<=999)||
       typeof request!=="string"||!/^[a-f0-9-]{36}$/.test(request))return fail();
    let summary;
    try{summary=price(items)}catch{return fail()}
    const result=await orders.findOneAndUpdate({owner,request},{$setOnInsert:{
      owner,request,id:randomUUID(),status:"placed",date:new Date().toISOString(),...summary
    }},{upsert:true,returnDocument:"after",projection});
    return res.status(201).json(result);
  }catch{return fail(503)}
}
