import { part0 } from './view129/Part0.ts';
import { part1 } from './view129/Part1.ts';
import { part2 } from './view129/Part2.ts';
import { part3 } from './view129/Part3.ts';
import { part4 } from './view129/Part4.ts';
import { part5 } from './view129/Part5.ts';
import { part6 } from './view129/Part6.ts';
import { part7 } from './view129/Part7.ts';
import { part8 } from './view129/Part8.ts';
import { part9 } from './view129/Part9.ts';

/** Renders the user tokens view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('tokens'), part1('tokens'), part2('tokens'), part3('tokens'), part4('tokens'), part5('tokens'), part6('tokens'), part7('tokens'), part8('tokens'), part9('tokens')].join('\n');
}
