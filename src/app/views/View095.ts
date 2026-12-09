import { part0 } from './view095/Part0.ts';
import { part1 } from './view095/Part1.ts';
import { part2 } from './view095/Part2.ts';
import { part3 } from './view095/Part3.ts';
import { part4 } from './view095/Part4.ts';

/** Renders the planning audit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('audit'), part1('audit'), part2('audit'), part3('audit'), part4('audit')].join('\n');
}
