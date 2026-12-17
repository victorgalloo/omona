module.exports=function(text){
 const data=JSON.parse(text);
 for(const k of ['_nota','nota','generado_por'])if(typeof data?.[k]==='string'&&data[k].includes('.hermes/'))delete data[k];
 return JSON.stringify(data);
};
