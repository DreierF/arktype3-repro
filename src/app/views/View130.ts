import { part0 } from './view130/Part0.ts';
import { part1 } from './view130/Part1.ts';
import { part2 } from './view130/Part2.ts';
import { part3 } from './view130/Part3.ts';
import { part4 } from './view130/Part4.ts';

/** Renders the user preferences view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('preferences'), part1('preferences'), part2('preferences'), part3('preferences'), part4('preferences')].join('\n');
}
