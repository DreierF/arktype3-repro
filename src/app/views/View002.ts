import { part0 } from './view002/Part0.ts';
import { part1 } from './view002/Part1.ts';
import { part2 } from './view002/Part2.ts';
import { part3 } from './view002/Part3.ts';
import { part4 } from './view002/Part4.ts';
import { part5 } from './view002/Part5.ts';
import { part6 } from './view002/Part6.ts';
import { part7 } from './view002/Part7.ts';
import { part8 } from './view002/Part8.ts';
import { part9 } from './view002/Part9.ts';
import { part10 } from './view002/Part10.ts';
import { part11 } from './view002/Part11.ts';

/** Renders the events detail view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('detail'), part1('detail'), part2('detail'), part3('detail'), part4('detail'), part5('detail'), part6('detail'), part7('detail'), part8('detail'), part9('detail'), part10('detail'), part11('detail')].join('\n');
}
