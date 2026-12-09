import { part0 } from './view117/Part0.ts';
import { part1 } from './view117/Part1.ts';
import { part2 } from './view117/Part2.ts';
import { part3 } from './view117/Part3.ts';
import { part4 } from './view117/Part4.ts';
import { part5 } from './view117/Part5.ts';
import { part6 } from './view117/Part6.ts';
import { part7 } from './view117/Part7.ts';
import { part8 } from './view117/Part8.ts';
import { part9 } from './view117/Part9.ts';
import { part10 } from './view117/Part10.ts';

/** Renders the system worker-log view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('worker-log'), part1('worker-log'), part2('worker-log'), part3('worker-log'), part4('worker-log'), part5('worker-log'), part6('worker-log'), part7('worker-log'), part8('worker-log'), part9('worker-log'), part10('worker-log')].join('\n');
}
