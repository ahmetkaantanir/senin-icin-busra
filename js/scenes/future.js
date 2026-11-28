import { CONTENT } from '../data/content.js';
import { createCollection } from './collection.js';
export const create=context=>createCollection(context,'future',CONTENT.future);
