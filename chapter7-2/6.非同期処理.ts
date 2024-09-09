// async/awaitを用いた非同期処理の例

// 1. 非同期関数の定義
// asyncキーワードを使って非同期関数を定義します。
async function fetchData() {
// 2. データの取得
// awaitキーワードを使って、非同期処理が完了するまで待機します。
let response = await fetch('https://api.example.com/data');
// 3. レスポンスのJSONデータを取得
let data = await response.json();
// 4. データの出力
console.log(data);
}

// async awaitを使わない場合
function fetchDataSync() {
// fetch関数は非同期関数なので、同期的に呼び出すことはできません。
// そのため、Promiseオブジェクトが返されます。
let response = fetch('https://api.example.com/data').then(res => res.json());

// Promise { <pending> }という値が出力されます。
console.log(response); 

// この場合、responseはPromiseオブジェクトになり、データを直接取得することはできません。
// ただし、thenメソッドの中ではデータを取得することができます。
}
