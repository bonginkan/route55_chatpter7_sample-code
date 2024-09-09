// 再代入可能な変数
let a = 10;
a = 20;
console.log(a); // 20

// 再代入不可能な変数
const b = 10;
// b = 20; // error TS2588: Cannot assign to 'b' because it is a constant.
console.log(b); // 10
