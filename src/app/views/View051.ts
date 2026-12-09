import { part0 } from './view051/Part0.ts';
import { part1 } from './view051/Part1.ts';
import { part2 } from './view051/Part2.ts';
import { part3 } from './view051/Part3.ts';
import { part4 } from './view051/Part4.ts';

/** Renders the measures layouts view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('layouts'), part1('layouts'), part2('layouts'), part3('layouts'), part4('layouts')].join('\n');
}
