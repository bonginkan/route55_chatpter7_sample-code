// 1. 型による安全性の向上
function add(a: number, b: number): number {
	return a + b;
}
// add(1, "2"); // エラー: 引数 '2' は型 'number' に割り当てることができません。

// 2. コード補完の向上
interface User {
	id: number;
	name: string;
}

const user: User = {
	id: 1,
	name: "John Doe",
};
// const user: User = { id: 1 }; // エラー: プロパティ 'name' が型 'User' に不足しています。

// 3. ドキュメントとしての役割
function greet(user: User): string {
	return `Hello, ${user.name}`;
}

console.log(greet(user));
// console.log(greet({ id: 1 })); // エラー: プロパティ 'name' が型 'User' に不足しています。
