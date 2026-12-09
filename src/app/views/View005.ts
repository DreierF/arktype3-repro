import { part0 } from './view005/Part0.ts';
import { part1 } from './view005/Part1.ts';
import { part2 } from './view005/Part2.ts';
import { part3 } from './view005/Part3.ts';
import { part4 } from './view005/Part4.ts';
import { part5 } from './view005/Part5.ts';
import { part6 } from './view005/Part6.ts';
import { part7 } from './view005/Part7.ts';
import { part8 } from './view005/Part8.ts';
import { part9 } from './view005/Part9.ts';
import { part10 } from './view005/Part10.ts';

/** Renders the events review view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('review'), part1('review'), part2('review'), part3('review'), part4('review'), part5('review'), part6('review'), part7('review'), part8('review'), part9('review'), part10('review')].join('\n');
}
