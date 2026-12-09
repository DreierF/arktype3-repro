import { part0 } from './view036/Part0.ts';
import { part1 } from './view036/Part1.ts';
import { part2 } from './view036/Part2.ts';
import { part3 } from './view036/Part3.ts';
import { part4 } from './view036/Part4.ts';

/** Renders the boards sharing view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('sharing'), part1('sharing'), part2('sharing'), part3('sharing'), part4('sharing')].join('\n');
}
