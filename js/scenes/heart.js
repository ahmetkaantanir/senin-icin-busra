import { ParticleHeart } from '../effects/particles.js';
import { $ } from '../utils/dom.js';
export function create(context) {const heart=new ParticleHeart($('#heart-canvas'),context);return {init() {$('#scatter-heart').addEventListener('click',() => {heart.scatter();context.audio.chime('flower');});},enter() {heart.start();},exit() {heart.stop();},refresh() {heart.refresh();},reset() {heart.formed=false;}};}
