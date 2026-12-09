import { part0 } from './view078/Part0.ts';
import { part1 } from './view078/Part1.ts';
import { part2 } from './view078/Part2.ts';
import { part3 } from './view078/Part3.ts';
import { part4 } from './view078/Part4.ts';
import { part5 } from './view078/Part5.ts';
import { part6 } from './view078/Part6.ts';
import { part7 } from './view078/Part7.ts';
import { part8 } from './view078/Part8.ts';

/** Renders the workspace rating-roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('rating-roles'), part1('rating-roles'), part2('rating-roles'), part3('rating-roles'), part4('rating-roles'), part5('rating-roles'), part6('rating-roles'), part7('rating-roles'), part8('rating-roles')].join('\n');
}
