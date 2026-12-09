import { part0 } from './view033/Part0.ts';
import { part1 } from './view033/Part1.ts';
import { part2 } from './view033/Part2.ts';
import { part3 } from './view033/Part3.ts';

/** Renders the boards show view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('show'), part1('show'), part2('show'), part3('show')].join('\n');
}
