import { part0 } from './view103/Part0.ts';
import { part1 } from './view103/Part1.ts';
import { part2 } from './view103/Part2.ts';
import { part3 } from './view103/Part3.ts';
import { part4 } from './view103/Part4.ts';
import { part5 } from './view103/Part5.ts';
import { part6 } from './view103/Part6.ts';
import { part7 } from './view103/Part7.ts';
import { part8 } from './view103/Part8.ts';
import { part9 } from './view103/Part9.ts';
import { part10 } from './view103/Part10.ts';
import { part11 } from './view103/Part11.ts';

/** Renders the planning task-view view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('task-view'), part1('task-view'), part2('task-view'), part3('task-view'), part4('task-view'), part5('task-view'), part6('task-view'), part7('task-view'), part8('task-view'), part9('task-view'), part10('task-view'), part11('task-view')].join('\n');
}
