import { part0 } from './view088/Part0.ts';
import { part1 } from './view088/Part1.ts';
import { part2 } from './view088/Part2.ts';
import { part3 } from './view088/Part3.ts';
import { part4 } from './view088/Part4.ts';
import { part5 } from './view088/Part5.ts';
import { part6 } from './view088/Part6.ts';
import { part7 } from './view088/Part7.ts';

/** Renders the workspace overview view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('overview'), part1('overview'), part2('overview'), part3('overview'), part4('overview'), part5('overview'), part6('overview'), part7('overview')].join('\n');
}
