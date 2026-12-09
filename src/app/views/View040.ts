import { part0 } from './view040/Part0.ts';
import { part1 } from './view040/Part1.ts';
import { part2 } from './view040/Part2.ts';
import { part3 } from './view040/Part3.ts';
import { part4 } from './view040/Part4.ts';
import { part5 } from './view040/Part5.ts';

/** Renders the diff changes view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('changes'), part1('changes'), part2('changes'), part3('changes'), part4('changes'), part5('changes')].join('\n');
}
