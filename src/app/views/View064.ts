import { part0 } from './view064/Part0.ts';
import { part1 } from './view064/Part1.ts';
import { part2 } from './view064/Part2.ts';
import { part3 } from './view064/Part3.ts';
import { part4 } from './view064/Part4.ts';
import { part5 } from './view064/Part5.ts';
import { part6 } from './view064/Part6.ts';
import { part7 } from './view064/Part7.ts';
import { part8 } from './view064/Part8.ts';
import { part9 } from './view064/Part9.ts';
import { part10 } from './view064/Part10.ts';
import { part11 } from './view064/Part11.ts';

/** Renders the workspace template-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('template-edit'), part1('template-edit'), part2('template-edit'), part3('template-edit'), part4('template-edit'), part5('template-edit'), part6('template-edit'), part7('template-edit'), part8('template-edit'), part9('template-edit'), part10('template-edit'), part11('template-edit')].join('\n');
}
