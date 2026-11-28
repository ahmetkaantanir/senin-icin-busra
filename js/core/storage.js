import { CONFIG,SCENES,LEGACY_SCENES } from '../config.js';
export function loadPreferences() {
  try { const d = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '{}'); return { reducedMotion: typeof d?.reducedMotion === 'boolean' ? d.reducedMotion : null, soundEnabled: d?.soundEnabled === true }; }
  catch { return { reducedMotion: null, soundEnabled: false }; }
}
export function savePreferences(p) { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify({ reducedMotion: !!p.reducedMotion, soundEnabled: !!p.soundEnabled })); return true; } catch { return false; } }
const progressKey='busra-world-v2-progress';
export function loadProgress(){try{const d=JSON.parse(localStorage.getItem(progressKey)||'null');return d&&(d.version===2||d.version===3)?d:null;}catch{return null;}}
export function saveProgress(state){try{localStorage.setItem(progressKey,JSON.stringify({version:3,currentScene:state.currentScene,currentSceneId:SCENES[state.currentScene],visitedIds:[...state.visitedScenes].map(i=>SCENES[i]),letterOpened:state.letterOpened,flowers:[...state.discoveredFlowers],stars:[...state.discoveredStars],visited:[...state.visitedScenes],achievements:[...state.achievements],jarSeen:[...state.jarSeen],butterflies:[...state.butterflies]}));return true;}catch{return false;}}
export function restoreProgress(state,data,content,sceneCount){if(!data)return;data=migrateProgress(data);const array=v=>Array.isArray(v)?v:[];state.currentScene=Number.isInteger(data.currentScene)&&data.currentScene>=0&&data.currentScene<sceneCount?data.currentScene:0;state.letterOpened=data.letterOpened===true;state.discoveredFlowers=new Set(array(data.flowers).filter(id=>content.flowers.some(f=>f.id===id)));state.discoveredStars=new Set(array(data.stars).filter(id=>content.stars.some(s=>s.id===id)));state.visitedScenes=new Set([0,...array(data.visited).filter(i=>Number.isInteger(i)&&i>=0&&i<sceneCount)]);state.achievements=new Set(array(data.achievements).filter(id=>typeof id==='string'&&id.length<60));state.jarSeen=new Set(array(data.jarSeen).filter(i=>Number.isInteger(i)&&i>=0&&i<100));state.butterflies=new Set(array(data.butterflies).filter(i=>Number.isInteger(i)&&i>=0&&i<6));}

function migrateProgress(data){
  if(data.version===2){return {...data,currentScene:Math.max(0,SCENES.indexOf(LEGACY_SCENES[data.currentScene])),visited:(Array.isArray(data.visited)?data.visited:[]).map(i=>SCENES.indexOf(LEGACY_SCENES[i])).filter(i=>i>=0)};}
  if(data.version===3){return {...data,currentScene:Math.max(0,SCENES.indexOf(data.currentSceneId)),visited:(Array.isArray(data.visitedIds)?data.visitedIds:[]).map(id=>SCENES.indexOf(id)).filter(i=>i>=0)};}
  return data;
}