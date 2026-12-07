'use client';
import {useEffect,useState} from 'react';
import type {Round} from '@/lib/clock/timer';
export default function LocalHistory(){const [rows,set]=useState<Round[]>([]);useEffect(()=>{try{set(JSON.parse(localStorage.getItem('pomopet.rounds')||'[]').reverse())}catch{}},[]);return <section><h2>本机记录</h2>{rows.length?<ul>{rows.map(x=><li key={x.id}>{new Date(x.finished).toLocaleDateString('zh-CN')} · {Math.round(x.seconds/60)} 分钟 · {x.complete?'完成':'提前结束'}</li>)}</ul>:<p>暂无记录。<a href="/">开始一轮专注</a></p>}</section>}
