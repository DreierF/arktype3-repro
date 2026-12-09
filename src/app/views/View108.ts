import { part0 } from './view108/Part0.ts';
import { part1 } from './view108/Part1.ts';
import { part2 } from './view108/Part2.ts';
import { part3 } from './view108/Part3.ts';
import { part4 } from './view108/Part4.ts';
import { part5 } from './view108/Part5.ts';
import { part6 } from './view108/Part6.ts';
import { part7 } from './view108/Part7.ts';
import { part8 } from './view108/Part8.ts';
import { part9 } from './view108/Part9.ts';
import { part10 } from './view108/Part10.ts';
import { part11 } from './view108/Part11.ts';

/** Renders the documents detail view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('detail'), part1('detail'), part2('detail'), part3('detail'), part4('detail'), part5('detail'), part6('detail'), part7('detail'), part8('detail'), part9('detail'), part10('detail'), part11('detail')].join('\n');
}
