import {lakeHouse} from './lake-house.js';
import {eastGarden} from './east-walk.js';
import {voyagers} from './voyagers.js';
import {visitors} from './visitors.js';
import {waterbus} from './waterbus.js';
import {riverwalk} from './riverside.js';
import {openGallery} from './pavilions.js';
import {showers} from './rain.js';
import {railing} from './iron.js';
import {arches} from './arches.js';
import {arboretum,promenade} from './elm.js';
import {lining} from './row.js';
import {lampsOn} from './lamplight.js';
import {homeGeometry} from './door.js';
import {prairie} from './meadows.js';
import {headland} from './headland.js';
import {willows} from './willows.js';
import {lowlands} from './lowlands.js';
import {plaza} from './parvis.js';
import {commons} from './commons.js';
import {dials} from './dials.js';
import {parade} from './parade.js';
import {gardenPlan,greenway} from './greenway.js';
import {middle} from './infill.js';
import {avenues} from './boulevard.js';
import {district} from './city.js';
import {forum} from './forum.js';
import {atmosphereLights} from './optics.js';
import {passage} from './passage.js';
import {salon} from './salon.js';
import {water} from './river.js';
import {pool} from './pool.js';
import {streets} from './ground.js';
import {towers} from './spires.js';
import {reachStudy} from './wind/edition.js';
import {outcrops} from './reach/outcrops.js';
import {westLight} from './reach/lightkeeper.js';
import {lyre} from './reach/lyre.js';
import {footpath} from './reach/track.js';
import {testStreet} from './frontage-sample.js';
import {foglight} from './foglight.js';
export function world(ctx){
 const p=pool(ctx);
 streets(p);prairie(p);p.solids=towers(p);
 railing(p);arches(p);salon(p);p.elm=arboretum(p);promenade(p);lining(p);homeGeometry(p);forum(p);passage(p);district(p);avenues(p);plaza(p);middle(p);gardenPlan(p);parade(p);dials(p);openGallery(p);foglight(p);commons(p);greenway(p);riverwalk(p);willows(p);headland(p);lowlands(p);
 if(reachStudy){lyre(p);footpath(p);outcrops(p);westLight(p)}
 if(typeof __TIDEFALL_STREET_TEST__!=='undefined'&&__TIDEFALL_STREET_TEST__)testStreet(p);
 eastGarden(p);lakeHouse(p);p.elm.finish();waterbus(p);visitors(p);voyagers(p);lampsOn(p);atmosphereLights(p);p.water=water(p);showers(p);return p
}
