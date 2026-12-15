// Original axonometric drawing. The two wheels share the same belt tangents.
function driveDrawing() {
  const pi = Math.PI, tilt = .48, depth = 40;
  const a = [125, 137, 73], b = [398, 87, 111];
  const dx = b[0] - a[0], dy = (b[1] - a[1]) / tilt;
  const slope = Math.atan2(dy, dx);
  const normal = Math.acos((a[2]-b[2]) / Math.hypot(dx, dy));
  const rear = slope-normal, front = slope+normal;
  const point = ([x,y,r], t) => [x+r*Math.cos(t),y+tilt*r*Math.sin(t)];
  const arc = (wheel,t) => ' A'+wheel[2]+' '+wheel[2]*tilt+' 0 0 1 '+point(wheel,t);
  const rim = 'M'+point(a,pi)+arc(a,rear)+' L'+point(b,rear)+arc(b,0);
  const face = 'M'+point(b,0)+arc(b,front)+' L'+point(a,front)+arc(a,pi);
  const lower = (wheel,t) => {
    const [x,y]=point(wheel,t);
    return x+' '+(y+depth);
  };
  const backArc = (wheel,t) => ' A'+wheel[2]+' '+wheel[2]*tilt+' 0 0 0 '+lower(wheel,t);
  const side = face+'v'+depth+backArc(a,front)+' L'+lower(b,front)+backArc(b,0)+'Z';
  const repeat = (n, f) => Array.from({length:n}, (_,i)=>f(i)).join('');
  const lines = (d, heights) => heights.map(h=>`<path d="${d}" transform="translate(0 ${h})"/>`).join('');
  function wheel([x,y,r]) {
    const ring = (radius, z, fill='none') => `<ellipse cy="${z}" rx="${radius}" ry="${radius*tilt}" fill="${fill}"/>`;
    const metal = 'url(#metal)', blue = '#2866da';
    return `<g transform="translate(${x} ${y}) scale(${r/110})">
      ${ring(105,7,blue)}${ring(105,2,metal)}${ring(105,0,metal)}
      ${ring(99,0)}${ring(94,0,blue)}${ring(91,2)}${ring(86,4,metal)}
      <g transform="scale(1 .48)">
       ${repeat(90,i=>`<path transform="rotate(${4*i})" d="M0 -94v${i%5?3:6}" opacity=".7"/>`)}
       ${repeat(6,i=>`<g transform="rotate(${60*i+14})"><circle cy="-63" r="16" fill="#1252c7"/><circle cy="-63" r="13" stroke-opacity=".45"/><circle cx="31" cy="-53" r="4" fill="${blue}"/></g>`)}
      </g>
      ${ring(43,2,blue)}${ring(39,0,metal)}${ring(33,0,blue)}
      <path d="M-33 0v-18h66v18" fill="${blue}"/>
      ${ring(33,-18,metal)}${ring(30,-18)}${ring(19,-18,'#144db6')}${ring(16,-16)}
      <path d="M-55 -18H55 M0 -52V29" stroke-dasharray="9 4 2 4" opacity=".7"/>
    </g>`;
  }
  const [x1,y1]=point(a,rear),[x2,y2]=point(b,rear);
  return `<svg class="drive" aria-hidden="true" viewBox="0 0 560 240" fill="none" stroke="#d1edff" stroke-width="1" stroke-linejoin="round">
    <defs>
      <linearGradient id="metal" x2=".35" y2="1"><stop stop-color="#91c9ff"/><stop offset="1" stop-color="#4188ec"/></linearGradient>
      <linearGradient id="rubber"><stop stop-color="#1646ad"/><stop offset=".28" stop-color="#2963cc"/><stop offset=".77" stop-color="#1547ac"/><stop offset="1" stop-color="#317de2"/></linearGradient>
      <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 30V0H30" stroke-opacity=".21"/><path d="M0 3V0H3" stroke-opacity=".55"/></pattern>
    </defs>
    <rect x="-90" y="-100" width="800" height="480" fill="url(#grid)" stroke="none"/>
    <g opacity=".55" stroke-width=".8">
     <path d="M-15 165L605 52 M-12 136L488 -32 M-30 177L567 143 M125 37V253 M398 -10V256" stroke-dasharray="12 4 2 4"/>
     <path d="M40 74L351 17 M30 149L30 63 M351 44V6 M514 84h31 M514 127h31 M536 84v43 M125 231L398 181 M398 160v35"/>
     <path d="M40 74l9 -4 -2 5z M351 17l-9 4 1 -5z M536 84l-2 7h4z M536 127l-2 -7h4z" fill="white"/>
     <circle cx="125" cy="137" r="87" stroke-dasharray="3 4" opacity=".5"/>
     <ellipse cx="398" cy="87" rx="130" ry="63" stroke-dasharray="4 4"/>
    </g>
    <path d="${rim} ${face.slice(face.indexOf(' A'))}Z" transform="translate(0 48)" stroke="none" fill="#103db8" opacity=".25"/>
    <path d="M${x1} ${y1}L${x2} ${y2}v40L${x1} ${y1+40}Z" fill="url(#rubber)"/>
    <g stroke-width=".8">${repeat(34,i=>`<path transform="translate(${x1+(x2-x1)*i/34} ${y1+(y2-y1)*i/34})" d="M0 0l3 4 4 -1V41l-4 1 -3 -3Z M3 4v38" fill="#3c7ae0"/>`)}</g>
    ${lines(rim,[0,3])}${wheel(a)}${wheel(b)}
    <g transform="translate(0 40)"><path d="${face}" stroke-width="2"/></g>
    <path d="${side}" fill="url(#rubber)"/>
    ${lines(face,[2,5,35,38])}
    <g opacity=".38" stroke-width=".65">${lines(face,[8,11,14,17,20,23,26,29,32])}</g>
    <path d="M204 153L173 122H50 M459 153l26 35h59" opacity=".9"/>
    <g fill="white" stroke="none"><circle cx="204" cy="153" r="3"/><circle cx="459" cy="153" r="3"/><circle cx="50" cy="122" r="2"/><circle cx="544" cy="188" r="2"/></g>
  </svg>`;
}
