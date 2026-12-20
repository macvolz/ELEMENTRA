export interface ElementData {name:string;symbol:string;number:number;atomic_mass:number;category:string;xpos:number;ypos:number;period:number;group:number|null;summary:string;source:string;electron_configuration:string;shells:number[];phase:string;appearance:string|null;discovered_by:string|null;named_by:string|null;melt:number|null;boil:number|null;density:number|null;density_unit:string;electronegativity_pauling:number|null;atomic_radii:Record<string,number[]|null>|null;electron_affinity:number|null;ionization_energies:number[];block:string}
export const families = [ ['Alkali metals','#ff8190'], ['Alkaline earth metals','#ffb46e'], ['Transition metals','#f3cf71'], ['Post-transition metals','#78dcb1'], ['Metalloids','#62dddc'], ['Nonmetals','#82baff'], ['Halogens','#a9a3ff'], ['Noble gases','#d5a0ff'], ['Lanthanides','#f0a0cc'], ['Actinides','#ec9e83'] ] as const;
const halogens = [9,17,35,53,85,117];
export function family(e:ElementData){ const c=e.category; return halogens.includes(e.number)?6:c.includes('lanthanide')?8:c.includes('actinide')?9:c.includes('noble gas')?7:c.includes('post-transition')?3:c.includes('transition') ? (e.number===113?3:2):c.includes('metalloid')?4:c.includes('alkaline')?1:c.includes('alkali')?0:5; }
export const nameOf = (e:ElementData)=>families[family(e)][0];
export const colorOf = (e:ElementData)=>families[family(e)][1];
export const mass = (e:ElementData)=>String(e.atomic_mass);
export const rowOf = (e:ElementData)=>e.ypos>7?e.ypos:e.ypos+1;
export const facts = ['Helium was identified in the Sun’s spectrum before it was found on Earth.','Liquid bromine and liquid mercury are elements at ordinary room temperature.','Carbon forms both diamond and graphite, with very different structures.'];
