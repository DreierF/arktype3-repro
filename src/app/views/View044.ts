import { part0 } from './view044/Part0.ts';
import { part1 } from './view044/Part1.ts';
import { part2 } from './view044/Part2.ts';
import { part3 } from './view044/Part3.ts';
import { part4 } from './view044/Part4.ts';
import { part5 } from './view044/Part5.ts';
import { part6 } from './view044/Part6.ts';
import { part7 } from './view044/Part7.ts';
import { part8 } from './view044/Part8.ts';
import { part9 } from './view044/Part9.ts';

/** Renders the diff measures view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('measures'), part1('measures'), part2('measures'), part3('measures'), part4('measures'), part5('measures'), part6('measures'), part7('measures'), part8('measures'), part9('measures')].join('\n');
}
