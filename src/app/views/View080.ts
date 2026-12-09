import { part0 } from './view080/Part0.ts';
import { part1 } from './view080/Part1.ts';
import { part2 } from './view080/Part2.ts';
import { part3 } from './view080/Part3.ts';
import { part4 } from './view080/Part4.ts';
import { part5 } from './view080/Part5.ts';

/** Renders the workspace options view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('options'), part1('options'), part2('options'), part3('options'), part4('options'), part5('options')].join('\n');
}
