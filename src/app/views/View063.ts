import { part0 } from './view063/Part0.ts';
import { part1 } from './view063/Part1.ts';
import { part2 } from './view063/Part2.ts';
import { part3 } from './view063/Part3.ts';
import { part4 } from './view063/Part4.ts';
import { part5 } from './view063/Part5.ts';
import { part6 } from './view063/Part6.ts';
import { part7 } from './view063/Part7.ts';
import { part8 } from './view063/Part8.ts';
import { part9 } from './view063/Part9.ts';

/** Renders the workspace template-create view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('template-create'), part1('template-create'), part2('template-create'), part3('template-create'), part4('template-create'), part5('template-create'), part6('template-create'), part7('template-create'), part8('template-create'), part9('template-create')].join('\n');
}
