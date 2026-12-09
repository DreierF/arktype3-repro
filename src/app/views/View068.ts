import { part0 } from './view068/Part0.ts';
import { part1 } from './view068/Part1.ts';
import { part2 } from './view068/Part2.ts';
import { part3 } from './view068/Part3.ts';
import { part4 } from './view068/Part4.ts';
import { part5 } from './view068/Part5.ts';
import { part6 } from './view068/Part6.ts';

/** Renders the workspace event-tree view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('event-tree'), part1('event-tree'), part2('event-tree'), part3('event-tree'), part4('event-tree'), part5('event-tree'), part6('event-tree')].join('\n');
}
