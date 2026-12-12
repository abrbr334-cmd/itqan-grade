import {GumroadGateway} from './gumroad';
import {EVENTS,type BillingService} from './service';
interface SubscriptionClient { request(path:string,method?:string,params?:Record<string,string>):Promise<any>; }
export async function registerBillingWebhooks(service:BillingService,baseUrl:string,client?:SubscriptionClient) {
  if(!service.config.configured || service.config.mode==='disabled') throw new Error('BILLING_NOT_CONFIGURED');
  const base=new URL(baseUrl);
  if(base.protocol!=='https:'||base.username||base.password||base.search||base.hash) throw new Error('HTTPS_APP_BASE_URL_REQUIRED');
  const endpoint=new URL('/api/billing/gumroad/webhook',base);
  endpoint.searchParams.set('token',service.config.secret);
  const gateway=client||service.gateway as GumroadGateway;
  let created=0;
  for(const resource_name of EVENTS) {
    const current=await gateway.request('/resource_subscriptions','GET',{resource_name});
    if(!Array.isArray(current.resource_subscriptions)) throw new Error('INVALID_RESOURCE_SUBSCRIPTIONS');
    if(!current.resource_subscriptions.some((v:any)=>v.post_url===endpoint.toString())) {
      await gateway.request('/resource_subscriptions','PUT',{resource_name,post_url:endpoint.toString()});created++;
    }
  }
  return {created,events:EVENTS.length};
}
