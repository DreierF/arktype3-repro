import { part0 } from './view001/Part0.ts';
import { part1 } from './view001/Part1.ts';
import { part2 } from './view001/Part2.ts';
import { part3 } from './view001/Part3.ts';
import { part4 } from './view001/Part4.ts';
import { part5 } from './view001/Part5.ts';
import { part6 } from './view001/Part6.ts';

/** Renders the events timeline view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('timeline'), part1('timeline'), part2('timeline'), part3('timeline'), part4('timeline'), part5('timeline'), part6('timeline')].join('\n');
}
