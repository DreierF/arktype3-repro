import { part0 } from './view041/Part0.ts';
import { part1 } from './view041/Part1.ts';
import { part2 } from './view041/Part2.ts';
import { part3 } from './view041/Part3.ts';
import { part4 } from './view041/Part4.ts';
import { part5 } from './view041/Part5.ts';

/** Renders the diff files view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('files'), part1('files'), part2('files'), part3('files'), part4('files'), part5('files')].join('\n');
}
