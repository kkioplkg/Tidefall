// Both packages keep the same streets, journeys and story. The map build
// uses the project’s three instrumental district recordings and station
// bells only. Its music takes are independent of the personal edition.
import features from '../assets/score/cues.json';
import districts from '../assets/lake-score/cues.json';
export const localSessions=features.length>0;
export const studioChannel=localSessions?2:5+districts.findIndex(q=>q.id==='shift');
export const albums=[...features,...districts];
const crop=districts.find(q=>q.id==='bloom');
export const stylus={name:crop.cn,title:crop.en+'　/　'+crop.cn,label:'FIRST CROP',duration:crop.loopSeconds};
export const loops=localSessions?{}:{air:'bloom',ferry:'shift',orbit:'shift',copper:'rivet'};
export const bulletin={
 gap:'04:53　·　［站名缺失］　　请把湿外套挂上去。下一站，金塔。',
 reply:'北缝，北缝。请把湿外套挂上去，别坐在筐带上。下一站，金塔。',
 out:'十二号线　·　下一站，金塔南站。',reverse:'十二号线　·　下一站，北缝。',
 north:'北缝总站到了。',west:'金塔南站　·　西堤工班到站。',east:'金塔南站　·　晴棚首筐到站。'
};
