// multiply.ts
// 入力値をかけ算する関数
export function multiply(x: number, y: number): number {
    return x * y;
}

// main.ts
// importすることでmain.tsの中でmultiply関数を使用できる
import { multiply } from './multiply';

console.log(multiply(5, 3)); // 15
