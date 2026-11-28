import { CONTENT } from '../data/content.js';
import { $,element } from '../utils/dom.js';
export function create() {return {init() {CONTENT.poem.forEach((line,i) => {const row=element('div','poem-line');row.style.setProperty('--line-index',i);row.append(element('span','poem-letter',line.letter),element('p','',line.text));$('#acrostic-poem').append(row);});}};}
