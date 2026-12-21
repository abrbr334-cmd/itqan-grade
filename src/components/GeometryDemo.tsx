import React, { useState } from 'react';
import type { Lesson } from '../types';

const teal = '#096955';
const amber = '#a35013';

function Transversal() {
  const [angle, setAngle] = useState(65);
  const radians = angle * Math.PI / 180;
  // A transversal through the center intersects the parallels at y=45 and y=135.
  const at = (y: number) => 160 + (90 - y) / Math.tan(radians);
  const x = at(45), z = at(135);
  const dx = 32 * Math.cos(radians), dy = 32 * Math.sin(radians);
  return <>
    <h3 className="font-bold">حرّك القاطع بين المستقيمين المتوازيين</h3>
    <svg viewBox="0 0 320 180" className="w-full max-w-md mx-auto" role="img" aria-label="زاويتان متبادلتان داخليًا باللون الأخضر وزاوية متحالفة بالبرتقالي">
      <g strokeWidth="1.6" fillOpacity=".17">
        <path stroke={teal} fill={teal} d={`M${x} 45 h-32 A32 32 0 0 0 ${x-dx} ${45+dy} Z`} />
        <path stroke={teal} fill={teal} d={`M${z} 135 h32 A32 32 0 0 0 ${z+dx} ${135-dy} Z`} />
        <path stroke={amber} fill={amber} d={`M${z} 135 h-32 A32 32 0 0 1 ${z+dx} ${135-dy} Z`} />
      </g>
      <path stroke="#243747" strokeWidth="2" d={`M12 45 H308 M12 135 H308 M${at(7)} 7 L${at(173)} 173`} />
      <g fontSize="14" fontWeight="bold" textAnchor="middle" direction="ltr">
        <text x={x-53} y="62" fill={teal}>{angle}°</text>
        <text x={z+53} y="126" fill={teal}>{angle}°</text>
        <text x={z-53} y="126" fill={amber}>{180-angle}°</text>
      </g>
    </svg>
    <label className="block">قياس الزاوية الأولى <bdi dir="ltr">{angle}°</bdi>
      <input type="range" aria-label="قياس الزاوية الأولى" dir="ltr" min="35" max="145"
        value={angle} onChange={e => setAngle(+e.target.value)} className="block w-full h-9 accent-teal-800" />
    </label>
    <p aria-live="polite">المتبادلتان متساويتان، ومجموع المتحالفتين <bdi dir="ltr">{angle}° + {180-angle}° = 180°</bdi>.</p>
  </>;
}

function TriangleRange() {
  const [length, setLength] = useState(7);
  const first = length - 3, second = 13 - length;
  const x = (n: number) => 30 + n * 17;
  const y = (n: number) => 160 - n * 10;
  const valid = first > 0 && second > 0;
  return <>
    <h3 className="font-bold">جرّب ضلعًا ثالثًا مع الضلعين 5 و8</h3>
    <svg viewBox="0 0 320 214" className="w-full max-w-md mx-auto" role="img" aria-label="منحنيان يحددان الأطوال المقبولة عندما تكون القيمتان فوق المحور الأفقي" direction="ltr">
      <rect x={x(3)} y="16" width={x(13)-x(3)} height="144" fill="#dbefe7" />
      <g stroke="#d3dcd9">
        {[0, 5, 10].map(n => <path key={n} d={`M30 ${y(n)} H285`} />)}
      </g>
      <path stroke="#243747" strokeWidth="1.5" d="M30 10 V196 M20 160 H304" />
      <g fontSize="12" fill="#273e49" textAnchor="middle">
        {[0, 3, 8, 13, 15].map(n => <text key={n} x={x(n)} y="208">{n}</text>)}
        {[5, 10].map(n => <text key={n} x="14" y={y(n)+4}>{n}</text>)}
        <text x="310" y="154">X</text>
      </g>
      <path d="M30 190 L285 40" stroke={teal} strokeWidth="2.4" />
      <path d="M30 30 L285 180" stroke={amber} strokeWidth="2.4" />
      {[3,13].map(n => <circle key={n} cx={x(n)} cy="160" r="4" fill="white" stroke="#243747" strokeWidth="1.5" />)}
      <path stroke="#243747" strokeDasharray="4 4" d={`M${x(length)} 10 V195`} />
      <circle cx={x(length)} cy={y(first)} r="5" fill={teal} stroke="white" />
      <circle cx={x(length)} cy={y(second)} r="4" fill={amber} stroke="white" />
    </svg>
    <div className="flex flex-wrap justify-around font-bold gap-2" dir="ltr">
      <span style={{color: teal}}>X − 3 = {first}</span>
      <span style={{color: amber}}>13 − X = {second}</span>
    </div>
    <label className="block">طول الضلع الثالث <bdi dir="ltr">X = {length}</bdi>
      <input type="range" aria-label="طول الضلع الثالث" min="0.5" max="15" step="0.5" dir="ltr"
        value={length} onChange={e => setLength(+e.target.value)} className="block w-full h-9 accent-teal-800" />
    </label>
    <p aria-live="polite">{valid ? 'يمكن تكوين مثلث لأن القيمتين موجبتان.' :
      first === 0 || second === 0 ? 'إحدى القيمتين صفر. تقع الرؤوس على مستقيم واحد فلا يتكوّن مثلث.' :
      'إحدى القيمتين سالبة. مجموع الضلعين الأقصر أقل من طول الضلع الأكبر.'}</p>
  </>;
}

export function GeometryDemo({ demo }: { demo: Lesson['demo'] }) {
  if (!demo) return null;
  return <section className="my-5 rounded-xl border border-stone-200 p-4 bg-stone-50 text-sm leading-loose">
    {demo === 'transversal' ? <Transversal /> : <TriangleRange />}
  </section>;
}
