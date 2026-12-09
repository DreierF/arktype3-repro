import { part0 } from './view061/Part0.ts';
import { part1 } from './view061/Part1.ts';
import { part2 } from './view061/Part2.ts';
import { part3 } from './view061/Part3.ts';
import { part4 } from './view061/Part4.ts';
import { part5 } from './view061/Part5.ts';
import { part6 } from './view061/Part6.ts';

/** Renders the workspace templates view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('templates'), part1('templates'), part2('templates'), part3('templates'), part4('templates'), part5('templates'), part6('templates')].join('\n');
}
