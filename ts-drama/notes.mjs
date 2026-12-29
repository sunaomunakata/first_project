// コードに出る命令・記号の注。両作品で共通。annotate が注の漏れを見つけると build が止まる。
import { createRequire } from "node:module"; import fs from "node:fs"; import { execSync } from "node:child_process";
const tsc = fs.realpathSync(execSync("which tsc", { encoding: "utf8" }).trim());
const ts = createRequire(tsc)("typescript");

const table = `
//|// …|ここから行末まではメモで、実行されない。「→」の後は画面に出る結果、「NG」はエラーになる行
file|// === 名前|ここから別のファイル、という区切り（この教材での書き方）
const|const|入れ直せない変数を作る
let|let|入れ直せる変数を作る
=var|=|右の値を、左の名前に入れる
=assign|=|変数の中身を、右の値に入れ直す
=type|=（型）|右の型に、左の名前を付ける
=param|=（引数）|省略された時に使う値を決める
=field|=（クラスの中）|項目の最初の値を決める
=jsx|=（JSX）|部品に渡す値を指定する
:type|: 型|「この名前に入るのは、この型」と示す
:return|( ): 型|関数が返す値の型を示す
:prop|項目: 値|オブジェクトの項目名と値を結ぶ
:propType|項目: 型|オブジェクトの項目名と型を結ぶ
:case|: （case の後）|この場合にすることが、ここから始まる
:bind|: |取り出した項目に別名を付ける
?cond|条件 ? A : B|条件が正しければ A、違えば B になる
?opt|?（名前の後）|省略してもよい、という印
string|string|文字の型
number|number|数の型
boolean|boolean|true か false の型
any|any|何でも通す型。点検をやめる
unknown|unknown|中身が不明の型。確かめるまで使えない
never|never|起こりえないことを表す型
void|void|何も返さない、という型
undefined|undefined|まだ値が入っていない状態
null|null|「無い」ことを意図して示す値
true|true|正しい（はい）を表す値
false|false|正しくない（いいえ）を表す値
literalType|"文字"（型の位置）|その文字だけを許す型
|union|A &#124; B|A または B、という型
+|+|数どうしなら足し算。文字が混ざると連結
-|-|引き算
*|*|掛け算
+=|+=|今の値に、右の値を足して入れ直す
>|>|左が右より大きいか調べる
<|<|左が右より小さいか調べる
>=|>=|左が右以上か調べる
===|===|左右が、値も型も等しいか調べる
!==|!==|左右が等しくないか調べる
&&|A && B|A が成り立つ時だけ B へ進む（かつ）
??|A ?? B|A が null か undefined の時だけ B を使う
?.|?.|左が null か undefined なら、そこで止まり undefined になる
.|.|左の物が持つ項目や機能を使う
...|...|中身を広げて並べる
call|名前( )|関数を呼び出して動かす。( ) の中は渡す値
params|(名前, …)|関数が受け取る値（引数）を並べる
paren|( )|計算や中身をひとまとめにする
block|{ }（処理）|ここからここまでを、ひとまとまりの処理にする
classBlock|{ }（クラス）|クラスが持つ項目と機能を、この中に書く
declBlock|{ }（宣言）|その部品が持つ物の型を、この中に並べる
object|{ }（値）|項目を並べてオブジェクトを作る
objectType|{ }（型）|オブジェクトが持つ項目と型を並べる
unpack|{ 名前 }（受け取り）|オブジェクトから、その項目だけを取り出す
jsxExpr|{ }（JSX）|画面の記述の中に、JavaScript の値を埋め込む
named|{ 名前 }（import）|名前を指定して受け取る
array|[ ]|値を順番に並べた配列を作る
index|[番号]|配列から取り出す。番号は 0 から数える
arrayType|型[ ]|その型の値が並んだ配列、という型
tuple|[型, 型]|個数と順番が決まった配列の型
typeArgs|名前<型>|中身に使う型を指定する
typeParams|<T>|型を後から受け取るための、仮の名前を置く
jsxOpen|<名前>|画面の部品がここから始まる
jsxClose|</名前>|画面の部品がここで終わる
jsxSelf|<名前 … />|中身のない部品を、1つで書く
=>|=>|左の引数を受け取り、右の処理をする関数を作る（アロー関数）
=>type|( ) => 型|引数と戻り値で、関数の型を表す
return|return|値を返して、関数を終える
if|if (条件)|条件が正しい時だけ、次の処理をする
switch|switch (値)|値ごとに処理を分ける
case|case 値|この値だった場合
default|default（switch）|どの case にも当てはまらない場合
function|function|関数（処理のまとまり）を作る
async|async|約束（Promise）を返す非同期の関数にする
await|await|約束の結果が出るまで、続きを待つ
try|try { }|失敗するかもしれない処理を試す
catch|catch { }|try の中で失敗したら、ここが動く
throw|throw|エラーを投げて、処理を中断する
new|new|設計図（クラスなど）から実物を作る
class|class|オブジェクトの設計図を作る
interface|interface|備えるべき形に名前を付ける
implements|implements|この interface の形を守る、と宣言する
constructor|constructor|new で作る時に、一度だけ動く準備の処理
private|private|クラスの外から使うのを、型の点検で禁止する
public|public（引数）|受け取った値を、外からも使える項目にする
readonly|readonly（引数）|受け取った値を、読むだけの項目にする
this|this|このクラスから作られた、自分自身
#name|#名前|クラスの外から触れない項目。実行時も守られる
type|type|型に名前を付ける
typeof|typeof 値|値の種類を文字で返す（"string" など）
typeofType|typeof 値（型の位置）|値から型を写し取る
keyof|keyof 型|項目名の一覧を型にする
extendsType|T extends 型|T に入れてよい型の条件を付ける
as|値 as 型|「この型だ」と言い張る。中身は変わらない
is|x is 型|true を返したら x はこの型、と伝える戻り値の型
satisfies|satisfies 型|型に合うか点検しつつ、細かい型を残す
in|"項目" in 物|その項目を持っているか調べる
export|export|ほかのファイルから使えるように出す
exportDefault|export default|このファイルの代表として、1つだけ出す
import|import|ほかのファイルや部品から受け取る
importDefault|import 名前|代表（default）を、好きな名前で受け取る
importType|import type|型だけを受け取る。変換後には残らない
from|from "場所"|どのファイルや部品から受け取るか
declare|declare|「実物は別にある」と、型だけを宣言する
module|module "名前"|その名前の部品についての宣言
console|console|開発者用の画面（コンソール）を扱う道具
log|.log( )|渡した値を画面に表示する
toFixed|.toFixed( )|数を、小数の桁をそろえた文字にする。文字には使えない
length|.length|文字数、または配列の個数
Number|Number( )|値を数に直す
Error|Error( )|エラーの内容を表す物を作る
Promise|Promise|結果が後で決まる「約束」
all|.all( )|渡した約束が、全部そろうのを待つ
resolve|.resolve( )|すでに成功している約束を作る
then|.then( )|約束が成功した後にすることを渡す
setTimeout|setTimeout(関数, ミリ秒)|指定した時間がたった後に、関数を動かす予約をする
map|.map( )|全要素を1つずつ変換し、新しい配列を作る
filter|.filter( )|条件に合う要素だけを残し、新しい配列を作る
find|.find( )|条件に合う最初の1つを返す。無ければ undefined
sort|.sort( )|並べ替える。指定がなければ文字の順で、元の配列も変わる
toSorted|.toSorted( )|並べ替えた新しい配列を返す。元の配列は変わらない
join|.join("間")|配列の中身を、間に文字を挟んで1つの文字につなぐ
Set|Set|重複しない集まり
size|.size|Set に入っている個数
Date|Date(年, 月, 日)|日時を表す物を作る。月は 0 が1月
getMonth|.getMonth( )|月を返す。0 が1月
JSON|JSON|JSON（データを文字で書く形式）を扱う道具
parse|.parse( )|JSON の文字を、値に変換する。戻り値は any
Partial|Partial<型>|全項目を省略可にした型を作る
Omit|Omit<型, 項目>|指定した項目を除いた型を作る
Pick|Pick<型, 項目>|指定した項目だけの型を作る
Record|Record<鍵, 値>|鍵と値の対応表の型を作る
className|className|見た目を付けるための名前。HTML の class にあたる
div|div|ひとまとまりの箱を表す標準の要素
section|section|内容のひと区切りを表す標準の要素
p|p|段落を表す標準の要素
h1|h1|一番大きな見出しを表す標準の要素
`;
const json = `
{|{ }|設定をまとめる囲み。「"項目": 値」の形で並べる
compilerOptions|compilerOptions|点検と変換の設定を、この中に書く
strict|strict|厳しい点検をまとめて有効にする
noUncheckedIndexedAccess|noUncheckedIndexedAccess|配列などから取り出した値を「無いかもしれない」と扱う
target|target|どの世代の JavaScript に変換するか。ES の後の数字は規格の年
module|module|部品の受け渡し方式。ESNext は最新の標準方式、NodeNext は Node.js（JavaScript を動かす環境）に合わせる方式
moduleResolution|moduleResolution|import の相手の探し方。bundler はビルドツール（公開用にまとめる道具）に合わせる
noEmit|noEmit|点検だけをして、変換後のファイルを出さない
outDir|outDir|変換後のファイルを置くフォルダ
include|include|点検するフォルダやファイル
name|name|このプロジェクトの名前
type|type|"module" なら、.js ファイルを標準の import / export 方式として扱う
private|private|誤って一般公開しないための印
scripts|scripts|よく使う命令に短い名前を付ける
check|check|自分で付けた名前。npm run check と打つと、右の命令が動く。tsc は TypeScript の点検と変換をする命令、--noEmit は点検だけの指定
dependencies|dependencies|動かす時に必要な部品
devDependencies|devDependencies|開発する時だけ必要な部品
tendon|tendon（部品名）|架空の部品。^1.4.0 は 1.4.0 以上 2.0.0 未満を許す
pendant|pendant（部品名）|架空の部品。^2.3.1 は 2.3.1 以上 3.0.0 未満を許す
typescript|typescript（部品名）|TypeScript 本体。~5.9.0 は 5.9.0 以上 5.10.0 未満を許す
`;
const dict = (s) => new Map(s.trim().split("\n").map((l) => {
  // 「|union」だけは見出しが | で始まる
  const i = l.indexOf("|", 1), j = l.indexOf("|", i + 1);
  return [l.slice(0, i), [l.slice(i + 1, j).replace("&#124;", "|"), l.slice(j + 1)]];
}));
const T = dict(table), J = dict(json), K = ts.SyntaxKind;
const skip = new Set([";", ",", ")", "]", "}", "/>", "/", ""]);

function keyOf(n, declared) {
  const t = n.getText(), p = n.parent, k = n.kind, P = p.kind, up = p.parent?.kind;
  if (k === K.StringLiteral) return P === K.LiteralType ? "literalType" : null;
  if (k === K.NumericLiteral || k === K.JsxText || k === K.EndOfFileToken) return null;
  if (k === K.PrivateIdentifier) return "#name";
  if (k === K.Identifier) {
    if (/[^\x00-\x7f]/.test(t)) return null; // 日本語の名前は、作者が付けたもの
    if (t === "undefined") return t;
    if (P === K.ImportClause) return "importDefault";
    if ((P === K.PropertyAccessExpression && p.name === n) || !declared.has(t)) return declared.has(t) ? null : t;
    return null;
  }
  if (skip.has(t)) return null;
  if (t === "=") return { [K.VariableDeclaration]: "=var", [K.TypeAliasDeclaration]: "=type", [K.Parameter]: "=param", [K.PropertyDeclaration]: "=field", [K.JsxAttribute]: "=jsx", [K.BinaryExpression]: "=assign" }[P] ?? "=不明";
  if (t === ":") {
    if (P === K.ConditionalExpression) return null; // ? の注で説明済み
    if (P === K.PropertyAssignment) return ":prop";
    if (P === K.PropertySignature) return ":propType";
    if (P === K.CaseClause || P === K.DefaultClause) return ":case";
    if (P === K.BindingElement) return ":bind";
    return P === K.VariableDeclaration || P === K.Parameter || P === K.PropertyDeclaration ? ":type" : ":return";
  }
  if (t === "?") return P === K.ConditionalExpression ? "?cond" : "?opt";
  if (t === "=>") return P === K.FunctionType ? "=>type" : "=>";
  if (t === "|") return "|union";
  if (t === "{") return { [K.Block]: "block", [K.CaseBlock]: "block", [K.ModuleBlock]: "declBlock", [K.ClassDeclaration]: "classBlock", [K.ObjectLiteralExpression]: "object", [K.TypeLiteral]: "objectType", [K.InterfaceDeclaration]: "objectType", [K.ObjectBindingPattern]: "unpack", [K.JsxExpression]: "jsxExpr", [K.NamedImports]: "named" }[P] ?? "{不明" + K[P];
  if (t === "[") return { [K.ArrayLiteralExpression]: "array", [K.ElementAccessExpression]: "index", [K.ArrayType]: "arrayType", [K.TupleType]: "tuple" }[P] ?? "[不明";
  if (t === "(") return P === K.CallExpression || P === K.NewExpression ? "call" : P === K.ParenthesizedExpression ? "paren" : [K.IfStatement, K.SwitchStatement].includes(P) ? null : "params";
  if (t === "<" || t === ">") {
    if (P === K.BinaryExpression) return t;
    if (t === ">") return null;
    if (P === K.JsxClosingElement) return "jsxClose";
    if (P === K.JsxOpeningElement) return "jsxOpen";
    if (P === K.JsxSelfClosingElement) return "jsxSelf";
    if (P === K.TypeReference || P === K.CallExpression) return "typeArgs";
    if (n.parent.typeParameters) return "typeParams";
    return "<不明" + K[P];
  }
  if (t === "default") return P === K.DefaultClause ? "default" : "exportDefault";
  if (t === "export" && P === K.ExportAssignment) return null; // export default の注にまとめる
  if (t === "typeof") return P === K.TypeQuery ? "typeofType" : "typeof";
  if (t === "extends") return "extendsType";
  if (t === "type" && P === K.ImportClause) return "importType";
  return t;
}

/** 行ごとの注 [[見出し, 説明], …] を返す。同じ話の中では最初に出た所だけに付ける。 */
export function annotate({ lang, lines }) {
  const out = lines.map(() => []), seen = new Set(), missing = new Set();
  const add = (D, line, key) => {
    if (key === null || seen.has(key)) return;
    seen.add(key);
    D.has(key) ? out[line].push(D.get(key)) : missing.add(key);
  };
  if (lang === "json") {
    add(J, 0, "{");
    lines.forEach((l, i) => { for (const m of l.matchAll(/"(\w+)"\s*:/g)) add(J, i, m[1]); });
  } else {
    const src = lines.join("\n");
    const sf = ts.createSourceFile(lang === "tsx" ? "a.tsx" : "a.ts", src, ts.ScriptTarget.Latest, true);
    const declared = new Set();
    (function walk(n) {
      if (n.name && ts.isIdentifier(n.name) && n.kind !== K.PropertyAccessExpression && n.kind !== K.JsxAttribute) declared.add(n.name.text);
      if (n.kind === K.PropertyDeclaration) declared.add(n.name.getText(sf).replace("#", ""));
      ts.forEachChild(n, walk);
    })(sf);
    (function walk(n) {
      const kids = n.getChildren(sf);
      if (kids.length) return kids.forEach(walk);
      if (n.getWidth(sf)) add(T, sf.getLineAndCharacterOfPosition(n.getStart(sf)).line, keyOf(n, declared));
    })(sf);
    lines.forEach((l, i) => { if (l.startsWith("// ===")) add(T, i, "file"); else if (l.includes("//")) add(T, i, "//"); });
  }
  if (missing.size) throw new Error("注がありません: " + [...missing].join("  "));
  return out;
}
