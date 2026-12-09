import { part0 } from './view098/Part0.ts';
import { part1 } from './view098/Part1.ts';
import { part2 } from './view098/Part2.ts';
import { part3 } from './view098/Part3.ts';

/** Renders the planning report-view view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('report-view'), part1('report-view'), part2('report-view'), part3('report-view')].join('\n');
}
