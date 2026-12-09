import { part0 } from './view120/Part0.ts';
import { part1 } from './view120/Part1.ts';
import { part2 } from './view120/Part2.ts';
import { part3 } from './view120/Part3.ts';
import { part4 } from './view120/Part4.ts';
import { part5 } from './view120/Part5.ts';
import { part6 } from './view120/Part6.ts';

/** Renders the heatmap all view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('all'), part1('all'), part2('all'), part3('all'), part4('all'), part5('all'), part6('all')].join('\n');
}
