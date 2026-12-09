import { part0 } from './view065/Part0.ts';
import { part1 } from './view065/Part1.ts';
import { part2 } from './view065/Part2.ts';
import { part3 } from './view065/Part3.ts';
import { part4 } from './view065/Part4.ts';
import { part5 } from './view065/Part5.ts';
import { part6 } from './view065/Part6.ts';

/** Renders the workspace template-history view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('template-history'), part1('template-history'), part2('template-history'), part3('template-history'), part4('template-history'), part5('template-history'), part6('template-history')].join('\n');
}
