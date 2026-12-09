import { part0 } from './view015/Part0.ts';
import { part1 } from './view015/Part1.ts';
import { part2 } from './view015/Part2.ts';
import { part3 } from './view015/Part3.ts';
import { part4 } from './view015/Part4.ts';
import { part5 } from './view015/Part5.ts';
import { part6 } from './view015/Part6.ts';
import { part7 } from './view015/Part7.ts';
import { part8 } from './view015/Part8.ts';
import { part9 } from './view015/Part9.ts';

/** Renders the admin instances view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('instances'), part1('instances'), part2('instances'), part3('instances'), part4('instances'), part5('instances'), part6('instances'), part7('instances'), part8('instances'), part9('instances')].join('\n');
}
