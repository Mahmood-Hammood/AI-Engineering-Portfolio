export const initialSimulation={stage:-1,running:false};
export function simulationReducer(state, action){
 const {last}=action;
 switch(action.type){
  case 'reset':return initialSimulation;
  case 'start':return {stage:state.stage<0||state.stage===last?0:state.stage,running:true};
  case 'pause':return {...state,running:false};
  case 'step':
   if(state.running||state.stage===last)return state;
   return {stage:Math.min(state.stage+1,last),running:false};
  case 'tick':{
   if(!state.running)return state;
   const stage=Math.min(state.stage+1,last);
   return {stage,running:stage<last};
  }
  default:return state;
 }
}
