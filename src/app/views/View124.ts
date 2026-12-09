import { part0 } from './view124/Part0.ts';
import { part1 } from './view124/Part1.ts';
import { part2 } from './view124/Part2.ts';
import { part3 } from './view124/Part3.ts';

/** Renders the heatmap unlinked view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('unlinked'), part1('unlinked'), part2('unlinked'), part3('unlinked')].join('\n');
}
