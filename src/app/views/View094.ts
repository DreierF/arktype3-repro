import { part0 } from './view094/Part0.ts';
import { part1 } from './view094/Part1.ts';
import { part2 } from './view094/Part2.ts';
import { part3 } from './view094/Part3.ts';
import { part4 } from './view094/Part4.ts';
import { part5 } from './view094/Part5.ts';
import { part6 } from './view094/Part6.ts';
import { part7 } from './view094/Part7.ts';
import { part8 } from './view094/Part8.ts';

/** Renders the planning task-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('task-edit'), part1('task-edit'), part2('task-edit'), part3('task-edit'), part4('task-edit'), part5('task-edit'), part6('task-edit'), part7('task-edit'), part8('task-edit')].join('\n');
}
