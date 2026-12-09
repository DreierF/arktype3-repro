import { part0 } from './view003/Part0.ts';
import { part1 } from './view003/Part1.ts';
import { part2 } from './view003/Part2.ts';
import { part3 } from './view003/Part3.ts';
import { part4 } from './view003/Part4.ts';
import { part5 } from './view003/Part5.ts';
import { part6 } from './view003/Part6.ts';
import { part7 } from './view003/Part7.ts';

/** Renders the events ticket view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('ticket'), part1('ticket'), part2('ticket'), part3('ticket'), part4('ticket'), part5('ticket'), part6('ticket'), part7('ticket')].join('\n');
}
