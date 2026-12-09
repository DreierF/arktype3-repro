import { part0 } from './view010/Part0.ts';
import { part1 } from './view010/Part1.ts';
import { part2 } from './view010/Part2.ts';
import { part3 } from './view010/Part3.ts';
import { part4 } from './view010/Part4.ts';
import { part5 } from './view010/Part5.ts';
import { part6 } from './view010/Part6.ts';
import { part7 } from './view010/Part7.ts';
import { part8 } from './view010/Part8.ts';
import { part9 } from './view010/Part9.ts';
import { part10 } from './view010/Part10.ts';

/** Renders the admin group-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('group-edit'), part1('group-edit'), part2('group-edit'), part3('group-edit'), part4('group-edit'), part5('group-edit'), part6('group-edit'), part7('group-edit'), part8('group-edit'), part9('group-edit'), part10('group-edit')].join('\n');
}
