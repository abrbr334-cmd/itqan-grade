import { type Store, type Row } from '../server/billing/store';
// Atomic staged writes and serialized commits, with rollback on errors.
export class MemoryStore implements Store {
  data = new Map<string, Row>();
  private lock: Promise<any> = Promise.resolve();
  async get(path: string) { return structuredClone(this.data.get(path)); }
  async list(collection: string, field?: string, value?: any) {
    return [...this.data].filter(([k,v]) => k.startsWith(collection+'/') && k.split('/').length===2 && (!field || v[field] === value))
      .map(([k,v]) => ({...structuredClone(v),_id:k.split('/')[1]}));
  }
  async set(path: string, value: Row) { this.data.set(path,structuredClone(value)); }
  async atomic<T>(fn: any): Promise<T> {
    const run=this.lock.then(async()=>{
      const writes=new Map<string,Row>();
      const result=await fn({get:this.get.bind(this),list:this.list.bind(this),set:(p:string,v:Row)=>writes.set(p,structuredClone(v))});
      for(const [p,v] of writes) this.data.set(p,v);
      return result;
    });
    this.lock=run.catch(()=>{});return run;
  }
}
