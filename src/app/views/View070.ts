import { part0 } from './view070/Part0.ts';
import { part1 } from './view070/Part1.ts';
import { part2 } from './view070/Part2.ts';
import { part3 } from './view070/Part3.ts';
import { part4 } from './view070/Part4.ts';
import { part5 } from './view070/Part5.ts';
import { part6 } from './view070/Part6.ts';
import { part7 } from './view070/Part7.ts';
import { part8 } from './view070/Part8.ts';
import { part9 } from './view070/Part9.ts';
import { part10 } from './view070/Part10.ts';
import { part11 } from './view070/Part11.ts';

/** Renders the workspace create view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('create'), part1('create'), part2('create'), part3('create'), part4('create'), part5('create'), part6('create'), part7('create'), part8('create'), part9('create'), part10('create'), part11('create')].join('\n');
}
