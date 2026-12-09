import { part0 } from './view028/Part0.ts';
import { part1 } from './view028/Part1.ts';
import { part2 } from './view028/Part2.ts';
import { part3 } from './view028/Part3.ts';
import { part4 } from './view028/Part4.ts';
import { part5 } from './view028/Part5.ts';
import { part6 } from './view028/Part6.ts';
import { part7 } from './view028/Part7.ts';
import { part8 } from './view028/Part8.ts';
import { part9 } from './view028/Part9.ts';
import { part10 } from './view028/Part10.ts';

/** Renders the reports similar view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('similar'), part1('similar'), part2('similar'), part3('similar'), part4('similar'), part5('similar'), part6('similar'), part7('similar'), part8('similar'), part9('similar'), part10('similar')].join('\n');
}
