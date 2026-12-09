import { part0 } from './view073/Part0.ts';
import { part1 } from './view073/Part1.ts';
import { part2 } from './view073/Part2.ts';
import { part3 } from './view073/Part3.ts';

/** Renders the workspace item-descriptions view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('item-descriptions'), part1('item-descriptions'), part2('item-descriptions'), part3('item-descriptions')].join('\n');
}
