import { part0 } from './view074/Part0.ts';
import { part1 } from './view074/Part1.ts';
import { part2 } from './view074/Part2.ts';
import { part3 } from './view074/Part3.ts';
import { part4 } from './view074/Part4.ts';

/** Renders the workspace measure-description-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('measure-description-edit'), part1('measure-description-edit'), part2('measure-description-edit'), part3('measure-description-edit'), part4('measure-description-edit')].join('\n');
}
