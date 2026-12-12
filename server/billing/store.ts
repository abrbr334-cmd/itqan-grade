import type { Firestore, Transaction } from 'firebase-admin/firestore';
export type Row = Record<string, any>;
export interface Reader {
  get(path: string): Promise<Row | undefined>;
  list(collection: string, field?: string, value?: any): Promise<Row[]>;
}
export interface Atomic extends Reader { set(path: string, value: Row): void; }
export interface Store extends Reader {
  set(path: string, value: Row): Promise<void>;
  atomic<T>(fn: (tx: Atomic) => Promise<T>): Promise<T>;
}
export class FirestoreStore implements Store {
  constructor(private db: Firestore) {}
  async get(path: string) { return (await this.db.doc(path).get()).data(); }
  async list(collection: string, field?: string, value?: any) {
    const q = field ? this.db.collection(collection).where(field, '==', value) : this.db.collection(collection);
    return (await q.get()).docs.map(d => ({ ...d.data(), _id: d.id }));
  }
  async set(path: string, value: Row) { await this.db.doc(path).set(value); }
  async atomic<T>(fn: (tx: Atomic) => Promise<T>) {
    return this.db.runTransaction(async (t: Transaction) => fn({
      get: async path => (await t.get(this.db.doc(path))).data(),
      list: async (collection, field, value) => {
        const q = field ? this.db.collection(collection).where(field, '==', value) : this.db.collection(collection);
        return (await t.get(q)).docs.map(d => ({ ...d.data(), _id: d.id }));
      },
      set: (path, value) => { t.set(this.db.doc(path), value); },
    }));
  }
}
