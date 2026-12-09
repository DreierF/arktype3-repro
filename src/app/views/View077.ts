import { part0 } from './view077/Part0.ts';
import { part1 } from './view077/Part1.ts';
import { part2 } from './view077/Part2.ts';
import { part3 } from './view077/Part3.ts';
import { part4 } from './view077/Part4.ts';
import { part5 } from './view077/Part5.ts';
import { part6 } from './view077/Part6.ts';

/** Renders the workspace rating-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('rating-edit'), part1('rating-edit'), part2('rating-edit'), part3('rating-edit'), part4('rating-edit'), part5('rating-edit'), part6('rating-edit')].join('\n');
}
