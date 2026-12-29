// Both the folding chart and the cast miniature use the same horizontal survey.
import {bounds} from './north-plan.js';
export const centre=[-124,-397],reduction=400,rise=500;
export const local=(x,z,h=0)=>[(x-centre[0])/reduction,h/rise,(z-centre[1])/reduction];
export const mainland=[[bounds.l,bounds.n],[bounds.r,bounds.n],[bounds.r,bounds.s],[-129,-570],[-129,-627.73],[-289,-627.73],[-289,-570],[bounds.l,bounds.s]];
export const harbour=[[-150,128],[-150,0],[-94,0],[-94,-67],[-86,-67],[-86,0],[91,0],[91,-46],[101,-46],[101,0],[150,0],[150,128],[12,128],[12,157],[-12,157],[-12,128]];
