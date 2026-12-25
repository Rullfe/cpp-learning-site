import part1 from './content/part1.mjs';
import part2 from './content/part2.mjs';
import part3 from './content/part3.mjs';

export default {
  id: 'cpp',
  title: 'C++ 学习站',
  subtitle: '从编译到现代 C++',
  badge: '12 章 · 语法到 STL',
  version: '1.0.0',
  accent: '#00599c',
  accent2: '#f7a41d',
  headline: '把 <em>C++</em> 从"看得懂"练到"写得出"',
  intro: '从第一个 main 函数到 STL 算法与移动语义，每章一个明确目标，代码都能直接编译运行。重点讲清指针、多态、内存这些真正卡住新手的地方。',
  chapters: [...part1, ...part2, ...part3],
};
