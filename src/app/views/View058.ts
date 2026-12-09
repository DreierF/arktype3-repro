import { part0 } from './view058/Part0.ts';
import { part1 } from './view058/Part1.ts';
import { part2 } from './view058/Part2.ts';
import { part3 } from './view058/Part3.ts';
import { part4 } from './view058/Part4.ts';
import { part5 } from './view058/Part5.ts';
import { part6 } from './view058/Part6.ts';
import { part7 } from './view058/Part7.ts';
import { part8 } from './view058/Part8.ts';
import { part9 } from './view058/Part9.ts';
import { part10 } from './view058/Part10.ts';
import { part11 } from './view058/Part11.ts';

/** Renders the measures run-detail view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('run-detail'), part1('run-detail'), part2('run-detail'), part3('run-detail'), part4('run-detail'), part5('run-detail'), part6('run-detail'), part7('run-detail'), part8('run-detail'), part9('run-detail'), part10('run-detail'), part11('run-detail')].join('\n');
}
