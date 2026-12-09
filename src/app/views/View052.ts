import { part0 } from './view052/Part0.ts';
import { part1 } from './view052/Part1.ts';
import { part2 } from './view052/Part2.ts';
import { part3 } from './view052/Part3.ts';
import { part4 } from './view052/Part4.ts';
import { part5 } from './view052/Part5.ts';
import { part6 } from './view052/Part6.ts';
import { part7 } from './view052/Part7.ts';
import { part8 } from './view052/Part8.ts';
import { part9 } from './view052/Part9.ts';
import { part10 } from './view052/Part10.ts';
import { part11 } from './view052/Part11.ts';

/** Renders the measures documents view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('documents'), part1('documents'), part2('documents'), part3('documents'), part4('documents'), part5('documents'), part6('documents'), part7('documents'), part8('documents'), part9('documents'), part10('documents'), part11('documents')].join('\n');
}
