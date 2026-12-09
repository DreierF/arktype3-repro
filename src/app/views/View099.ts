import { part0 } from './view099/Part0.ts';
import { part1 } from './view099/Part1.ts';
import { part2 } from './view099/Part2.ts';
import { part3 } from './view099/Part3.ts';

/** Renders the planning reports view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('reports'), part1('reports'), part2('reports'), part3('reports')].join('\n');
}
