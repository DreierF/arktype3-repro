import { part0 } from './view035/Part0.ts';
import { part1 } from './view035/Part1.ts';
import { part2 } from './view035/Part2.ts';
import { part3 } from './view035/Part3.ts';
import { part4 } from './view035/Part4.ts';

/** Renders the boards edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('edit'), part1('edit'), part2('edit'), part3('edit'), part4('edit')].join('\n');
}
