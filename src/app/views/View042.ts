import { part0 } from './view042/Part0.ts';
import { part1 } from './view042/Part1.ts';
import { part2 } from './view042/Part2.ts';
import { part3 } from './view042/Part3.ts';
import { part4 } from './view042/Part4.ts';
import { part5 } from './view042/Part5.ts';
import { part6 } from './view042/Part6.ts';
import { part7 } from './view042/Part7.ts';
import { part8 } from './view042/Part8.ts';

/** Renders the diff items view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('items'), part1('items'), part2('items'), part3('items'), part4('items'), part5('items'), part6('items'), part7('items'), part8('items')].join('\n');
}
