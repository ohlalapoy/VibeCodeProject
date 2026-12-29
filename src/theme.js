// Appearance is a browser preference, independent of the goal data and demo resets.
export const themes = [
  { id:"lavender", name:"ลาเวนเดอร์|Lavender", color:"#B9ACF5" },
  { id:"rose", name:"โรส|Rose", color:"#E7A1BB" },
  { id:"mint", name:"มินต์|Mint", color:"#9BCFB2" },
  { id:"ocean", name:"โอเชียน|Ocean", color:"#90BFEA" },
  { id:"peach", name:"พีช|Peach", color:"#EDB88B" },
  { id:"slate", name:"สเลต|Slate", color:"#A7B5CB" },
];
export const THEME_STORAGE_KEY = "life-os-site-demo-appearance-v1";
const hex = /^#[0-9a-f]{6}$/i;
export const defaultTheme = { id:"lavender", color:themes[0].color };
export function normalizeTheme(value) {
  const preset = themes.find(t=>t.id===value?.id);
  if(preset) return {id:preset.id,color:preset.color};
  if(value?.id==="custom" && typeof value.color==="string" && hex.test(value.color))
    return {id:"custom",color:value.color.toUpperCase()};
  return {...defaultTheme};
}
export function loadTheme(storage) {
  try { return normalizeTheme(JSON.parse(storage.getItem(THEME_STORAGE_KEY))); }
  catch { return {...defaultTheme}; }
}
export function storeTheme(storage, value) {
  const theme=normalizeTheme(value);
  try { storage.setItem(THEME_STORAGE_KEY,JSON.stringify(theme)); } catch {}
  return theme;
}
const channels = c => [1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
export function mix(a,b,amount) {
  const ac=channels(a),bc=channels(b);
  return "#"+ac.map((n,i)=>Math.round(n+(bc[i]-n)*amount).toString(16).padStart(2,"0")).join("");
}
export function contrast(a,b) {
  const luminance=c=>channels(c).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);
  const x=luminance(a),y=luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
function accessible(color,background,toward,min=4.5){
  let result=color;
  for(let n=0;n<20 && contrast(result,background)<min;n++)result=mix(result,toward,.16);
  return result;
}
// Keep button and selected-nav surfaces pastel even when the custom input is very dark.
// Text is always dark on these surfaces; dark mode has its own tinted neutral surfaces.
export function themeTokens(value,dark=false) {
  const {color,id}=normalizeTheme(value);
  const pastel=accessible(mix(color,"#FFFFFF",.32),"#171522","#FFFFFF");
  const button=accessible(mix(color,"#FFFFFF",.25),"#171522","#FFFFFF");
  const deep=mix(color,"#171522",.82);
  const tokens={
    "--theme-base":color,
    "--theme-accent":dark?mix(color,"#FFFFFF",.38):mix(color,"#171522",.37),
    "--theme-pastel":pastel,
    "--theme-button-ink": "#171522",
    "--theme-active":accessible(mix(color,"#FFFFFF",.45),deep,"#FFFFFF"),
    "--theme-active-ink":deep,
    "--theme-brand":mix(color,"#FFFFFF",.54),
    "--theme-hero-light":mix(color,"#FFFFFF",.71),
    "--theme-hero-dark":mix(color,"#14121D",.81),
    "--lavender":button,
    "--lavender-hover":accessible(mix(color,"#FFFFFF",.34),"#171522","#FFFFFF"),
    "--sage":button,
    "--bg":dark?mix(color,"#191923",.96):mix(color,"#FFFFFF",.96),
    "--paper":dark?mix(color,"#21212B",.94):"#FFFFFF",
    "--ink":dark?"#F3EFFA":mix(color,"#171522",.94),
    "--muted":dark?"#C3C1CD":"#5F5C6B",
    "--forest":dark?mix(color,"#FFFFFF",.56):deep,
    "--soft":dark?mix(color,"#25232E",.84):mix(color,"#FFFFFF",.66),
    "--border":dark?mix(color,"#34323E",.89):mix(color,"#E9E7EF",.82),
    "--sidebar":dark?mix(color,"#211F2D",.92):mix(color,"#FFFFFF",.76),
  };
  if(id==="lavender"){
    Object.assign(tokens,dark ? {"--bg":"#1B1926","--paper":"#292537","--ink":"#F3EFFA","--forest":"#DED8FA","--soft":"#39344F","--border":"#40394E","--sidebar":"#252136"} : {"--bg":"#FAF9FD","--paper":"#FFFFFF","--ink":"#252139","--forest":"#57478A","--soft":"#DED8FA","--border":"#E9E5F3","--sidebar":"#F0ECFB"});
    Object.assign(tokens,{"--lavender":"#B9ACF5","--lavender-hover":"#C6BBF7","--theme-active":"#D6C8FB","--theme-active-ink":"#43336C","--theme-brand":"#DED3FA"});
  }
  tokens["--theme-accent"]=accessible(tokens["--theme-accent"],tokens["--paper"],dark?"#FFFFFF":"#171522");
  return tokens;
}
