import { part0 } from './view121/Part0.ts';
import { part1 } from './view121/Part1.ts';
import { part2 } from './view121/Part2.ts';
import { part3 } from './view121/Part3.ts';
import { part4 } from './view121/Part4.ts';

/** Renders the heatmap layouts view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('layouts'), part1('layouts'), part2('layouts'), part3('layouts'), part4('layouts')].join('\n');
}
