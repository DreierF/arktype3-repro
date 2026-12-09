import { part0 } from './view093/Part0.ts';
import { part1 } from './view093/Part1.ts';
import { part2 } from './view093/Part2.ts';
import { part3 } from './view093/Part3.ts';
import { part4 } from './view093/Part4.ts';

/** Renders the planning tasks view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('tasks'), part1('tasks'), part2('tasks'), part3('tasks'), part4('tasks')].join('\n');
}
