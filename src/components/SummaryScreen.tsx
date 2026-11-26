import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { StudyText } from './StudyText';
export function SummaryScreen({ title, text, onClose, source }: { title: string; text: string; onClose: () => void; source?: string }) {
 useEffect(() => { const previous = document.activeElement as HTMLElement; const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden'; const escape = (e: KeyboardEvent) => {if(e.key === 'Escape') onClose();}; window.addEventListener('keydown',escape); return () => {document.body.style.overflow = overflow;window.removeEventListener('keydown',escape);previous?.focus();}; }, [onClose]);
 return createPortal(<div role="dialog" aria-modal="true" aria-label={title} className="summary-screen fixed inset-0 z-[100] bg-stone-100 overflow-y-auto" dir="rtl"><div className="summary-toolbar sticky top-0 bg-black text-white p-4 flex gap-4 justify-between"><button autoFocus onClick={onClose}>رجوع للدرس</button><button onClick={() => window.print()}>طباعة / حفظ PDF</button></div><article className="summary-paper bg-white max-w-4xl mx-auto p-8 sm:p-12 my-6"><h1 className="text-2xl font-bold mb-4">{title}</h1>{source === 'local' && <p className="text-sm text-stone-500 mb-4">ملخص مستخرج من نص الدرس — خدمة الذكاء الاصطناعي غير متاحة حالياً.</p>}<StudyText text={text} /></article></div>, document.body);
}
