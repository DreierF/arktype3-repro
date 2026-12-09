import { part0 } from './view022/Part0.ts';
import { part1 } from './view022/Part1.ts';
import { part2 } from './view022/Part2.ts';
import { part3 } from './view022/Part3.ts';
import { part4 } from './view022/Part4.ts';
import { part5 } from './view022/Part5.ts';

/** Renders the reports duplicates view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('duplicates'), part1('duplicates'), part2('duplicates'), part3('duplicates'), part4('duplicates'), part5('duplicates')].join('\n');
}
