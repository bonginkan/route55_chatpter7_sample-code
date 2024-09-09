// 数値型
const num: number = 42;

// 文字列型
const str: string = "こんにちは";

// 真偽値型
const bool: boolean = true;

// 配列型
const arr: number[] = [1, 2, 3, 4, 5];

// タプル型
const tuple: [string, number] = ["年齢", 30];

// 列挙型
enum Color {
	Red = 0,
	Green = 1,
	Blue = 2,
}
const c: Color = Color.Green;

// 任意型
const anyValue: any = "何でも";

// 未定義型
const u: undefined = undefined;

// null型
const n: null = null;

// オブジェクト型
const obj: { name: string; age: number } = { name: "太郎", age: 25 };

// 関数型
const func: (x: number, y: number) => number = (x: number, y: number): number =>
	x + y;
