import { part0 } from './view112/Part0.ts';
import { part1 } from './view112/Part1.ts';
import { part2 } from './view112/Part2.ts';
import { part3 } from './view112/Part3.ts';

/** Renders the system custom-log view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('custom-log'), part1('custom-log'), part2('custom-log'), part3('custom-log')].join('\n');
}
