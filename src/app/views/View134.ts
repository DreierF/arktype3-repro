import { part0 } from './view134/Part0.ts';
import { part1 } from './view134/Part1.ts';
import { part2 } from './view134/Part2.ts';
import { part3 } from './view134/Part3.ts';

/** Renders the user linked-accounts view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('linked-accounts'), part1('linked-accounts'), part2('linked-accounts'), part3('linked-accounts')].join('\n');
}
