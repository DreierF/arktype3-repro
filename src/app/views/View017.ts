import { part0 } from './view017/Part0.ts';
import { part1 } from './view017/Part1.ts';
import { part2 } from './view017/Part2.ts';
import { part3 } from './view017/Part3.ts';

/** Renders the layouts overview view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('overview'), part1('overview'), part2('overview'), part3('overview')].join('\n');
}
