import { part0 } from './view069/Part0.ts';
import { part1 } from './view069/Part1.ts';
import { part2 } from './view069/Part2.ts';
import { part3 } from './view069/Part3.ts';
import { part4 } from './view069/Part4.ts';

/** Renders the workspace connectors view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('connectors'), part1('connectors'), part2('connectors'), part3('connectors'), part4('connectors')].join('\n');
}
