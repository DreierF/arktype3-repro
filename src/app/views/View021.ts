import { part0 } from './view021/Part0.ts';
import { part1 } from './view021/Part1.ts';
import { part2 } from './view021/Part2.ts';
import { part3 } from './view021/Part3.ts';
import { part4 } from './view021/Part4.ts';
import { part5 } from './view021/Part5.ts';
import { part6 } from './view021/Part6.ts';
import { part7 } from './view021/Part7.ts';

/** Renders the reports overview view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('overview'), part1('overview'), part2('overview'), part3('overview'), part4('overview'), part5('overview'), part6('overview'), part7('overview')].join('\n');
}
