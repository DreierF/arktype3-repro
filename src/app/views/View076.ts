import { part0 } from './view076/Part0.ts';
import { part1 } from './view076/Part1.ts';
import { part2 } from './view076/Part2.ts';
import { part3 } from './view076/Part3.ts';
import { part4 } from './view076/Part4.ts';
import { part5 } from './view076/Part5.ts';
import { part6 } from './view076/Part6.ts';
import { part7 } from './view076/Part7.ts';
import { part8 } from './view076/Part8.ts';
import { part9 } from './view076/Part9.ts';

/** Renders the workspace rating-copy view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('rating-copy'), part1('rating-copy'), part2('rating-copy'), part3('rating-copy'), part4('rating-copy'), part5('rating-copy'), part6('rating-copy'), part7('rating-copy'), part8('rating-copy'), part9('rating-copy')].join('\n');
}
