import React, { memo, useId } from 'react';

// Fixed seeds keep every pine, ridge and reflection in place across renders.
function sequence(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

type Point = [number, number];

// Subdivide the skyline into successively smaller crags.
function ridge(points: Point[], seed: number) {
  const random = sequence(seed);
  function edge([x, y]: Point, [u, v]: Point): string {
    if (u - x < 4) return `L${u} ${v}`;
    const middle: Point = [Math.round((x + u) / 2), Math.round((y + v) / 2 + (random() - .5) * (u - x) * .28)];
    return edge([x, y], middle) + edge(middle, [u, v]);
  }
  return 'M' + points[0].join(' ') + points.slice(1).map((p, i) => edge(points[i], p)).join('') + 'V469H0Z';
}

// All the trees on a bank share a single path, including the distant tree line.
function bank(points: Point[], height: number, spacing: number, seed: number) {
  const random = sequence(seed);
  const y = points[points.length - 1][1];
  let path = 'M' + points.join('L') + 'V' + y + 'H' + points[0][0] + 'Z';
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    for (let x = x0; x < x1; x += spacing * (.65 + random())) {
      const base = Math.round(y0 + (x - x0) / (x1 - x0) * (y1 - y0));
      const h = Math.round(height * (.19 + random() ** 2) * (.18 + .82 * Math.min(1, (y - base) / height * 2)));
      const w = Math.max(1, Math.round(h * (.07 + random() * .12)));
      path += `M${Math.round(x) - w} ${base + 1}l${w} -${h} ${w} ${h}Z`;
    }
  }
  return path;
}

const peaks = ridge([[0,232],[137,280],[213,208],[245,224],[297,167],[341,217],[356,218],[402,265],[469,303],[491,276],[521,288],[656,160],[681,183],[704,172],[825,272],[1000,100],[1200,254]], 19);
const hills = ridge([[0,200],[155,295],[208,285],[297,307],[390,366],[455,344],[507,353],[682,282],[824,215],[956,247],[1200,108]], 78);
const distantWoods = bank([[0,303],[140,325],[231,370],[382,401],[441,430],[532,396],[631,384],[740,330],[1200,180],[1200,459]], 17, 3, 31);
const east = bank([[503,455],[574,438],[646,403],[710,397],[835,330],[969,287],[1200,215],[1200,466]], 43, 5, 23);
const west = bank([[0,308],[115,347],[177,384],[244,399],[303,440],[372,453],[405,470]], 45, 5, 5);
const nearEast = bank([[683,494],[731,476],[840,456],[922,381],[1022,358],[1200,292],[1200,495]], 78, 7, 11);
const nearWest = bank([[0,348],[65,396],[138,422],[175,459],[235,472],[279,493]], 87, 7, 638);

// Broken horizontal strokes catch the light beneath the sun.
function ripples(seed: number, gold: boolean) {
  const random = sequence(seed);
  let path = '';
  for (let i = 0; i < 95; i++) {
    const depth = random();
    const x = gold ? 444 + (random() - .5) * (60 + depth * 176) : random() * 1200;
    const w = (random() * 35 + 4) * (.45 + depth) * (gold ? 1 : 2);
    path += `M${Math.round(x - w / 2)} ${Math.round(460 + depth * 240)}h${Math.round(w)}`;
  }
  return path;
}
const water = ripples(17, false);
const sunlight = [ripples(124, true), ripples(256, true)];

export const LakeScene = memo(function LakeScene() {
  const id = useId();
  const paint = (suffix: string) => `url(#${id}-${suffix})`;
  return (
    <div className="lake-scene" aria-hidden="true">
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id={id+'-sky'} x2="0" y2="1">
            <stop stopColor="#538d9b" />
            <stop offset=".34" stopColor="#bed7cb" />
            <stop offset=".68" stopColor="#ffe0ae" />
            <stop offset="1" stopColor="#f2b381" />
          </linearGradient>
          <radialGradient id={id+'-glow'}>
            <stop stopColor="#fff9d2" />
            <stop offset=".27" stopColor="#ffe4aa" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffc599" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id+'-stone'} x2=".14" y2="1">
            <stop stopColor="#758f9c" />
            <stop offset=".59" stopColor="#e6bc9d" />
            <stop offset="1" stopColor="#ffedc6" />
          </linearGradient>
          <linearGradient id={id+'-mist'} x2="0" y2="1">
            <stop stopColor="#256675" />
            <stop offset=".65" stopColor="#78a7a4" />
            <stop offset="1" stopColor="#f0dfb7" />
          </linearGradient>
          <linearGradient id={id+'-forest'} x2="0" y2="1">
            <stop stopColor="#154955" />
            <stop offset=".7" stopColor="#397878" />
            <stop offset="1" stopColor="#a1bdb0" />
          </linearGradient>
          <linearGradient id={id+'-lake'} x2="0" y2="1">
            <stop stopColor="#f6e6bc" />
            <stop offset=".2" stopColor="#96c5ba" />
            <stop offset=".67" stopColor="#428e94" />
            <stop offset="1" stopColor="#215968" />
          </linearGradient>
          <radialGradient id={id+'-reflection'}>
            <stop stopColor="#ffdf95" stopOpacity=".95" />
            <stop offset="1" stopColor="#ffda91" stopOpacity="0" />
          </radialGradient>
          <path id={id+'-pine'} d="M2 0L1-90H-1L-2 0ZM0-100L-3-83 -1-84 -7-74 -4-74 -10-64 -4-67 -11-54 -6-56 -14-46 -7-48 -16-35 -8-38 -19-25 -9-28 -21-15 -14-16 -18-11 -6-14 0-12 4-15 20-10 12-19 18-18 8-30 17-27 8-40 15-36 7-49 13-46 6-57 10-56 4-68 9-64 4-77 6-74 2-86 3-84Z" />
          <path id={id+'-bird'} d="M-13-4Q-5-5 0 0Q4-7 14-7Q6-5 0 3Q-6-2-13-4" />
          <path id={id+'-west'} d={west} fill={paint('forest')} />
          <path id={id+'-east'} d={east} fill={paint('forest')} />
          <path id={id+'-nearWest'} d={nearWest} fill="#205864" />
          <path id={id+'-nearEast'} d={nearEast} fill="#1c535b" />
        </defs>
        <path fill={paint('sky')} d="M0 0h1200v460H0Z" />
        <circle fill={paint('glow')} cx="444" cy="198" r="360" />
        <circle fill="#fffde0" cx="444" cy="198" r="52" />
        <g className="lake-clouds" fill="#fff5d8" opacity=".52">
          <path d="M-180 121Q-58 117 7 99Q40 91 79 100Q131 77 164 89Q187 93 201 104Q239 96 271 109L343 118Q189 115 115 126T-180 121M278 136Q325 126 366 134L436 138Z" />
          <path d="M468 190L562 181Q580 163 610 169Q641 151 687 163Q715 166 744 177L886 187Q690 179 570 190ZM553 125Q662 103 712 114Q757 94 791 101L1078 105Z" />
        </g>
        <g className="lake-haze" opacity=".68" fill="#fff5d7">
          <path d="M52 228Q200 218 255 215T390 220L487 222Q241 236 52 228M270 242Q419 233 571 238Q528 243 270 242" />
        </g>
        <g className="lake-flock" fill="#34565b">
          <use href={'#'+id+'-bird'} transform="translate(529 115) scale(.8)" />
          <use href={'#'+id+'-bird'} transform="translate(564 92) rotate(14)" />
          <use href={'#'+id+'-bird'} transform="translate(598 102) scale(.55)" />
          <use href={'#'+id+'-bird'} transform="translate(499 130) scale(.4)" />
          <use href={'#'+id+'-bird'} transform="translate(624 84) scale(.38)" />
        </g>
        <path d={peaks} fill={paint('stone')} />
        <path fill="#ffe8c6" opacity=".9" d="M297 167L341 217L356 218L402 265L361 242L340 240L354 258L313 211L319 233L293 192L274 206ZM656 160L644 192L622 222L634 198L590 252L602 224L542 275ZM704 172L678 208L683 190L659 209L681 183Z" />
        <path d={hills} fill={paint('mist')} />
        <path d={distantWoods} fill={paint('forest')} />
        <path fill={paint('lake')} d="M0 458H1200V700H0Z" />
        <ellipse cx="444" cy="465" rx="165" ry="294" fill={paint('reflection')} />
        <g opacity=".4">
          <use href={'#'+id+'-west'} transform="translate(0 752) scale(1 -.6)" />
          <use href={'#'+id+'-east'} transform="translate(0 745.6) scale(1 -.6)" />
          <use href={'#'+id+'-nearWest'} transform="translate(0 788.8) scale(1 -.6)" />
          <use href={'#'+id+'-nearEast'} transform="translate(0 792) scale(1 -.6)" />
        </g>
        <g stroke="#fffada" fill="none" strokeLinecap="round">
          <path d={water} opacity=".32" />
          <path className="lake-glint" d={sunlight[0]} strokeWidth="2" />
          <path className="lake-glint lake-glint-alt" d={sunlight[1]} strokeWidth="1.5" />
        </g>
        <use href={'#'+id+'-west'} />
        <use href={'#'+id+'-east'} />
        <use href={'#'+id+'-nearWest'} />
        <use href={'#'+id+'-nearEast'} />
        <g className="lake-sail">
          <path fill="#235058" opacity=".35" d="M543 553h74l-9 4h-34l24 3h-49ZM581 560l20 34-19-4ZM576 561l-26 18 26 19Z"/>
          <path stroke="#24484c" strokeWidth="2" d="M579 462v82"/>
          <path fill="#ffefc3" d="M576 471Q545 510 545 535L576 529ZM582 484L607 535L582 531Z"/>
          <path fill="#ebc18a" d="M576 471Q550 512 556 533L545 535Q545 510 576 471"/>
          <path fill="#ed9f65" d="M580 462l18 4-18 3Z" />
          <path fill="#143c45" d="M536 539Q577 544 617 538L607 550H550Z" />
          <path stroke="#fff6d1" d="M525 551h110"/>
        </g>
        <g fill="#113d47">
          <path d="M0 472Q130 497 188 555L254 563L289 581L349 590L247 597L194 610L0 612ZM1200 456L950 509L846 550L748 569L1200 583Z" />
          <use href={'#'+id+'-pine'} transform="translate(39 526) scale(3.25)" />
          <use href={'#'+id+'-pine'} transform="translate(102 535) scale(2.1)" />
          <use href={'#'+id+'-pine'} transform="translate(155 559) scale(1.45)" />
          <use href={'#'+id+'-pine'} transform="translate(183 563) scale(.97)" />
          <use href={'#'+id+'-pine'} transform="translate(220 571) scale(.74)" />
          <use href={'#'+id+'-pine'} transform="translate(866 556) scale(1.56)" />
          <use href={'#'+id+'-pine'} transform="translate(920 544) scale(2.1)" />
        </g>
        <path opacity=".5" fill="#123f49" d="M0 603L324 595L175 613L217 618L0 661ZM1200 576H765L854 590L788 596L1200 663Z" />
        <g fill="#0b2e36">
          <path d="M0 524L159 612L225 625L293 667L374 687L432 700H0ZM1200 401L891 572L723 628L584 700H1200Z"/>
          <use href={'#'+id+'-pine'} transform="translate(0 643) scale(5.35)" />
          <use href={'#'+id+'-pine'} transform="translate(82 656) scale(2.45)" />
          <use href={'#'+id+'-pine'} transform="translate(131 635) scale(1.57)" />
          <use href={'#'+id+'-pine'} transform="translate(262 685) scale(1.43)" />
          <use href={'#'+id+'-pine'} transform="translate(291 696) scale(.92)" />
          <use href={'#'+id+'-pine'} transform="translate(764 664) scale(1.35)" />
          <use href={'#'+id+'-pine'} transform="translate(815 643) scale(2.25)" />
          <use href={'#'+id+'-pine'} transform="translate(981 594) scale(4.6)" />
        </g>
      </svg>
    </div>
  );
});
