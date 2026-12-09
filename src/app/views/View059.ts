import { part0 } from './view059/Part0.ts';
import { part1 } from './view059/Part1.ts';
import { part2 } from './view059/Part2.ts';
import { part3 } from './view059/Part3.ts';
import { part4 } from './view059/Part4.ts';
import { part5 } from './view059/Part5.ts';
import { part6 } from './view059/Part6.ts';
import { part7 } from './view059/Part7.ts';
import { part8 } from './view059/Part8.ts';
import { part9 } from './view059/Part9.ts';
import { part10 } from './view059/Part10.ts';
import { part11 } from './view059/Part11.ts';

/** Renders the measures run-query view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('run-query'), part1('run-query'), part2('run-query'), part3('run-query'), part4('run-query'), part5('run-query'), part6('run-query'), part7('run-query'), part8('run-query'), part9('run-query'), part10('run-query'), part11('run-query')].join('\n');
}
