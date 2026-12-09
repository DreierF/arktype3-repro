import { part0 } from './view091/Part0.ts';
import { part1 } from './view091/Part1.ts';
import { part2 } from './view091/Part2.ts';
import { part3 } from './view091/Part3.ts';

/** Renders the workspace labels view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('labels'), part1('labels'), part2('labels'), part3('labels')].join('\n');
}
