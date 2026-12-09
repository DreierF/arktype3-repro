import { part0 } from './view096/Part0.ts';
import { part1 } from './view096/Part1.ts';
import { part2 } from './view096/Part2.ts';
import { part3 } from './view096/Part3.ts';
import { part4 } from './view096/Part4.ts';
import { part5 } from './view096/Part5.ts';

/** Renders the planning report-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('report-edit'), part1('report-edit'), part2('report-edit'), part3('report-edit'), part4('report-edit'), part5('report-edit')].join('\n');
}
