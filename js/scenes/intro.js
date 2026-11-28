import { decorateGarden } from '../effects/tulips.js';
import { $ } from '../utils/dom.js';
export function create() { return { init() { decorateGarden($('.intro-garden'),'intro'); } }; }
