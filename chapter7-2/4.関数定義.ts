// 関数定義の例

// 1. 基本的な関数定義
function greet(name: string): string {
    return `こんにちは、${name}さん！`;
}

console.log(greet("太郎")); // こんにちは、太郎さん！

// 2. 入力しなくても良い引数を持つ関数
function greetWithOptional(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}、${name}さん！`;
    } else {
        return `こんにちは、${name}さん！`;
    }
}

console.log(greetWithOptional("花子")); // こんにちは、花子さん！
console.log(greetWithOptional("花子", "おはよう")); // おはよう、花子さん！

// 3. デフォルト引数を持つ関数
function greetWithDefault(name: string, greeting: string = "こんにちは"): string {
    return `${greeting}、${name}さん！`;
}

console.log(greetWithDefault("次郎")); // こんにちは、次郎さん！
console.log(greetWithDefault("次郎", "こんばんは")); // こんばんは、次郎さん！

// 4. 戻り値のない関数
function logMessage(message: string): void {
    console.log(message);
}

logMessage("これはログメッセージです"); // これはログメッセージです

// 5. 関数型を使った関数定義
const add: (x: number, y: number) => number = (x: number, y: number): number => {
    return x + y;
};

console.log(add(5, 3)); // 8
