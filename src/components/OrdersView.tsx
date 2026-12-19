import React, {useEffect,useState,useRef} from 'react';
import {RefreshCw,ShoppingBag} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
const labels:Record<string,string>={paid:'مدفوعة',refunded:'مستردة بالكامل',partially_refunded:'مستردة جزئيًا',disputed:'نزاع على الدفعة'};
export function OrdersView() {
  const auth=useAuth();
  const uidRef=useRef(auth.firebaseUser?.uid);
  uidRef.current=auth.firebaseUser?.uid;
  const [storedOrders,setOrders]=useState<any[]>([]);
  const [owner,setOwner]=useState<string|undefined>();
  const orders=owner===auth.firebaseUser?.uid?storedOrders:[];
  const [next,setNext]=useState<string|null>(null);
  const [mode,setMode]=useState('');
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const load=async(cursor?:string)=>{
    if(!auth.firebaseUser) return;
    setBusy(true);setError('');
    const uid=auth.firebaseUser.uid;
    try{
      const token=await auth.firebaseUser.getIdToken();
      const r=await fetch('/api/account/orders'+(cursor?'?cursor='+encodeURIComponent(cursor):''),{headers:{Authorization:`Bearer ${token}`}});
      const d=await r.json();if(!r.ok)throw new Error(d.error);
      if(uidRef.current!==uid)return;
      setOwner(uid);
      setOrders(p=>cursor?[...p,...d.orders]:d.orders);setNext(d.nextCursor);setMode(d.mode);
      await auth.refreshSubscription();
    }catch(e){if(uidRef.current===uid)setError(e instanceof Error?e.message:'تعذر تحميل الطلبات.');}finally{if(uidRef.current===uid)setBusy(false);}
  };
  useEffect(()=>{setOrders([]);void load();},[auth.firebaseUser?.uid]);
  return <section className="account-orders"><span className="eyebrow">سجل حسابك</span><h1>الطلبات والمدفوعات</h1>
    <p>كل دفعة وتجديد وحالة الاسترداد بعد التحقق من بوابة الدفع.</p>
    {!auth.firebaseUser?<p>سجّل الدخول لعرض طلباتك.</p>:<>
      {mode==='test'&&<p className="billing-test-note">سجل تجريبي — لا توجد مبالغ محصّلة من هذه العمليات.</p>}
      <button className="back-link" disabled={busy} onClick={()=>load()}><RefreshCw size={16}/>{busy?'جارٍ التحديث…':'تحديث الطلبات والاشتراك'}</button>
      {error&&<p role="alert" className="checkout-error">{error}</p>}
      {orders.length>0?<div className="orders-table-wrap"><table className="orders-table"><thead><tr><th>الباقة</th><th>التاريخ</th><th>مبلغ العملية</th><th>الحالة</th><th>العملية</th></tr></thead><tbody>
        {orders.map(o=><tr key={o.saleId}><td>{o.planName}</td><td>{new Date(o.createdAt).toLocaleDateString('ar-SA')}</td><td><bdi>{new Intl.NumberFormat('ar-SA',{style:'currency',currency:o.currency}).format(o.amountCents/100)}</bdi>{o.mode==='test'&&<small>تجريبي</small>}</td><td>{labels[o.status]||o.status}</td><td>{o.recurring?'تجديد شهري':'اشتراك جديد'}<small dir="ltr">{o.saleId}</small></td></tr>)}
      </tbody></table></div>:!busy&&<div className="account-empty"><ShoppingBag size={30}/><h2>لا توجد طلبات بعد</h2><p>تظهر دفعاتك هنا بعد وصول تأكيد الدفع.</p></div>}
      {next&&<button className="btn-dark" disabled={busy} onClick={()=>load(next)}>تحميل المزيد</button>}
      <div className="account-detail-card"><h2>إدارة الاشتراك</h2><p>استخدم «Subscription settings» في إيصال Gumroad لإلغاء التجديد أو تحديث وسيلة الدفع. تواصل مع صاحب المتجر لطلب الاسترداد؛ تُزامَن نتيجة المعالجة هنا تلقائيًا.</p>
        {auth.userAccount.subscription.cancelAtPeriodEnd&&<p>التجديد ملغى، والوصول متاح حتى {new Date(auth.userAccount.subscription.expiresAt).toLocaleDateString('ar-SA')}.</p>}
      </div>
    </>}
  </section>;
}
