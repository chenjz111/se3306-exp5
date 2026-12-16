import {ref} from 'vue';
import type {Movie} from './types';

// C1: a union admits only declared values.
export function c1(){const s=ref<'idle'|'loading'|'done'>('idle');s.value='done';return s.value}
// C2: a string is not a number.
export function c2(){const foo=(n:number):number=>n+1;return foo(3)}
// C3: use the declared field name.
export function c3(){const m:{title:string}={title:'让子弹飞'};return m.title}
// C4: access the Ref value in script, not template auto-unwrapping.
export function c4(list:Movie[]=[]){const rows=ref<Movie[]>(list);return rows.value.length}
// C5: handle null, invalid JSON and unexpected runtime types.
export function c5(raw:string|null):number[]{if(raw===null)return [];try{const data:unknown=JSON.parse(raw);return Array.isArray(data)&&data.every((x:unknown)=>typeof x==='number'&&Number.isFinite(x))?data:[]}catch{return []}}

// Compile-time negative examples: vue-tsc must reject the following expressions.
// The function is never called, so deliberately wrong examples cannot execute.
function negativeExamples(){
 const s=ref<'idle'|'loading'>('idle');
 // @ts-expect-error done is outside the union
 s.value='done';
 const foo=(n:number)=>n;
 // @ts-expect-error string is not number
 foo('3');
 // @ts-expect-error name is not title
 const m:{title:string}={name:'让子弹飞'};
 const list=ref<Movie[]>([]);
 // @ts-expect-error Ref does not expose length
 void list.length;
 const raw=localStorage.getItem('k');
 // @ts-expect-error raw may be null
 const data:number[]=JSON.parse(raw);
 void m;void data;
}
void negativeExamples;
