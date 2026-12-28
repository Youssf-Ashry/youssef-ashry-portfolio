import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/contact.js";
const email={name:"Test Visitor",email:"visitor@example.com",message:"Test message",website:""};
const origin="https://youssef-ashry-portfolio.vercel.app";
function request(body=email,headers={},method="POST",ip="192.0.2.1"){
 let status, payload;
 const res={setHeader(){},status(v){status=v;return this},json(v){payload=v;return this}};
 return handler({method,headers:{origin,"content-type":"application/json","x-forwarded-for":ip,...headers},body},res).then(()=>({status,payload}));
}
test("contact endpoint validates, rejects abuse and handles success/failure without real email",async()=>{
 const keys=["RESEND_API_KEY","CONTACT_FROM","CONTACT_TO","CONTACT_ORIGIN"];
 const old=Object.fromEntries(keys.map(k=>[k,process.env[k]]));const oldFetch=globalThis.fetch;
 try{
  for(const k of keys)delete process.env[k];
  assert.equal((await request()).status,503);
  Object.assign(process.env,{RESEND_API_KEY:"fake",CONTACT_FROM:"sender@example.com",CONTACT_TO:"owner@example.com",CONTACT_ORIGIN:origin});
  let sends=0;globalThis.fetch=async()=>{sends++;return {ok:true}};
  assert.equal((await request(email,{},"GET")).status,405);
  assert.equal((await request(email,{origin:"https://other.example"})).status,403);
  assert.equal((await request({...email,website:"bot"})).status,400);
  assert.equal((await request({...email,email:"bad"})).status,400);
  assert.equal(sends,0);
  for(let i=0;i<3;i++)assert.equal((await request()).status,200);
  assert.equal((await request()).status,429);assert.equal(sends,3);
  globalThis.fetch=async()=>({ok:false});
  assert.equal((await request(email,{},"POST","192.0.2.2")).status,502);
 }finally{globalThis.fetch=oldFetch;for(const k of keys)if(old[k]===undefined)delete process.env[k];else process.env[k]=old[k]}
});
