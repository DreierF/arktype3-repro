import { part0 } from './view029/Part0.ts';
import { part1 } from './view029/Part1.ts';
import { part2 } from './view029/Part2.ts';
import { part3 } from './view029/Part3.ts';
import { part4 } from './view029/Part4.ts';
import { part5 } from './view029/Part5.ts';
import { part6 } from './view029/Part6.ts';
import { part7 } from './view029/Part7.ts';
import { part8 } from './view029/Part8.ts';
import { part9 } from './view029/Part9.ts';

/** Renders the compare documents view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('documents'), part1('documents'), part2('documents'), part3('documents'), part4('documents'), part5('documents'), part6('documents'), part7('documents'), part8('documents'), part9('documents')].join('\n');
}
