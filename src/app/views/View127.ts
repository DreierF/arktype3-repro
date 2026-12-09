import { part0 } from './view127/Part0.ts';
import { part1 } from './view127/Part1.ts';
import { part2 } from './view127/Part2.ts';
import { part3 } from './view127/Part3.ts';
import { part4 } from './view127/Part4.ts';
import { part5 } from './view127/Part5.ts';
import { part6 } from './view127/Part6.ts';
import { part7 } from './view127/Part7.ts';
import { part8 } from './view127/Part8.ts';
import { part9 } from './view127/Part9.ts';
import { part10 } from './view127/Part10.ts';
import { part11 } from './view127/Part11.ts';

/** Renders the user show view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('show'), part1('show'), part2('show'), part3('show'), part4('show'), part5('show'), part6('show'), part7('show'), part8('show'), part9('show'), part10('show'), part11('show')].join('\n');
}
