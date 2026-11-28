import { heartPoint,createHeartTargets,cubicBezier } from '../js/utils/math.js';
export function testMath() {
  const close=(a,b) => Math.abs(a-b)<.00001;
  const points=[{x:0,y:0},{x:0,y:10},{x:10,y:10},{x:10,y:0}],start=cubicBezier(0,...points),end=cubicBezier(1,...points),middle=cubicBezier(.5,...points);if(start.x!==0||end.x!==10||!close(middle.x,5)||!close(middle.y,7.5))throw new Error('Bézier eğrisi yanlış');
  if(!close(heartPoint(0).x,0)||!close(heartPoint(0).y,-5))throw new Error('Kalp üst noktası yanlış');
  const r=heartPoint(Math.PI/2),l=heartPoint(Math.PI*1.5);
  if(!close(r.x,16)||!close(l.x,-16)||!close(r.y,l.y))throw new Error('Kalp simetrisi yanlış');
  for(const [w,h] of [[280,290],[780,340]])for(const p of createHeartTargets(1000,w,h))if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<0||p.x>w||p.y<0||p.y>h)throw new Error('Kalp hedefi sınır dışında');
  return 'Kalp denklemi, simetri ve 2000 mobil/masaüstü hedef koordinatı geçti.';
}
