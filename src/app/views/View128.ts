import { part0 } from './view128/Part0.ts';
import { part1 } from './view128/Part1.ts';
import { part2 } from './view128/Part2.ts';
import { part3 } from './view128/Part3.ts';
import { part4 } from './view128/Part4.ts';
import { part5 } from './view128/Part5.ts';

/** Renders the user edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('edit'), part1('edit'), part2('edit'), part3('edit'), part4('edit'), part5('edit')].join('\n');
}
