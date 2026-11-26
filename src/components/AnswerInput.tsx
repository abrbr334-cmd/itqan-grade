import React from 'react';
import { Question } from '../types';
export function AnswerInput({ question: q, value, onChange, disabled = false }: { question: Question; value: any; onChange: (v: any) => void; disabled?: boolean }) {
  if (q.type === 'mcq' || q.type === 'true-false') {
    const choices = q.type === 'true-false' ? [true, false] : (q.options || []).map((_, i) => i);
    return <div className="grid sm:grid-cols-2 gap-3">{choices.map((v, i) => <button type="button" key={i} disabled={disabled} aria-pressed={value === v} onClick={() => onChange(v)} className={`p-4 text-right border ${value === v ? 'bg-black text-white border-black' : 'bg-stone-50 border-stone-300'}`}>{q.type === 'true-false' ? (v ? 'صواب' : 'خطأ') : q.options?.[i]}</button>)}</div>;
  }
  if (q.type === 'matching') return <div className="space-y-3">{q.matchingPairs?.map(p => <label key={p.id} className="flex gap-4 items-center">{p.left}<select aria-label={p.left} disabled={disabled} value={value?.[p.id] || ''} onChange={e => onChange({ ...value, [p.id]: e.target.value })} className="p-3 border"><option value="">اختر المطابقة</option>{q.matchingPairs?.map(x => <option key={x.id} value={x.right}>{x.right}</option>)}</select></label>)}</div>;
  if (q.type === 'ordering') {
    const items: string[] = value || q.orderingItems || [];
    return <div>{items.map((item, i) => <div key={item} className="flex gap-3 p-2 border"><span>{i + 1}. {item}</span>{[-1, 1].map(delta => <button type="button" key={delta} disabled={disabled || i + delta < 0 || i + delta >= items.length} onClick={() => { const next = [...items]; [next[i], next[i + delta]] = [next[i + delta], next[i]]; onChange(next); }}>{delta < 0 ? '↑' : '↓'}</button>)}</div>)}<button disabled={disabled} onClick={() => onChange([...items])}>تأكيد الترتيب</button></div>;
  }
  return <textarea aria-label="إجابتك" disabled={disabled} value={value || ''} onChange={e => onChange(e.target.value)} placeholder="اكتب إجابتك هنا..." className="w-full min-h-28 p-4 border border-stone-300" />;
}
