import { part0 } from './view025/Part0.ts';
import { part1 } from './view025/Part1.ts';
import { part2 } from './view025/Part2.ts';
import { part3 } from './view025/Part3.ts';
import { part4 } from './view025/Part4.ts';

/** Renders the reports samples view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('samples'), part1('samples'), part2('samples'), part3('samples'), part4('samples')].join('\n');
}
