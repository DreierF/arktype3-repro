import { part0 } from './view006/Part0.ts';
import { part1 } from './view006/Part1.ts';
import { part2 } from './view006/Part2.ts';
import { part3 } from './view006/Part3.ts';
import { part4 } from './view006/Part4.ts';
import { part5 } from './view006/Part5.ts';
import { part6 } from './view006/Part6.ts';
import { part7 } from './view006/Part7.ts';
import { part8 } from './view006/Part8.ts';
import { part9 } from './view006/Part9.ts';
import { part10 } from './view006/Part10.ts';

/** Renders the events entry-history view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('entry-history'), part1('entry-history'), part2('entry-history'), part3('entry-history'), part4('entry-history'), part5('entry-history'), part6('entry-history'), part7('entry-history'), part8('entry-history'), part9('entry-history'), part10('entry-history')].join('\n');
}
