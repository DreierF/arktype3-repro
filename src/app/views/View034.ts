import { part0 } from './view034/Part0.ts';
import { part1 } from './view034/Part1.ts';
import { part2 } from './view034/Part2.ts';
import { part3 } from './view034/Part3.ts';
import { part4 } from './view034/Part4.ts';
import { part5 } from './view034/Part5.ts';
import { part6 } from './view034/Part6.ts';
import { part7 } from './view034/Part7.ts';
import { part8 } from './view034/Part8.ts';
import { part9 } from './view034/Part9.ts';
import { part10 } from './view034/Part10.ts';

/** Renders the boards new view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('new'), part1('new'), part2('new'), part3('new'), part4('new'), part5('new'), part6('new'), part7('new'), part8('new'), part9('new'), part10('new')].join('\n');
}
