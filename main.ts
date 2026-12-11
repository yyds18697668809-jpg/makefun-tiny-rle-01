import{readdirSync as a,readFileSync as b,writeFileSync as c}from"node:fs"
for(let f of a("/input")){let l=b("/input/"+f,"utf8").split("\n"),o="";for(let i=1;i<=+l[0];i++)o+=l[i].replace(/(.)\1*/g,m=>m.length+m[0])+"\n";c("/output/"+f.slice(0,-3)+".out",o)}
