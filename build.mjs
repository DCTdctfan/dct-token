import solc from "solc";
import fs from "node:fs";
const source = p=>fs.readFileSync(p,"utf8");
export function build(){
 const settings={optimizer:{enabled:true,runs:200},evmVersion:"paris",outputSelection:{"*":{"*":["abi","evm.bytecode.object","evm.deployedBytecode.object"]}}};
 const input={language:"Solidity",sources:{"contracts/DCT.sol":{content:source("contracts/DCT.sol")}},settings};
 const imports={};
 const out=JSON.parse(solc.compile(JSON.stringify(input),{import:p=>{
 if(!p.startsWith("@openzeppelin/contracts/")||p.includes(".."))return {error:"Unexpected import"};
 const contents=source("node_modules/"+p);imports[p]={content:contents};return {contents};
 }}));
 if(out.errors?.some(e=>e.severity==="error"))throw Error(JSON.stringify(out.errors));
 const {abi,evm}=out.contracts["contracts/DCT.sol"].DCT;
 Object.assign(input.sources,imports);
 fs.mkdirSync("build",{recursive:true});
 fs.writeFileSync("build/standard-input.json",JSON.stringify(input));
 const data={abi,bytecode:"0x"+evm.bytecode.object,runtime:"0x"+evm.deployedBytecode.object,compiler:solc.version()};
 fs.writeFileSync("build/DCT.json",JSON.stringify(data));
 return data;
}
if(import.meta.main)console.log(build().compiler);
