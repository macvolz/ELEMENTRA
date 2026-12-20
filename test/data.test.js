import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const {elements}=JSON.parse(readFileSync(new URL('../public/elements.json',import.meta.url)));
const symbols='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
test('118 ordered atomic numbers and canonical symbols; unique table positions',()=>{assert.equal(elements.length,118);assert.deepEqual(elements.map(e=>e.symbol),symbols);assert.deepEqual(elements.map(e=>e.number),symbols.map((_,i)=>i+1));assert.equal(new Set(elements.map(e=>`${e.xpos},${e.ypos}`)).size,118);assert.equal(new Set(elements.map(e=>e.name)).size,118);for(const e of elements){assert.ok(e.name&&e.category&&e.electron_configuration&&e.summary);assert.ok(e.atomic_mass>0);assert.ok(e.xpos>=1&&e.xpos<=18&&e.ypos>=1&&e.ypos<=10)}});
