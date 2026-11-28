import { StateManager } from '../js/core/state-manager.js';
import { CONTENT } from '../js/data/content.js';
export function testState() {
  const s=new StateManager();s.discover('flowers','flower-01');s.discover('flowers','flower-01');
  if(s.discoveredFlowers.size!==1)throw new Error('Yinelenen lale sayıldı');
  if(s.discover('flowers','unknown')||s.discoveredFlowers.size!==1)throw new Error('Geçersiz lale sayıldı');
  for(const f of CONTENT.flowers)s.discover('flowers',f.id);
  for(const star of CONTENT.stars){s.discover('stars',star.id);s.discover('stars',star.id);}
  if(s.discoveredFlowers.size!==24||s.discoveredStars.size!==13)throw new Error('Keşif sayısı yanlış');
  s.soundEnabled=true;s.reducedMotion=true;s.reset();
  if(s.discoveredFlowers.size||s.discoveredStars.size||s.letterOpened||!s.soundEnabled||!s.reducedMotion)throw new Error('Sıfırlama tercihleri korumadı');
  return 'Benzersiz keşif, geçersiz kimlik, 24/13 tamamlama, sıfırlama ve tercih koruma geçti.';
}
