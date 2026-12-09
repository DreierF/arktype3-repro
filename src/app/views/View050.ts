import { part0 } from './view050/Part0.ts';
import { part1 } from './view050/Part1.ts';
import { part2 } from './view050/Part2.ts';
import { part3 } from './view050/Part3.ts';
import { part4 } from './view050/Part4.ts';
import { part5 } from './view050/Part5.ts';
import { part6 } from './view050/Part6.ts';

/** Renders the items tagged view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('tagged'), part1('tagged'), part2('tagged'), part3('tagged'), part4('tagged'), part5('tagged'), part6('tagged')].join('\n');
}
