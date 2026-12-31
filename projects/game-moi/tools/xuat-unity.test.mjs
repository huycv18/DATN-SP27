// Chạy: node projects/game-moi/tools/xuat-unity.test.mjs
import assert from 'node:assert/strict';
import { ghepChu, giong, gopThamSo, gopTheoUse } from './xuat-unity.mjs';

const cu = 'Key,Text\nitem.A,Cũ\nitem.CGO-1,Riêng\nline.VO_1,"Cũ, có phẩy"\nroom.X,Giữ\n';
const item = 'ItemDefinitionID,NameKey\nA,"Mới, có phẩy"\nB,Thêm\n';
assert.equal(ghepChu(cu, item, { VO_1: 'Câu mới', VO_2: 'Chưa dùng' }), 'Key,Text\nitem.A,"Mới, có phẩy"\nitem.CGO-1,Riêng\nitem.B,Thêm\nline.VO_1,Câu mới\nroom.X,Giữ\n');
assert.equal(ghepChu(cu, 'ItemDefinitionID,NameKey\nA,Cũ\n', {}), cu);
assert.ok(giong('a.json', '{"a":[1,2]}', '{ "a": [1, 2] }') && !giong('a.json', '[1]', '[2]') && !giong('a.csv', '[1]', '[ 1]'));
assert.equal(gopThamSo('T,R,F,V\nA,1,x,1\nA,1,y,2\n', 'T,R,F,V\nA,1,x,9\n'), 'T,R,F,V\nA,1,x,9\nA,1,y,2\n');
const u = 'RecipeID,Use,Item\nA,Refine,1\nB,Trade,cũ\nC,Upgrade,2\n';
assert.equal(gopTheoUse(u, 'RecipeID,Use,Item\nA,Refine,9\nD,Trade,x\nD,Trade,y\n', 'Trade'), 'RecipeID,Use,Item\nA,Refine,1\nD,Trade,x\nD,Trade,y\nC,Upgrade,2\n');
console.log('xuat-unity.test: đạt');
