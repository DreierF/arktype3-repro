import { part0 } from './view007/Part0.ts';
import { part1 } from './view007/Part1.ts';
import { part2 } from './view007/Part2.ts';
import { part3 } from './view007/Part3.ts';

/** Renders the admin options view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('options'), part1('options'), part2('options'), part3('options')].join('\n');
}
