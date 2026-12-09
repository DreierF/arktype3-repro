import { part0 } from './view105/Part0.ts';
import { part1 } from './view105/Part1.ts';
import { part2 } from './view105/Part2.ts';
import { part3 } from './view105/Part3.ts';
import { part4 } from './view105/Part4.ts';
import { part5 } from './view105/Part5.ts';
import { part6 } from './view105/Part6.ts';

/** Renders the planning report-print view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('report-print'), part1('report-print'), part2('report-print'), part3('report-print'), part4('report-print'), part5('report-print'), part6('report-print')].join('\n');
}
