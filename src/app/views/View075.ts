import { part0 } from './view075/Part0.ts';
import { part1 } from './view075/Part1.ts';
import { part2 } from './view075/Part2.ts';
import { part3 } from './view075/Part3.ts';
import { part4 } from './view075/Part4.ts';
import { part5 } from './view075/Part5.ts';
import { part6 } from './view075/Part6.ts';
import { part7 } from './view075/Part7.ts';
import { part8 } from './view075/Part8.ts';
import { part9 } from './view075/Part9.ts';
import { part10 } from './view075/Part10.ts';

/** Renders the workspace measure-descriptions view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('measure-descriptions'), part1('measure-descriptions'), part2('measure-descriptions'), part3('measure-descriptions'), part4('measure-descriptions'), part5('measure-descriptions'), part6('measure-descriptions'), part7('measure-descriptions'), part8('measure-descriptions'), part9('measure-descriptions'), part10('measure-descriptions')].join('\n');
}
