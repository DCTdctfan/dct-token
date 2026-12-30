import {createVM} from "@ethereumjs/vm";
import {createAddressFromString} from "@ethereumjs/util";
import {Interface,ZeroAddress,getBytes,hexlify,AbiCoder} from "ethers";
import assert from "node:assert/strict";
import fs from "node:fs";
import {build} from "./build.mjs";
const data=build(), vm=await createVM(), abi=new Interface(data.abi);
const [a,b,d,creator]=["1","2","3","4"].map(ch=>"0x"+ch.repeat(40)),s=10n**27n;
async function execute(caller,bytes,to){
 const r=await vm.evm.runCall({caller:createAddressFromString(caller),to,data:getBytes(bytes),gasLimit:8000000n});
 const result=hexlify(r.execResult.returnValue);
 if(r.execResult.exceptionError)throw Object.assign(new Error(r.execResult.exceptionError.error),{data:result});
 return {result,address:r.createdAddress,logs:r.execResult.logs};
}
const deploy=addr=>execute(creator,data.bytecode+abi.encodeDeploy([addr]).slice(2));
const {address,result}=await deploy(a);
assert.equal(result,data.runtime);
async function call(method,args=[],caller=a){
 const r=await execute(caller,abi.encodeFunctionData(method,args),address);
 return abi.decodeFunctionResult(method,r.result)[0];
}
const tests=[],eq=assert.equal;
async function check(label,fn){await fn();tests.push(label);console.log("OK",label)}
const reject=(job,name)=>assert.rejects(job,e=>abi.parseError(e.data)?.name===name);
await check("名称、简称与 18 位精度",async()=>{eq(await call("name"),"DCT");eq(await call("symbol"),"DCT");eq(await call("decimals"),18n)});
await check("10 亿枚全部进入指定账户",async()=>{eq(await call("totalSupply"),s);eq(await call("balanceOf",[a]),s);eq(await call("MAX_SUPPLY"),s);eq(await call("balanceOf",[creator]),0n)});
await check("无公开 mint 接口",()=>eq(abi.hasFunction("mint"),false));
const n=125n*10n**18n;
await check("普通转账到账 125 DCT",async()=>{await call("transfer",[b,n]);eq(await call("balanceOf",[b]),n);eq(await call("balanceOf",[a]),s-n)});
await check("拒绝零地址金库",()=>assert.rejects(deploy(ZeroAddress),e=>abi.parseError(e.data)?.args[0]==="DCT: zero treasury"));
await check("授权扣减与总量守恒",async()=>{await call("approve",[b,100n]);const r=await execute(b,abi.encodeFunctionData("transferFrom",[a,d,70n]),address);
 const [,topics,bytes]=r.logs[0];eq(abi.parseLog({topics:topics.map(t=>hexlify(t)),data:hexlify(bytes)}).name,"Transfer");
 eq(await call("allowance",[a,b]),30n);eq(await call("balanceOf",[d]),70n);eq(await call("balanceOf",[a]),s-n-70n);eq(await call("totalSupply"),s)});
await check("拒绝超额授权支出",()=>reject(call("transferFrom",[a,d,31n],b),"ERC20InsufficientAllowance"));
await check("拒绝余额不足转账",()=>reject(call("transfer",[b,71n],d),"ERC20InsufficientBalance"));
await check("拒绝零地址收款",()=>reject(call("transfer",[ZeroAddress,1n]),"ERC20InvalidReceiver"));
fs.writeFileSync("build/tests.json",JSON.stringify({tests,time:new Date().toISOString(),supply:String(await call("totalSupply"))}));
console.log("9/9 PASS");
