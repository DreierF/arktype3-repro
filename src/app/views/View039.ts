import { part0 } from './view039/Part0.ts';
import { part1 } from './view039/Part1.ts';
import { part2 } from './view039/Part2.ts';
import { part3 } from './view039/Part3.ts';
import { part4 } from './view039/Part4.ts';
import { part5 } from './view039/Part5.ts';
import { part6 } from './view039/Part6.ts';
import { part7 } from './view039/Part7.ts';

/** Renders the boards collection-roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('collection-roles'), part1('collection-roles'), part2('collection-roles'), part3('collection-roles'), part4('collection-roles'), part5('collection-roles'), part6('collection-roles'), part7('collection-roles')].join('\n');
}
