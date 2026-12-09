import { part0 } from './view132/Part0.ts';
import { part1 } from './view132/Part1.ts';
import { part2 } from './view132/Part2.ts';
import { part3 } from './view132/Part3.ts';

/** Renders the user notifications view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('notifications'), part1('notifications'), part2('notifications'), part3('notifications')].join('\n');
}
