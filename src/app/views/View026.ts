import { part0 } from './view026/Part0.ts';
import { part1 } from './view026/Part1.ts';
import { part2 } from './view026/Part2.ts';
import { part3 } from './view026/Part3.ts';

/** Renders the reports strings view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('strings'), part1('strings'), part2('strings'), part3('strings')].join('\n');
}
