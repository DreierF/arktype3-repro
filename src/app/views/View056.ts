import { part0 } from './view056/Part0.ts';
import { part1 } from './view056/Part1.ts';
import { part2 } from './view056/Part2.ts';
import { part3 } from './view056/Part3.ts';

/** Renders the measures assets view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('assets'), part1('assets'), part2('assets'), part3('assets')].join('\n');
}
