import { part0 } from './view024/Part0.ts';
import { part1 } from './view024/Part1.ts';
import { part2 } from './view024/Part2.ts';
import { part3 } from './view024/Part3.ts';
import { part4 } from './view024/Part4.ts';
import { part5 } from './view024/Part5.ts';
import { part6 } from './view024/Part6.ts';
import { part7 } from './view024/Part7.ts';
import { part8 } from './view024/Part8.ts';

/** Renders the reports licenses view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('licenses'), part1('licenses'), part2('licenses'), part3('licenses'), part4('licenses'), part5('licenses'), part6('licenses'), part7('licenses'), part8('licenses')].join('\n');
}
