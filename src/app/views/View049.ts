import { part0 } from './view049/Part0.ts';
import { part1 } from './view049/Part1.ts';
import { part2 } from './view049/Part2.ts';
import { part3 } from './view049/Part3.ts';
import { part4 } from './view049/Part4.ts';
import { part5 } from './view049/Part5.ts';
import { part6 } from './view049/Part6.ts';
import { part7 } from './view049/Part7.ts';
import { part8 } from './view049/Part8.ts';
import { part9 } from './view049/Part9.ts';
import { part10 } from './view049/Part10.ts';

/** Renders the items list view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('list'), part1('list'), part2('list'), part3('list'), part4('list'), part5('list'), part6('list'), part7('list'), part8('list'), part9('list'), part10('list')].join('\n');
}
