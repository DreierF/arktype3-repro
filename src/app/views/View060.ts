import { part0 } from './view060/Part0.ts';
import { part1 } from './view060/Part1.ts';
import { part2 } from './view060/Part2.ts';
import { part3 } from './view060/Part3.ts';
import { part4 } from './view060/Part4.ts';
import { part5 } from './view060/Part5.ts';

/** Renders the measures runs view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('runs'), part1('runs'), part2('runs'), part3('runs'), part4('runs'), part5('runs')].join('\n');
}
