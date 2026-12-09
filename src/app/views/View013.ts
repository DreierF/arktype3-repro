import { part0 } from './view013/Part0.ts';
import { part1 } from './view013/Part1.ts';
import { part2 } from './view013/Part2.ts';
import { part3 } from './view013/Part3.ts';
import { part4 } from './view013/Part4.ts';
import { part5 } from './view013/Part5.ts';
import { part6 } from './view013/Part6.ts';
import { part7 } from './view013/Part7.ts';
import { part8 } from './view013/Part8.ts';
import { part9 } from './view013/Part9.ts';
import { part10 } from './view013/Part10.ts';
import { part11 } from './view013/Part11.ts';

/** Renders the admin backups view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('backups'), part1('backups'), part2('backups'), part3('backups'), part4('backups'), part5('backups'), part6('backups'), part7('backups'), part8('backups'), part9('backups'), part10('backups'), part11('backups')].join('\n');
}
