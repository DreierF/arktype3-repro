import { part0 } from './view081/Part0.ts';
import { part1 } from './view081/Part1.ts';
import { part2 } from './view081/Part2.ts';
import { part3 } from './view081/Part3.ts';
import { part4 } from './view081/Part4.ts';

/** Renders the workspace rollbacks view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('rollbacks'), part1('rollbacks'), part2('rollbacks'), part3('rollbacks'), part4('rollbacks')].join('\n');
}
