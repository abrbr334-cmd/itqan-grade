import test from 'node:test';
import assert from 'node:assert/strict';
import {discoverBillingCatalog} from '../server/billing/discovery';
const fixture=()=>{
 const env:any={GUMROAD_AUTO_CONFIGURE:'true',PAYMENTS_MODE:'test',GUMROAD_ACCESS_TOKEN:'fixture-catalog-token',GUMROAD_STANDARD_URL:'https://ndzt.gumroad.com/l/itqan-standard',GUMROAD_PLUS_URL:'https://ndzt.gumroad.com/l/cjbpey',GUMROAD_PRO_URL:'https://ndzt.gumroad.com/l/eijng'};
 const products=[{id:'standard-api-id',short_url:env.GUMROAD_STANDARD_URL},{id:'plus-api-id',short_url:env.GUMROAD_PLUS_URL},{id:'pro-api-id',short_url:env.GUMROAD_PRO_URL}];
 const client={request:async(path:string)=>path==='/products'?{products}:{user:{id:'merchant-api-id'}}};
 return {env,products,client};
};
test('catalog discovery maps exact merchant URLs to API IDs without sending tokens to the browser',async()=>{
 const f=fixture();assert(await discoverBillingCatalog(f.env,f.client));
 assert.equal(f.env.GUMROAD_STANDARD_PRODUCT_ID,'standard-api-id');assert.equal(f.env.GUMROAD_PLUS_PRODUCT_ID,'plus-api-id');assert.equal(f.env.GUMROAD_PRO_PRODUCT_ID,'pro-api-id');assert.equal(f.env.GUMROAD_SELLER_ID,'merchant-api-id');
});
test('catalog discovery requires explicit opt-in and never overwrites a configured catalog',async()=>{
 const f=fixture();f.env.GUMROAD_AUTO_CONFIGURE='false';assert.equal(await discoverBillingCatalog(f.env,f.client),false);
 f.env.GUMROAD_AUTO_CONFIGURE='true';await discoverBillingCatalog(f.env,f.client);
 assert.equal(await discoverBillingCatalog(f.env,{request:async()=>{throw new Error('unexpected network');}}),false);
});
test('legacy seller id and merchant purchaser id remain distinct and cannot be replaced',async()=>{
 const f=fixture();const client={request:async(path:string)=>path==='/products'?{products:f.products}:{user:{id:'external-user-id',user_id:'legacy-seller-id'}}};
 await discoverBillingCatalog(f.env,client);assert.equal(f.env.GUMROAD_SELLER_ID,'legacy-seller-id');assert.equal(f.env.GUMROAD_MERCHANT_USER_ID,'external-user-id');
 delete f.env.GUMROAD_PLUS_PRODUCT_ID;f.env.GUMROAD_MERCHANT_USER_ID='another-user';
 await assert.rejects(()=>discoverBillingCatalog(f.env,client),/MERCHANT_USER_ID_MISMATCH/);
});
test('catalog discovery cannot attach another seller or partially apply missing products',async()=>{
 const f=fixture();f.env.GUMROAD_SELLER_ID='other';await assert.rejects(()=>discoverBillingCatalog(f.env,f.client),/SELLER_ID_MISMATCH/);
 delete f.env.GUMROAD_SELLER_ID;f.products.pop();await assert.rejects(()=>discoverBillingCatalog(f.env,f.client),/PRODUCT_MAPPING_UNAVAILABLE/);
 assert.equal(f.env.GUMROAD_STANDARD_PRODUCT_ID,undefined);assert.equal(f.env.GUMROAD_SELLER_ID,undefined);
});
test('catalog discovery rejects ambiguous or unsafe product mappings',async()=>{
 const f=fixture();f.products.push({...f.products[0]});await assert.rejects(()=>discoverBillingCatalog(f.env,f.client),/PRODUCT_MAPPING_UNAVAILABLE/);
 f.env.GUMROAD_PRO_URL='https://attacker.example/l/eijng';await assert.rejects(()=>discoverBillingCatalog(f.env,f.client),/CATALOG_URLS_REQUIRED/);
});
