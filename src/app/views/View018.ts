import { part0 } from './view018/Part0.ts';
import { part1 } from './view018/Part1.ts';
import { part2 } from './view018/Part2.ts';
import { part3 } from './view018/Part3.ts';
import { part4 } from './view018/Part4.ts';
import { part5 } from './view018/Part5.ts';

/** Renders the layouts edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('edit'), part1('edit'), part2('edit'), part3('edit'), part4('edit'), part5('edit')].join('\n');
}
