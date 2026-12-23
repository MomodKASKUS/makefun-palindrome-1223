import{readFileSync}from'fs';
function longest(s){const a=['#',...[...s].flatMap(c=>[c,'#'])],n=a.length,p=new Int32Array(n);let c=0,r=0,best=0;
for(let i=0;i<n;i++){p[i]=i<r?Math.min(r-i,p[2*c-i]):0;
while(i-p[i]-1>=0&&i+p[i]+1<n&&a[i-p[i]-1]===a[i+p[i]+1])p[i]++;
if(i+p[i]>r){c=i;r=i+p[i]}if(p[i]>best)best=p[i]}
return best}
const input=readFileSync(0,'utf8').replace(/\r\n/g,'\n').replace(/\n$/,'');
console.log(input.split('\n').map(longest).join('\n'));
