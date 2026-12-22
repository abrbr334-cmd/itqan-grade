import {GumroadGateway} from './gumroad';
import {validProductUrl} from './config';
interface CatalogClient { request(path:string):Promise<any>; }
// Opt-in discovery reads the merchant's catalog without exposing an API key to the browser.
// URLs remain an explicit allowlist. Never infer a plan from a product title or price alone.
export async function discoverBillingCatalog(env:NodeJS.ProcessEnv=process.env, client?:CatalogClient) {
  if(env.GUMROAD_AUTO_CONFIGURE!=='true' || env.PAYMENTS_MODE==='disabled' || !env.GUMROAD_ACCESS_TOKEN) return false;
  const names=['STANDARD','PLUS','PRO'];
  if(env.GUMROAD_SELLER_ID && env.GUMROAD_MERCHANT_USER_ID && names.every(n=>env[`GUMROAD_${n}_PRODUCT_ID`])) return false;
  const canonical=(raw:string)=>{const u=new URL(raw);return u.origin+u.pathname;};
  const urls=names.map(n=>env[`GUMROAD_${n}_URL`]||'');
  if(urls.some(u=>!validProductUrl(u)) || new Set(urls.map(canonical)).size!==3) throw new Error('CATALOG_URLS_REQUIRED');
  const gateway=client||new GumroadGateway(env.GUMROAD_ACCESS_TOKEN);
  const [catalog,account]=await Promise.all([gateway.request('/products'),gateway.request('/user')]);
  if(!Array.isArray(catalog.products)) throw new Error('INVALID_PRODUCT_CATALOG');
  // Sales use the legacy user_id, while purchaser_id uses the external id.
  const sellerId=account.user?.user_id||account.user?.id;
  const merchantUserId=account.user?.id||account.user?.user_id;
  if(typeof sellerId!=='string'||!sellerId) throw new Error('SELLER_ID_UNAVAILABLE');
  const mapped:Record<string,string>={GUMROAD_SELLER_ID:env.GUMROAD_SELLER_ID||sellerId,GUMROAD_MERCHANT_USER_ID:merchantUserId};
  if(env.GUMROAD_SELLER_ID && env.GUMROAD_SELLER_ID!==sellerId) throw new Error('SELLER_ID_MISMATCH');
  if(env.GUMROAD_MERCHANT_USER_ID && env.GUMROAD_MERCHANT_USER_ID!==merchantUserId) throw new Error('MERCHANT_USER_ID_MISMATCH');
  names.forEach((name,index)=>{
    const found=catalog.products.filter((p:any)=>{
      try{return typeof p.id==='string'&&canonical(p.short_url)===canonical(urls[index]);}catch{return false;}
    });
    if(found.length!==1) throw new Error('PRODUCT_MAPPING_UNAVAILABLE');
    const field=`GUMROAD_${name}_PRODUCT_ID`;
    if(env[field]&&env[field]!==found[0].id) throw new Error('PRODUCT_ID_MISMATCH');
    mapped[field]=env[field]||found[0].id;
  });
  Object.assign(env,mapped);
  return true;
}
