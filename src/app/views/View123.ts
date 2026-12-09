import { part0 } from './view123/Part0.ts';
import { part1 } from './view123/Part1.ts';
import { part2 } from './view123/Part2.ts';
import { part3 } from './view123/Part3.ts';
import { part4 } from './view123/Part4.ts';
import { part5 } from './view123/Part5.ts';
import { part6 } from './view123/Part6.ts';
import { part7 } from './view123/Part7.ts';
import { part8 } from './view123/Part8.ts';
import { part9 } from './view123/Part9.ts';
import { part10 } from './view123/Part10.ts';
import { part11 } from './view123/Part11.ts';

/** Renders the heatmap documents view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('documents'), part1('documents'), part2('documents'), part3('documents'), part4('documents'), part5('documents'), part6('documents'), part7('documents'), part8('documents'), part9('documents'), part10('documents'), part11('documents')].join('\n');
}
