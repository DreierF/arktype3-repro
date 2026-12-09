import { part0 } from './view097/Part0.ts';
import { part1 } from './view097/Part1.ts';
import { part2 } from './view097/Part2.ts';
import { part3 } from './view097/Part3.ts';
import { part4 } from './view097/Part4.ts';

/** Renders the planning report-roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('report-roles'), part1('report-roles'), part2('report-roles'), part3('report-roles'), part4('report-roles')].join('\n');
}
