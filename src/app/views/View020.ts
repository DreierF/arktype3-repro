import { part0 } from './view020/Part0.ts';
import { part1 } from './view020/Part1.ts';
import { part2 } from './view020/Part2.ts';
import { part3 } from './view020/Part3.ts';
import { part4 } from './view020/Part4.ts';

/** Renders the layouts import view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('import'), part1('import'), part2('import'), part3('import'), part4('import')].join('\n');
}
