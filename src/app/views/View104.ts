import { part0 } from './view104/Part0.ts';
import { part1 } from './view104/Part1.ts';
import { part2 } from './view104/Part2.ts';
import { part3 } from './view104/Part3.ts';

/** Renders the planning report-present view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('report-present'), part1('report-present'), part2('report-present'), part3('report-present')].join('\n');
}
