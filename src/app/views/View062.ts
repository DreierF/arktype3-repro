import { part0 } from './view062/Part0.ts';
import { part1 } from './view062/Part1.ts';
import { part2 } from './view062/Part2.ts';
import { part3 } from './view062/Part3.ts';
import { part4 } from './view062/Part4.ts';

/** Renders the workspace template-compare view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('template-compare'), part1('template-compare'), part2('template-compare'), part3('template-compare'), part4('template-compare')].join('\n');
}
