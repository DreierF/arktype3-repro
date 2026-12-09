import { part0 } from './view115/Part0.ts';
import { part1 } from './view115/Part1.ts';
import { part2 } from './view115/Part2.ts';
import { part3 } from './view115/Part3.ts';

/** Renders the system event-log view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('event-log'), part1('event-log'), part2('event-log'), part3('event-log')].join('\n');
}
