const assert=require('node:assert/strict');
const fs=require('node:fs');
const demo=require('./demo.json'),daily=require('./daily.json');
function execute(node,json){
 return new Function('$input',node.parameters.jsCode)({first:()=>({json})})[0].json;
}
const data=execute(demo.nodes[1]);
for(const wf of [demo,daily]){
 assert.equal(wf.active,false);
 wf.nodes.slice(1).forEach((n,i)=>assert.equal(wf.connections[wf.nodes[i].name].main[0][0].node,n.name));
 const report=page=>execute(wf.nodes[3],execute(wf.nodes[2],page));
 const output=report(data);
 assert.equal(output.summary.spend,100);
 assert.equal(output.summary.purchases,7);
 assert.equal(output.summary.roas,4.2);
 assert.equal(output.summary.ctr_pct,2.2);
 assert.equal(output.subject.startsWith('[DEMO]'),wf===demo);
 assert.equal(output.campaigns[2].cost_per_purchase,null);
 assert.equal(report({data:[]}).summary.spend,null);
 assert.throws(()=>report({...data,paging:{next:'more'}}),/pagination/);
 const first=data.data[0];
 assert.throws(()=>report({data:[first,{...first,account_currency:'EUR'}]}),/currencies/);
 const partial=report({data:[first,{...first,campaign_name:'<img>',actions:undefined,action_values:undefined}]});
 assert.equal(partial.summary.roas,null);
 assert.equal(partial.summary.purchases,null);
 assert.ok(partial.html.includes('&lt;img&gt;'));
 assert.equal(report({data:[{...first,spend:0}]}).summary.roas,null);
 if(wf===demo){
  if(process.argv.includes('--write'))fs.writeFileSync('sample-report.html',output.html);
  assert.equal(fs.readFileSync('sample-report.html','utf8'),output.html);
 }
}
console.log('Both report paths passed sample and edge-case checks.');
