import { part0 } from './view066/Part0.ts';
import { part1 } from './view066/Part1.ts';
import { part2 } from './view066/Part2.ts';
import { part3 } from './view066/Part3.ts';
import { part4 } from './view066/Part4.ts';
import { part5 } from './view066/Part5.ts';
import { part6 } from './view066/Part6.ts';
import { part7 } from './view066/Part7.ts';
import { part8 } from './view066/Part8.ts';
import { part9 } from './view066/Part9.ts';
import { part10 } from './view066/Part10.ts';

/** Renders the workspace template-roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('template-roles'), part1('template-roles'), part2('template-roles'), part3('template-roles'), part4('template-roles'), part5('template-roles'), part6('template-roles'), part7('template-roles'), part8('template-roles'), part9('template-roles'), part10('template-roles')].join('\n');
}
