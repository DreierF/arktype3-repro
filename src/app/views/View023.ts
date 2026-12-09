import { part0 } from './view023/Part0.ts';
import { part1 } from './view023/Part1.ts';
import { part2 } from './view023/Part2.ts';
import { part3 } from './view023/Part3.ts';
import { part4 } from './view023/Part4.ts';

/** Renders the reports names view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('names'), part1('names'), part2('names'), part3('names'), part4('names')].join('\n');
}
