export const BANNER_STORAGE_KEY = "life-os-site-demo-banner-v1";
export const MAX_UPLOAD_BYTES = 10*1024*1024;
export const MAX_STORED_BYTES = 768*1024;
export const bannerPresets = [
  {id:"morning",name:"ภูเขายามเช้า|Lavender morning",src:"lavender-morning.png"},
  {id:"lake",name:"ทะเลสาบ|Quiet lake",src:"lavender-lake.png"},
  {id:"coast",name:"ทะเล|Ocean coast",src:"banners/coast.webp"},
  {id:"forest",name:"ป่าหมอก|Misty forest",src:"banners/forest.webp"},
  {id:"desert",name:"ทะเลทราย|Sunset dunes",src:"banners/desert.webp"},
  {id:"plain",name:"สีธีมอย่างเดียว|Theme colour only",src:null},
];
export const defaultBanner={id:"morning",position:"center",image:null,imageName:""};
const positions=["top","center","bottom"];
export function normalizeBanner(value){
  const image=value?.image instanceof Blob && value.image.size>0 && value.image.size<=MAX_STORED_BYTES && ["image/webp","image/jpeg","image/png"].includes(value.image.type)?value.image:null;
  const id=bannerPresets.some(p=>p.id===value?.id)?value.id:value?.id==="custom"&&image?"custom":"morning";
  return {id,position:positions.includes(value?.position)?value.position:"center",image,imageName:image&&typeof value.imageName==="string"?value.imageName.slice(0,160):""};
}
export function imageSize(width,height,maxWidth=1800,maxHeight=1000){
  if(!(width>0&&height>0&&Number.isFinite(width)&&Number.isFinite(height)))throw new Error("invalid");
  const scale=Math.min(1,maxWidth/width,maxHeight/height);
  return {width:Math.max(1,Math.round(width*scale)),height:Math.max(1,Math.round(height*scale))};
}
export function validateBannerFile(file){
  if(!file||!["image/jpeg","image/png","image/webp"].includes(file.type))throw new Error("type");
  if(file.size<=0||file.size>MAX_UPLOAD_BYTES)throw new Error("size");
}
const toBlob=(canvas,type,quality)=>new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error("encode")),type,quality));
export async function optimizeBanner(file){
  validateBannerFile(file);
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();
    await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error("decode"));img.src=url;});
    let {width,height}=imageSize(img.naturalWidth,img.naturalHeight);
    const canvas=document.createElement("canvas");
    for(let attempt=0;attempt<6;attempt++){
      canvas.width=width; canvas.height=height;
      const ctx=canvas.getContext("2d");
      if(!ctx)throw new Error("encode");
      ctx.fillStyle="#ffffff";ctx.fillRect(0,0,width,height);ctx.drawImage(img,0,0,width,height);
      let blob=await toBlob(canvas,"image/webp",.84-attempt*.075);
      if(blob.type!=="image/webp")blob=await toBlob(canvas,"image/jpeg",.84-attempt*.075);
      if(blob.size<=MAX_STORED_BYTES)return blob;
      width=Math.max(1,Math.round(width*.82));height=Math.max(1,Math.round(height*.82));
    }
    throw new Error("size");
  }finally{URL.revokeObjectURL(url);}
}
export const bannerSizeLabel=bytes=>bytes>=1024*1024?(bytes/(1024*1024)).toFixed(1)+" MB":Math.max(1,Math.round(bytes/1024))+" KB";
