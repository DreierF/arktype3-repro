import { part0 } from './view057/Part0.ts';
import { part1 } from './view057/Part1.ts';
import { part2 } from './view057/Part2.ts';
import { part3 } from './view057/Part3.ts';
import { part4 } from './view057/Part4.ts';
import { part5 } from './view057/Part5.ts';

/** Renders the measures tags view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('tags'), part1('tags'), part2('tags'), part3('tags'), part4('tags'), part5('tags')].join('\n');
}
