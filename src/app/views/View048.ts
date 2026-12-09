import { part0 } from './view048/Part0.ts';
import { part1 } from './view048/Part1.ts';
import { part2 } from './view048/Part2.ts';
import { part3 } from './view048/Part3.ts';
import { part4 } from './view048/Part4.ts';
import { part5 } from './view048/Part5.ts';

/** Renders the items detail view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('detail'), part1('detail'), part2('detail'), part3('detail'), part4('detail'), part5('detail')].join('\n');
}
