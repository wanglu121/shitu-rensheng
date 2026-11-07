var fs=require('fs');var p='README.md';var s=fs.readFileSync(p,'utf8');
s=s.split('党的机关').join('委员会机关');
fs.writeFileSync(p,s,'utf8');
console.log('剩余「党」: '+(s.split('党').length-1));
