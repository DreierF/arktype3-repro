import { part0 } from './view083/Part0.ts';
import { part1 } from './view083/Part1.ts';
import { part2 } from './view083/Part2.ts';
import { part3 } from './view083/Part3.ts';
import { part4 } from './view083/Part4.ts';
import { part5 } from './view083/Part5.ts';
import { part6 } from './view083/Part6.ts';
import { part7 } from './view083/Part7.ts';
import { part8 } from './view083/Part8.ts';
import { part9 } from './view083/Part9.ts';
import { part10 } from './view083/Part10.ts';

/** Renders the workspace agent-create view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('agent-create'), part1('agent-create'), part2('agent-create'), part3('agent-create'), part4('agent-create'), part5('agent-create'), part6('agent-create'), part7('agent-create'), part8('agent-create'), part9('agent-create'), part10('agent-create')].join('\n');
}
