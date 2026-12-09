import { part0 } from './view072/Part0.ts';
import { part1 } from './view072/Part1.ts';
import { part2 } from './view072/Part2.ts';
import { part3 } from './view072/Part3.ts';
import { part4 } from './view072/Part4.ts';
import { part5 } from './view072/Part5.ts';
import { part6 } from './view072/Part6.ts';
import { part7 } from './view072/Part7.ts';
import { part8 } from './view072/Part8.ts';
import { part9 } from './view072/Part9.ts';

/** Renders the workspace imports view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('imports'), part1('imports'), part2('imports'), part3('imports'), part4('imports'), part5('imports'), part6('imports'), part7('imports'), part8('imports'), part9('imports')].join('\n');
}
