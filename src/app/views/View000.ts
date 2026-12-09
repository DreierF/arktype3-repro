import { part0 } from './view000/Part0.ts';
import { part1 } from './view000/Part1.ts';
import { part2 } from './view000/Part2.ts';
import { part3 } from './view000/Part3.ts';

/** Renders the events feed view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('feed'), part1('feed'), part2('feed'), part3('feed')].join('\n');
}
