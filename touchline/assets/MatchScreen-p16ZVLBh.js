import{A as e,C as t,D as n,E as r,M as i,O as a,S as o,T as s,_ as c,a as l,b as u,c as d,d as f,f as p,g as m,h,i as g,j as _,k as v,l as y,m as b,n as x,o as S,p as C,r as w,s as T,t as E,u as D,v as O,w as k,x as A,y as j}from"./index-CaoDSj0l.js";var M={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]],aliases:[`alert-circle`,`circle-alert`]};M.node;var N=v(M),P={name:`maximize-2`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`m21 3-7 7`,key:`1l2asr`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M9 21H3v-6`,key:`wtvkvv`}]]};P.node;var ee=v(P),te={name:`pause`,size:24,node:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]};te.node;var ne=v(te),re={name:`radio`,size:24,node:[[`path`,{d:`M16.247 7.761a6 6 0 0 1 0 8.478`,key:`1fwjs5`}],[`path`,{d:`M19.075 4.933a10 10 0 0 1 0 14.134`,key:`ehdyv1`}],[`path`,{d:`M4.925 19.067a10 10 0 0 1 0-14.134`,key:`1q22gi`}],[`path`,{d:`M7.753 16.239a6 6 0 0 1 0-8.478`,key:`r2q7qm`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]};re.node;var ie=v(re),F=i(_(),1),ae=1/90,I={radius:.11,mass:.43,gravity:9.81,drag:.01326,magnus:.0045,spinDecay:.34,bounce:.58,bounceHoriz:.82,rollRes:.65,settleVz:.55,maxSpeed:42},L={halfLength:b.halfLength,halfWidth:b.halfWidth,goalHalf:b.goalWidth/2,goalHeight:b.goalHeight,postRadius:b.postRadius,penaltyDepth:b.penaltyAreaDepth,penaltyHalfWidth:b.penaltyAreaWidth/2,sixYardDepth:b.sixYardDepth,sixYardHalfWidth:b.sixYardWidth/2,penaltySpot:b.penaltySpot,centreCircle:b.centreCircle},R={walkSpeed:2.1,jogBase:4.35,jogPace:.008,sprintBase:6.35,sprintPace:.022,accelBase:5,accelPace:.02,decel:9,turnRate:7.5,keeperSprintBase:5.6,keeperPace:.014,dribbleBase:4.35,dribbleDribbling:.024,dribblePace:.008,minStaminaFactor:.74,minAccelFactor:.76,sprintFloor:8,sprintDistance:9.5,jogDistance:3},oe={startBase:88,startFitness:.3,startAttr:.16,subBase:86,subFitness:.25,drainSprint:.071,drainRun:.024,drainJog:.011,drainWalk:.0025,recoverIdle:.034,recoverWalk:.011,attrBase:1.25,attrDiv:160,pressFactor:[.93,.97,1.06,1.17],tempoFactor:[.95,1,1.06],halftimeRecover:9},se={aiTicks:9,tackleCheckTicks:3,controlCheckTicks:1,settleMin:.08,settleMax:.22,tackleCooldown:.9,tackleCooldownMin:.55,slideCooldown:7.5,keeperHoldMin:.7,keeperHoldMax:1.5},ce={defensive:-2,cautious:-1,balanced:0,positive:1,attacking:2},le={low:0,mid:1,high:2,ultra:3},ue={slow:-1,normal:0,fast:1},de={narrow:-1,normal:0,wide:1},fe={deep:-1,standard:0,high:1},pe={short:-1,mixed:0,direct:1};function me(e){switch(e.position){case`GK`:return`GK`;case`CB`:return`CB`;case`LB`:case`RB`:return`FB`;case`DM`:return`DM`;case`CM`:return`CM`;case`AM`:return`AM`;case`LW`:case`RW`:return`W`;case`ST`:return`ST`;default:return`CM`}}L.goalHalf,L.goalHeight;function z(e,t,n){return e<t?t:e>n?n:e}function he(e,t,n){return e+(t-e)*n}function ge(e,t,n,r){let i=e-n,a=t-r;return i*i+a*a}function _e(e,t,n,r){return Math.hypot(e-n,t-r)}var ve=_e;function B(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s;if(c<1e-9)return{d2:ge(e,t,n,r),t:0};let l=((e-n)*o+(t-r)*s)/c;return l=l<0?0:l>1?1:l,{d2:ge(e,t,n+o*l,r+s*l),t:l}}function ye(e,t=2){let n=10**t;return Math.round(e*n)/n}function be(e,t,n,r){let i=6.08+e*.26,a=z((t-70)*.011,-.16,.28),o=z((n-50)*.0018,-.08,.08),s=z((r-50)*.001,-.04,.04);return z(i+a+o+s,6,6.85)}function V(e,t,n){t&&t.onPitch&&(t.rating=z(t.rating+n,4,10))}function H(e,t){for(let n of e.onPitch)n.team===t&&(n.isGK?V(e,n,-.2):(n.role===`CB`||n.role===`FB`||n.role===`DM`)&&V(e,n,-.06))}function xe(e){for(let t of[`home`,`away`]){let n=e[t],r=t===`home`?e.away:e.home,i=n.score-r.score,a=r.score===0;for(let n of e.onPitch){if(n.team!==t)continue;let r=0;i>0?r+=.12:i<0&&(r-=.06),a&&(n.isGK?r+=.45:n.role===`CB`||n.role===`FB`?r+=.22:n.role===`DM`&&(r+=.1)),r!==0&&V(e,n,r)}for(let n of e.allPlayers)n.team!==t||n.onPitch||U(n,i,a)!==0&&(n.rating=z(n.rating+U(n,i,a),4,10))}}function U(e,t,n){let r=0;return t>0?r+=.1:t<0&&(r-=.05),n&&e.isGK&&(r+=.3),r}function Se(){return{possession:50,shots:0,shotsOnTarget:0,xg:0,passes:0,passesCompleted:0,tackles:0,interceptions:0,fouls:0,corners:0,offsides:0,yellowCards:0,redCards:0,saves:0}}function Ce(e){return e===`home`?`away`:`home`}function W(e,t){return t===`home`?e.home:e.away}function we(e){return{...d,...e??{}}}function Te(e){return e*L.halfLength}function Ee(e){return-e*L.halfLength}function De(e,t){return t===1?(e+L.halfLength)/(L.halfLength*2):(L.halfLength-e)/(L.halfLength*2)}function Oe(e,t){return t===1?-L.halfLength+e*L.halfLength*2:L.halfLength-e*L.halfLength*2}function ke(e,t,n){let r=(t-Ee(e.attackDir))*e.attackDir;return r>=0&&r<=L.penaltyDepth&&Math.abs(n)<=L.penaltyHalfWidth}var Ae=2700,je=5400;function Me(e){return e.half===1?e.time<Ae?Math.max(1,Math.min(45,Math.floor(e.time/60)+1)):45:e.time<je?Math.max(46,Math.min(90,Math.floor(e.time/60)+1)):90}function Ne(e){return e.phase===`halftime`||e.half===1&&e.time>=Ae?z(Math.ceil((e.time-Ae)/60),1,e.added1):e.half===2&&e.time>=je?z(Math.ceil((e.time-je)/60),1,e.added2):0}function Pe(e){return e.half===1?e.time<Ae?{minute:Math.max(1,Math.min(45,Math.floor(e.time/60)+1))}:{minute:45,stoppage:z(Math.ceil((e.time-Ae)/60),1,e.added1)}:e.time<je?{minute:Math.max(46,Math.min(90,Math.floor(e.time/60)+1))}:{minute:90,stoppage:z(Math.ceil((e.time-je)/60),1,e.added2)}}var Fe={pace:60,shooting:55,passing:60,dribbling:58,defending:55,physical:60,stamina:65,vision:58,decisions:58,composure:58,teamwork:60,goalkeeping:20,aggression:50};function Ie(e,t,n,r){return{id:e,clubId:t,name:`球员${r}`,number:r,position:n,age:25,nationality:`中国`,height:180,foot:`R`,attrs:{...Fe},ovr:60,potential:65,value:100,wage:100,contractYears:2,morale:60,form:60,fitness:80,seasonStats:{apps:0,goals:0,assists:0,yellow:0,red:0,ratingSum:0,minutes:0,cleanSheets:0,saves:0},injuryWeeks:0,suspension:0,transferListed:!1,isStar:!1,avatarSeed:1}}function Le(e,t,n,r,i,a,o,s){let c={...t.attrs},l=me(i),u=Oe(z(i.x*.46,.03,.46),a),d=z(i.y*31*a,-L.halfWidth+1.5,L.halfWidth-1.5),f=c.stamina??60,p=t.fitness??80,m;m=o?z(88+(p-75)*.3+(f-65)*.16,58,100):z(86+(p-75)*.25+(f-65)*.14,55,100);let h=be(s,t.ovr??65,t.form??55,t.morale??55);return{id:t.id,team:n,name:t.name,shortName:T(t.name),number:t.number??0,position:t.position,role:l,slotId:r,slotX:i.x,slotY:i.y,slotLine:i.line,attrs:c,isGK:l===`GK`,onPitch:o,subbedIn:!1,x:u,y:d,vx:0,vy:0,facing:a===1?0:Math.PI,speed:0,stamina:m,rating:h,baseRating:h,targetX:u,targetY:d,intent:1,overrideX:u,overrideY:d,overrideUntil:0,restartX:u,restartY:d,restartIntent:1,tackleCooldown:0,slideCooldown:0,controlCooldown:0,actionCooldown:0,holdUntil:0,anim:null,animUntil:0,runSide:0,runSlack:0,runTimer:0,chaseBias:0,passive:0,secondsPlayed:0,yellowCount:0,sentOff:!1,lastTackleTime:-10}}function Re(e,t,n,r,i,a,o){let s=y.includes(n.formation)?n.formation:y.includes(r.formation??``)?r.formation:`4-3-3`,c=w(s),l=new Set,u=[],d=Object.values(e.config.players??{}).filter(e=>e&&e.clubId===r.id),f=n.starters??{},p=0;for(let n of c.slots){let o=f[n.id],s=o?e.config.players?.[o]:void 0;if(!s||l.has(s.id)){let e=d.filter(e=>!l.has(e.id)&&e.position===n.position),t=d.filter(e=>!l.has(e.id));s=e[0]??t[0],o=s?.id}if(!s||l.has(s.id)||!o){let e=`fallback-${t}-${n.id}-${p}`;s=Ie(e,r.id,n.position,90+p),o=e}l.add(o);let c=Le(e,s,t,n.id,n,i,!0,a.next());u.push(c),p++}let m=[],h=Array.isArray(n.bench)?n.bench:[];for(let n of h){if(m.length>=7)break;if(!n||l.has(n))continue;let r=e.config.players?.[n];if(!r)continue;l.add(n),m.push(n);let o=Le(e,r,t,`bench`,{position:r.position,x:.045,y:0,line:`GK`},i,!1,a.next());o.slotId=`bench`,u.push(o)}return{team:{side:t,club:r,formationId:s,tactics:we(n.tactics??r.tactics),attackDir:i,bench:m,subsUsed:0,score:0,stats:Se(),possessionSeconds:0,subPlan:[],pressUntil:0,wonBallAt:-10,ownHalfSince:0,lastShotAt:0,tackleLockUntil:-10},players:u}}function ze(e,t,n){if(n===t)return[];let r=e.int(2,4),i=[[3340,3720],[3900,4320],[4440,4740],[4770,4980]],a=[];for(let t=0;t<r&&t<i.length;t++){let[n,r]=i[t];a.push({at:Math.round(n+e.next()*(r-n)),done:!1})}return a.sort((e,t)=>e.at-t.at),a}function Be(e){let t=x(e.seed??1),n=t.int(1,4),r=t.int(2,5),i={config:e,rng:t,matchId:e.fixtureId,userSide:e.userSide,home:null,away:null,allPlayers:[],onPitch:[],byId:new Map,phase:`first_half`,half:1,time:0,added1:n,added2:r,halfEnd:Ae+n*60,matchEnd:je+r*60,endPending:!1,endAfterPenalty:!1,mode:`restart`,ball:null,restart:null,goalTimer:0,goalFor:null,goalCelebrantId:null,goalKickoffTeam:null,pendingShot:null,pendingPass:null,lastPass:null,deflectedShot:null,lastKickoffAt:-30,woodworkShot:null,events:[],nextEventId:1,scorers:[],cards:[],lastGoal:null,attendance:Math.max(0,Math.round(e.attendance??0)),possessionTeam:null,kickoffTeamFirstHalf:`home`,tick:0,passSeq:0,nextSubCheckAt:30,nextAIDecisionTick:0,aiDirty:!0,debug:{shotsBlocked:0,woodwork:0,ownGoals:0,penalties:0,redCards:0,savesParried:0,savesCaught:0,interceptions:0,headers:0,clearances:0,longBalls:0,crosses:0,throughBalls:0,dribbles:0,ctrlFailures:0,looseClaims:0,offsideFlags:0,maxBallSpeed:0,lastBallOutAt:0,lastBlock:0,cornersTaken:0,freeKicks:0,tackleAttempts:0,tackleSuccess:0,tackleFouls:0,tackleMiss:0,passIntercepted:0,passDeflected:0,passControlFail:0,passDead:0,passOut:0,shotGoals:0,shotSaves:0,shotMissed:0,shotBlocked:0,shotWoodwork:0,outThrowIn:0,outCorner:0,outGoalKick:0,passCompleted:0,passGKClaim:0,passHeaderEnd:0,gkOnTarget:0,gkWindow:0,gkNoReach:0,gkSaved:0,gkBeaten:0,gkLog:[],tackleRolls:0,tackleCommitFails:0,ownerTicks:0,carrierSlowTicks:0,shotOrigins:{},shotLog:[],tackleLog:[]},endedAt:0,resultCache:null},a=Re(i,`home`,{formation:e.homeSetup.formation,starters:e.homeSetup.starters??{},bench:e.homeSetup.bench??[],tactics:e.homeSetup.tactics},e.homeClub,(e.userSide,1),t,e.userSide),o=Re(i,`away`,{formation:e.awaySetup.formation,starters:e.awaySetup.starters??{},bench:e.awaySetup.bench??[],tactics:e.awaySetup.tactics},e.awayClub,-1,t,e.userSide);i.home=a.team,i.away=o.team,i.home.attackDir=1,i.away.attackDir=-1,i.allPlayers=[...a.players,...o.players];for(let e of i.allPlayers)i.byId.has(e.id)||i.byId.set(e.id,e);return i.onPitch=i.allPlayers.filter(e=>e.onPitch),i.home.subPlan=ze(t,e.userSide,`home`),i.away.subPlan=ze(t,e.userSide,`away`),i.ball={x:0,y:0,z:I.radius,vx:0,vy:0,vz:0,spinX:0,spinY:0,spinZ:0,ownerId:null,lastTouchTeam:null,lastTouchPlayerId:null,lastKickId:null,lastKickTime:-10,noControlUntil:0,looseSince:0,rolling:!0},i.possessionTeam=`home`,i.kickoffTeamFirstHalf=`home`,i}function Ve(e,t,n={}){let r=Pe(e),i={id:e.nextEventId++,type:t,minute:r.minute};r.stoppage&&(i.stoppage=r.stoppage),n.team&&(i.team=n.team);let a=n.playerId?e.byId.get(n.playerId):void 0;a&&(i.playerId=a.id,i.playerName=a.name);let o=n.secondaryPlayerId?e.byId.get(n.secondaryPlayerId):void 0;return o&&(i.secondaryPlayerId=o.id,i.secondaryPlayerName=o.name),n.detail&&Object.keys(n.detail).length>0&&(i.detail=n.detail),e.events.push(i),i}function He(e,t){if(t.anim&&e.time<t.animUntil)return t.anim;if(e.mode===`goal`&&e.goalCelebrantId===t.id&&e.goalFor===t.team)return`celebrate`;if(e.mode===`restart`&&e.restart&&e.restart.takerId===t.id){if(e.restart.type===`throw_in`&&e.restart.timer<.9)return`throw`;if(e.restart.timer<=.25)return`kick`}return e.ball.ownerId===t.id?t.speed>1.1?`dribble`:`idle`:t.speed>6?`sprint`:t.speed>.8?`run`:`idle`}function Ue(e){let t=e.home.stats,n=e.away.stats,r=e.home.possessionSeconds+e.away.possessionSeconds,i=50;r>.01&&(i=Math.round(e.home.possessionSeconds/r*100)),i=z(i,0,100);let a=(e,t)=>({possession:t,shots:e.shots,shotsOnTarget:e.shotsOnTarget,xg:ye(e.xg,2),passes:e.passes,passesCompleted:e.passesCompleted,tackles:e.tackles,interceptions:e.interceptions,fouls:e.fouls,corners:e.corners,offsides:e.offsides,yellowCards:e.yellowCards,redCards:e.redCards,saves:e.saves});return{home:a(t,i),away:a(n,100-i)}}function We(e){let t=Me(e),n=Ne(e),r=n>0?`${t}+${n}'`:`${t}'`,i=Ue(e),a=e.onPitch.map(t=>({id:t.id,team:t.team,name:t.name,shortName:t.shortName,number:t.number,position:t.position,slotId:t.slotId,x:ye(t.x,3),y:ye(t.y,3),vx:ye(t.vx,3),vy:ye(t.vy,3),speed:ye(t.speed,2),facing:ye(t.facing,3),stamina:ye(z(t.stamina,0,100),1),rating:ye(z(t.rating,4,10),1),isGK:t.isGK,state:He(e,t)})),o=e.ball,s=null;return e.mode===`restart`&&e.restart&&(s={type:e.restart.type,team:e.restart.team,timer:ye(Math.max(0,e.restart.timer),2)}),{matchId:e.matchId,clockLabel:r,minute:t,time:ye(e.time,3),half:e.half,stoppage:n,phase:e.phase,score:{home:e.home.score,away:e.away.score},attackDir:{home:e.home.attackDir,away:e.away.attackDir},ball:{x:ye(o.x,3),y:ye(o.y,3),z:ye(o.z,3),vx:ye(o.vx,3),vy:ye(o.vy,3),vz:ye(o.vz,3),spinX:ye(o.spinX,2),spinY:ye(o.spinY,2),spinZ:ye(o.spinZ,2),ownerId:o.ownerId,...o.lastTouchTeam?{lastTouchTeam:o.lastTouchTeam}:{},...o.lastTouchPlayerId?{lastTouchPlayerId:o.lastTouchPlayerId}:{}},players:a,events:e.events.slice(),stats:i,bench:{home:e.home.bench.slice(),away:e.away.bench.slice()},subsUsed:{home:e.home.subsUsed,away:e.away.subsUsed},restart:s,lastGoal:e.lastGoal?{...e.lastGoal}:null,attendance:e.attendance,userSide:e.userSide,tactics:{home:we(e.home.tactics),away:we(e.away.tactics)}}}function Ge(e){let t={home:{},away:{}},n={home:{},away:{}};for(let r of e.allPlayers){if(r.secondsPlayed<=0&&!r.subbedIn&&!r.sentOff)continue;let e=r.team;t[e][r.id]=ye(z(r.rating,4,10),1),n[e][r.id]=z(Math.round(r.secondsPlayed/60),1,90)}let r=Ue(e);return{fixtureId:e.config.fixtureId,round:e.config.round,homeId:e.home.club.id,awayId:e.away.club.id,homeGoals:e.home.score,awayGoals:e.away.score,stats:r,scorers:e.scorers.map(e=>({...e})),cards:e.cards.map(e=>({...e})),ratings:t,minutes:n,events:e.events.slice(),attendance:e.attendance,engine:`live`}}function Ke(e){if(e.phase!==`halftime`&&e.phase!==`fulltime`){if(e.pendingPass=null,e.pendingShot=null,e.deflectedShot=null,e.woodworkShot=null,e.lastPass=null,e.restart=null,e.goalFor=null,e.goalCelebrantId=null,e.goalTimer=0,e.endAfterPenalty=!1,e.endPending=!1,e.ball.ownerId=null,e.ball.vx=0,e.ball.vy=0,e.ball.vz=0,e.ball.z=I.radius,e.ball.spinX=0,e.ball.spinY=0,e.ball.spinZ=0,e.phase===`first_half`){e.phase=`halftime`,e.mode=`ended`,e.endedAt=e.time,e.home.attackDir=-1,e.away.attackDir=1;for(let t of e.onPitch){let n=W(e,t.team).attackDir,r=Oe(z(t.slotX*.46,.03,.46),n),i=z(t.slotY*31*n,-L.halfWidth+1.5,L.halfWidth-1.5);t.x=r,t.y=i,t.vx=0,t.vy=0,t.targetX=r,t.targetY=i,t.facing=n===1?0:Math.PI,t.overrideUntil=0,t.tackleCooldown=0,t.slideCooldown=0,t.actionCooldown=0,t.controlCooldown=0,t.stamina=z(t.stamina+9,0,100)}e.ball.x=0,e.ball.y=0,e.ball.z=I.radius;for(let t of[`home`,`away`]){let n=W(e,t);n.pressUntil=0,n.ownHalfSince=0}Ve(e,`half_time`,{detail:{homeGoals:e.home.score,awayGoals:e.away.score,addedTime:e.added1}}),e.aiDirty=!0}else{e.phase=`fulltime`,e.mode=`ended`,e.endedAt=e.time;for(let t of e.onPitch)t.vx=0,t.vy=0,t.speed=0,t.overrideUntil=0;xe(e),Ve(e,`full_time`,{detail:{homeGoals:e.home.score,awayGoals:e.away.score,addedTime:e.added2}}),e.aiDirty=!1}}}function qe(e){if(e.mode===`restart`&&e.restart)return e.restart.team;if(e.mode===`goal`&&e.goalFor)return Ce(e.goalFor);let t=e.ball.ownerId;if(t){let n=e.byId.get(t);if(n)return n.team}return e.pendingPass?e.pendingPass.fromTeam:e.ball.lastTouchTeam??e.possessionTeam}var Je=I.radius;function Ye(e,t){if(e.z<=Je+.003&&e.vz<=.05){e.z=Je,e.vz=0;let n=Math.hypot(e.vx,e.vy);if(n>.02){let r=n-(I.drag*n*n+I.rollRes)*t;if(r<=0)e.vx=0,e.vy=0;else{let t=r/n;e.vx*=t,e.vy*=t}e.x+=e.vx*t,e.y+=e.vy*t,e.spinX=-e.vy/Je,e.spinY=e.vx/Je,e.spinZ=0}else e.vx=0,e.vy=0,e.spinX=0,e.spinY=0,e.spinZ=0;return}let n=Math.hypot(e.vx,e.vy,e.vz),r=-I.drag*n*e.vx,i=-I.drag*n*e.vy,a=-I.gravity-I.drag*n*e.vz;if(n>.1){let t=e.spinX,n=e.spinY,o=e.spinZ;r+=I.magnus*(n*e.vz-o*e.vy),i+=I.magnus*(o*e.vx-t*e.vz),a+=I.magnus*(t*e.vy-n*e.vx)}e.vx+=r*t,e.vy+=i*t,e.vz+=a*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;let o=Math.exp(-I.spinDecay*t);if(e.spinX*=o,e.spinY*=o,e.spinZ*=o,e.z<=Je){if(e.vz<-I.settleVz){let t=-e.vz;e.z=Je,e.vz=t*I.bounce,e.vx*=I.bounceHoriz,e.vy*=I.bounceHoriz,e.spinX*=.5,e.spinY*=.5,e.spinZ*=.5}else e.z=Je,e.vz<0&&(e.vz=0),e.vx*=.92,e.vy*=.92}}function Xe(e,t,n,r,i,a,o,s,c,l){let u={x:e,y:t,z:n,vx:r,vy:i,vz:a,spinX:o,spinY:s,spinZ:c},d=Math.max(1,Math.ceil(l/ae)),f=l/d;for(let e=0;e<d;e++)Ye(u,f);return{x:u.x,y:u.y,z:u.z}}function Ze(e,t,n,r,i,a,o,s,c,l){let u=Math.max(.08,o),d=(r-e)/u,f=(i-t)/u,p=(a-n+.5*I.gravity*u*u)/u;for(let o=0;o<4;o++){let m=Xe(e,t,n,d,f,p,s,c,l,u),h=r-m.x,g=i-m.y,_=a-m.z,v=o===0?.95:o===1?.85:.7;if(d+=h/u*v,f+=g/u*v,p+=_/u*v,Math.abs(h)<.02&&Math.abs(g)<.02&&Math.abs(_)<.03)break}return{vx:d,vy:f,vz:p}}function Qe(e,t,n){return{sx:t*n,sy:-e*n,sz:0}}function $e(e,t){let n=e.ball,r=n.x,i=n.y,a=n.z;if(Ye(n,t),!Number.isFinite(n.x)||!Number.isFinite(n.y)||!Number.isFinite(n.z)||!Number.isFinite(n.vx)||!Number.isFinite(n.vy)||!Number.isFinite(n.vz))return n.x=0,n.y=0,n.z=Je,n.vx=0,n.vy=0,n.vz=0,n.z=Je,n.spinX=0,n.spinY=0,n.spinZ=0,e.pendingShot=null,{goalAt:null,frameHit:!1,out:null};let o=Math.hypot(n.vx,n.vy,n.vz);if(o>I.maxSpeed){let e=I.maxSpeed/o;n.vx*=e,n.vy*=e,n.vz*=e}o>e.debug.maxBallSpeed&&(e.debug.maxBallSpeed=o);let s={goalAt:null,frameHit:!1,out:null},c=null,l=1;r<L.halfLength&&n.x>=L.halfLength?(l=1,c=(L.halfLength-r)/(n.x-r)):r>-L.halfLength&&n.x<=-L.halfLength&&(l=-1,c=(-L.halfLength-r)/(n.x-r));let u=null,d=1;if(i<L.halfWidth&&n.y>=L.halfWidth?(d=1,u=(L.halfWidth-i)/(n.y-i)):i>-L.halfWidth&&n.y<=-L.halfWidth&&(d=-1,u=(-L.halfWidth-i)/(n.y-i)),c!==null&&(u===null||c<=u+1e-6)){let t=z(c,0,1),r=i+(n.y-i)*t,o=a+(n.z-a)*t,u=L.goalHalf,d=L.goalHeight,f=u-.1,p=d-.1,m=u+.16,h=d+.16;if(Math.abs(r)<=f&&o<=p)return s.goalAt=l,s.frameHit=!1,s;if(Math.abs(r)<=m&&o<=h&&o>=-.2){s.frameHit=!0;let t=o>p&&Math.abs(r)<=u;return n.x=l*(L.halfLength-.35),n.y=z(r,-L.halfWidth+.5,L.halfWidth-.5),t?(n.z=Math.max(Je,d-.25),n.vx=-Math.abs(n.vx)*.5*l,n.vy=n.vy*.35+(r>=0?-1:1)*.8,n.vz=-Math.abs(n.vz)*.4-.6):(n.z=z(o,Je,d-.1),n.vx=-Math.abs(n.vx)*.5*l,n.vy=(r>=0?1:-1)*(1.4+Math.abs(n.vy)*.25)-n.vy*.25,n.vz=Math.abs(n.vz)*.25+1.2),n.spinX*=.4,n.spinY*=.4,n.spinZ*=.4,e.debug.woodwork++,s}return s.out={kind:`goal_line`,side:l,x:l*L.halfLength,y:z(r,-L.halfWidth,L.halfWidth)},s}if(u!==null){let e=z(u,0,1),t=r+(n.x-r)*e;return s.out={kind:`throw_in`,side:d,x:z(t,-L.halfLength+.2,L.halfLength-.2),y:d*L.halfWidth},s}return(Math.abs(n.x)>L.halfLength+4||Math.abs(n.y)>L.halfWidth+4||n.z>40)&&(n.x=z(n.x,-L.halfLength+.5,L.halfLength-.5),n.y=z(n.y,-L.halfWidth+.5,L.halfWidth-.5),n.z=z(n.z,Je,3),n.vx=0,n.vy=0,n.vz=0),s}function et(e,t){let n=Math.hypot(e.vx,e.vy),r=n>.1?I.drag*n*n+I.rollRes:0,i=r>0?Math.min(t,n/r):t,a=n*i-.5*r*i*i,o=n>1e-5?a/n:0;return{x:e.x+e.vx*o,y:e.y+e.vy*o,z:Math.max(Je,e.z+e.vz*t-.5*I.gravity*t*t)}}var tt=I.radius;function nt(e,t,n,r){e.anim=t,e.animUntil=r+n}function rt(e,t){e.ball.lastTouchTeam=t.team,e.ball.lastTouchPlayerId=t.id}function it(e,t){let n=30,r=0;for(let i of e.onPitch){if(i.team===t.team)continue;let e=Math.hypot(i.x-t.x,i.y-t.y);e<n&&(n=e),e<4.6&&r++}return z(z(1-n/5.2,0,1)*.78+Math.min(1,Math.max(0,r-1))*.2,0,1)}function at(e,t){let n=W(e,t).attackDir,r=-1/0,i=-1/0;for(let a of e.onPitch){if(a.team===t)continue;let e=n*a.x;e>r?(i=r,r=e):e>i&&(i=e)}return i===-1/0?-L.halfLength:i}function ot(e,t,n){let r=W(e,t.team).attackDir,i=r*t.x;return i<=.5||i<=r*e.ball.x+.15?!1:i>at(e,t.team)+.25}function st(e,t){let n=[];for(let r of e.onPitch)r.team!==t.team||r.id===t.id||r.isGK||ot(e,r,t)&&n.push(r.id);return n}function ct(e,t,n,r){let i=Te(n),a=Math.abs(i-e),o=Math.hypot(a,t),s=z(1-Math.abs(t)/22,0,1),c=.32*Math.exp(-Math.max(0,o-5)/7.5)*(.3+.7*s);return r&&(c*=.46),z(c,.008,.54)}function lt(e,t,n,r){let i=it(e,t),a=(t.attrs.passing*.55+t.attrs.vision*.25+t.attrs.composure*.2)/100,o=.185+n*.0235,s=1.8-a*1.24;r===`cross`&&(s*=1.14),r===`through`&&(s*=1.25),r===`header`&&(s*=1.2),r===`clearance`&&(s*=.9),r===`throw`&&(s*=.8);let c=1+(1-t.stamina/100)*.2;return o*s*(1+i*.7)*c}function ut(e,t,n){let r=e.ball;if(n||r.ownerId===t.id||Math.hypot(r.x-t.x,r.y-t.y)<2.6)return{x:r.x,y:r.y,z:n?Math.max(tt,r.z):tt};let i=Math.cos(t.facing),a=Math.sin(t.facing);return{x:z(t.x+i*.35,-L.halfLength+.3,L.halfLength-.3),y:z(t.y+a*.35,-L.halfWidth+.3,L.halfWidth-.3),z:tt}}function dt(e){let t=e.pendingShot;if(t){if(!t.resolved){let n=Te(W(e,t.team).attackDir),r=ye(Math.hypot(n-t.fromX,t.fromY),1);t.woodwork?Ve(e,`shot_missed`,{team:t.team,playerId:t.shooterId,detail:{woodwork:!0,distance:r,...t.header?{header:!0}:{},...t.freeKick?{freeKick:!0}:{}}}):Ve(e,`shot_missed`,{team:t.team,playerId:t.shooterId,detail:{distance:r,...t.header?{header:!0}:{}}})}e.pendingShot=null}}function ft(e){let t=e.woodworkShot;if(!t)return;e.woodworkShot=null,e.deflectedShot&&e.deflectedShot.kind===`woodwork`&&(e.deflectedShot=null);let n=Te(W(e,t.team).attackDir);Ve(e,`shot_missed`,{team:t.team,playerId:t.shooterId,detail:{woodwork:!0,distance:ye(Math.hypot(n-t.fromX,t.fromY),1),...t.header?{header:!0}:{},...t.freeKick?{freeKick:!0}:{}}})}function pt(e,t){e.ball.ownerId=null,e.ball.lastTouchTeam=t.team,e.ball.lastTouchPlayerId=t.id,e.ball.lastKickId=t.id,e.ball.lastKickTime=e.time,e.ball.noControlUntil=e.time+.12,e.ball.looseSince=e.time,t.actionCooldown=e.time+.18,t.controlCooldown=e.time+.38,nt(t,`kick`,.24,e.time)}function mt(e,t,n){if(!t.onPitch)return;dt(e),ft(e),e.pendingShot=null,e.deflectedShot=null;let r=ut(e,t,!!n.fromAir),i=z(n.targetX,-L.halfLength-5,L.halfLength+5),a=z(n.targetY,-L.halfWidth-5,L.halfWidth+5),o=i-r.x,s=a-r.y,c=Math.hypot(o,s)||1e-4,l=o/c,u=s/c,d=[];n.offsideExempt||n.kind!==`ground`&&n.kind!==`lofted`&&n.kind!==`through`&&n.kind!==`cross`&&n.kind!==`header`&&n.kind!==`free_kick`||(d=st(e,t));let f=n.errorSigma??lt(e,t,c,n.kind),p=e.rng.gauss(0,f),m=e.rng.gauss(0,f*.45),h=i+-u*p+l*m,g=a+l*p+u*m,_=n.lofted??(n.kind===`lofted`||n.kind===`cross`||n.kind===`clearance`||n.kind===`goal_kick`||n.kind===`throw`||n.kind===`header`||(n.targetZ??0)>.55),v,y,b,x=0,S=0,C=0;if(_){let t,i;t=n.flightTime===void 0?n.kind===`cross`?z(c/14.5,.95,1.9):n.kind===`throw`?z(c/12.5,.45,1.05):n.kind===`goal_kick`?z(c/17,1.25,2.5):n.kind===`clearance`?z(c/18,1.1,2.4):n.kind===`header`?z(c/13,.35,1):z(c/16,.8,2.2):n.flightTime,i=n.targetZ??(n.kind===`cross`?2.05:n.kind===`throw`?.7:n.kind===`header`?1.25:.45);let a=n.backspin??(n.kind===`cross`?20:n.kind===`throw`?4:n.kind===`header`?0:12),o=n.sideSpin??e.rng.range(-5,5),s=Qe(l,u,a);x=s.sx,S=s.sy,C=o,h=z(h,-L.halfLength-6,L.halfLength+6),g=z(g,-L.halfWidth-6,L.halfWidth+6);let d=Ze(r.x,r.y,r.z,h,g,i,t,x,S,C);v=d.vx,y=d.vy,b=d.vz}else{let e=n.speed??(n.kind===`through`?z(15+c*.2,15,23):n.kind===`header`?z(9+c*.2,9,15):z(13.5+c*.26,14,25.5));v=l*e,y=u*e,b=0,h=r.x+l*Math.max(0,c+m)+-u*p,g=r.y+u*Math.max(0,c+m)+l*p}let w=e.ball;w.x=r.x,w.y=r.y,w.z=r.z,w.vx=v,w.vy=y,w.vz=b,w.spinX=x,w.spinY=S,w.spinZ=C,w.rolling=!_,pt(e,t);let T=n.counted??(n.kind!==`clearance`&&n.kind!==`throw`);if(e.pendingPass={id:++e.passSeq,fromId:t.id,fromTeam:t.team,targetId:n.receiverId??null,targetX:h,targetY:g,kind:n.kind,counted:T,offsideIds:d,checkedIds:[],launchedAt:e.time,completed:!1},T&&W(e,t.team).stats.passes++,n.kind!==`clearance`&&(e.lastPass={fromId:t.id,fromTeam:t.team,toId:n.receiverId??null,time:e.time,kind:n.kind}),n.kind===`cross`&&e.debug.crosses++,n.kind===`through`&&e.debug.throughBalls++,(n.kind===`lofted`||n.kind===`goal_kick`||n.kind===`clearance`)&&e.debug.longBalls++,n.kind===`header`&&e.debug.headers++,n.receiverId){let r=e.byId.get(n.receiverId);r&&r.onPitch&&r.team===t.team&&(r.targetX=h,r.targetY=g,r.intent=3)}}function ht(e,t){for(let n of e.onPitch)if(n.team===t&&n.isGK)return n;return null}function gt(e,t,n,r,i,a,o){let s=W(e,t.team).attackDir,c=null,l=99,u=0,d=i-n,f=a-r,p=d*d+f*f||1;for(let i of e.onPitch){if(i.team===t.team||i.isGK)continue;let e=s*(i.x-n);if(e<1||e>9.5)continue;let a=((i.x-n)*d+(i.y-r)*f)/p;a=z(a,0,1);let o=n+d*a,m=r+f*a,h=Math.hypot(i.x-o,i.y-m);h<1.12+(i.attrs.defending-50)*.004&&h<l&&(c=i,l=h,u=e)}if(!c)return!1;let m=.44+c.attrs.defending*.0032-o*.007+(1.3-l)*.16+(u<4.5?.05:0);if(c.attrs.aggression>70&&(m+=.04),m=z(m,.05,.72),!e.rng.chance(m))return!1;let h=e.ball;e.debug.shotsBlocked++,Ve(e,`shot_blocked`,{team:c.team,playerId:c.id,secondaryPlayerId:t.id});let g=e.pendingShot,_=ye(Math.hypot(Te(s)-n,r),1);e.deflectedShot={shooterId:t.id,team:t.team,time:e.time,kind:`block`},e.pendingShot=null,e.pendingPass=null,g&&(g.resolved=!0),h.x=z(c.x+(n-c.x)*.25,-L.halfLength+.4,L.halfLength-.4),h.y=z(c.y+(r-c.y)*.25,-L.halfWidth+.4,L.halfWidth-.4),h.z=z(h.z,tt,1.6);let v=e.rng.next(),y=h.y>=0?1:-1;return v<.28?(h.vx=s*e.rng.range(6.5,10),h.vy=y*e.rng.range(4.8,7.2),h.vz=e.rng.range(.5,2.2)):v<.58?(h.vx=s*e.rng.range(2.5,8.5),h.vy=e.rng.range(-5,5),h.vz=e.rng.range(.6,3.6)):(h.vx=-s*e.rng.range(1,5.5),h.vy=e.rng.range(-1,1)>0?e.rng.range(2.5,8):-e.rng.range(2.5,8),h.vz=e.rng.range(1.2,5)),h.spinX=0,h.spinY=0,h.spinZ=0,h.rolling=!1,h.ownerId=null,h.lastTouchTeam=c.team,h.lastTouchPlayerId=c.id,h.lastKickId=c.id,h.lastKickTime=e.time,h.noControlUntil=e.time+.08,h.looseSince=e.time,nt(c,`tackle`,.32,e.time),e.debug.lastBlock=_,!0}function _t(e,t,n){if(!t.onPitch)return;let r=e.lastPass,i=e.pendingPass?`pass:${e.pendingPass.kind}`:e.deflectedShot?`rebound`:r&&r.toId===t.id&&e.time-r.time<8?`recv:${r.kind??`pass`}`:e.ball.ownerId===t.id?`dribble`:`loose`;if(e.debug.shotOrigins[i]=(e.debug.shotOrigins[i]??0)+1,e.debug.shotLog.length<90){let a=99;for(let n of e.onPitch){if(n.team===t.team)continue;let e=Math.hypot(n.x-t.x,n.y-t.y);e<a&&(a=e)}let o=Te(W(e,t.team).attackDir);e.debug.shotLog.push(`${e.time.toFixed(0)} ${t.team[0]} ${i} from(${t.x.toFixed(0)},${t.y.toFixed(0)}) d=${Math.hypot(o-t.x,t.y).toFixed(0)} nopp=${a.toFixed(1)} sincePass=${r?(e.time-r.time).toFixed(1):`-`} ${n.header?`HDR`:``}${n.penalty?`PEN`:``}${n.freeKick?`FK`:``}`)}dt(e),ft(e),e.deflectedShot=null,e.pendingPass=null;let a=W(e,t.team),o=a.attackDir,s=Te(o),c=ut(e,t,!!n.fromAir),l=Math.hypot(s-c.x,c.y),u=(()=>{if(n.penalty)return .42;if(n.header)return z(l/20,.3,1.15);let r=n.speed??24+t.attrs.shooting*.03+e.rng.range(0,2.5);return z(l/(r*.88),.22,1.45)})(),d=n.errorY??0,f=n.errorZ??0,p=n.aimY+(n.penalty?0:e.rng.gauss(0,d)),m=n.aimZ+(n.penalty?0:e.rng.gauss(0,f));n.forcedOffTarget&&(p=n.aimY,m=n.aimZ),p=z(p,-5.2,5.2),m=z(m,.16,3.4);let h=s+o*.45,g=p,_=m,v=Qe((h-c.x)/(Math.hypot(h-c.x,g-c.y)||1),(g-c.y)/(Math.hypot(h-c.x,g-c.y)||1),n.header||n.penalty?0:e.rng.range(3,11)),y=v.sx,b=v.sy,x=n.penalty||n.header?0:e.rng.range(-9,9);n.penalty&&n.keeperDiveY!==void 0&&(x=e.rng.range(-6,6));let S=Ze(c.x,c.y,c.z,z(h,-L.halfLength-.8,L.halfLength+.8),g,_,u,y,b,x),C=S.vx,w=S.vy,T=S.vz,E=Math.hypot(C,w,T),D=n.header?12:21,O=33.5;if(E>O){let e=O/E;C*=e,w*=e,T*=e}else if(E<D&&!n.header){let e=Math.min(1.2,D/Math.max(.1,E));C*=e,w*=e}let k=!n.forcedOffTarget&&Math.abs(p)<=L.goalHalf-.12&&m<=L.goalHeight-.12;k&&e.debug.gkOnTarget++;let A=e.ball;A.x=c.x,A.y=c.y,A.z=c.z,A.vx=C,A.vy=w,A.vz=T,A.spinX=y,A.spinY=b,A.spinZ=x,A.rolling=!1,pt(e,t),rt(e,t);let j={shooterId:t.id,team:t.team,xg:n.xg,fromX:c.x,fromY:c.y,header:!!n.header,penalty:!!n.penalty,freeKick:!!n.freeKick,onTarget:k,launchedAt:e.time,keeperId:null,keeperDone:!1,woodwork:!1,resolved:!1,forcedSave:!!n.keeperSaveForced};e.pendingShot=j;let M=ht(e,Ce(t.team));if(M){if(j.keeperId=M.id,n.keeperDiveY!==void 0)M.overrideX=M.x,M.overrideY=z(n.keeperDiveY,-4.4,4.4),M.overrideUntil=e.time+Math.max(.6,u+.35),nt(M,`dive`,.7,e.time);else{let t=C===0?.5:(s-c.x)/C,n=c.y+w*z(t,.05,1.6),r=z(1.05-M.attrs.goalkeeping*.0095,.25,.9);n+=e.rng.gauss(0,r),M.overrideX=M.x+o*.15,M.overrideY=z(n,-4.4,4.4),M.overrideUntil=e.time+Math.max(.65,u+.3),nt(M,`dive`,.65,e.time)}}a.stats.shots++,a.stats.xg+=n.xg;let N={xg:ye(n.xg,2),distance:ye(l,1)};n.header&&(N.header=!0),n.penalty&&(N.penalty=!0),n.freeKick&&(N.freeKick=!0),Ve(e,`shot`,{team:t.team,playerId:t.id,detail:N}),nt(t,`kick`,.28,e.time),t.actionCooldown=e.time+.25,n.penalty||n.noBlock||gt(e,t,c.x,c.y,h,g,E)}function vt(e,t){let n=e.ball;n.ownerId=t.id,n.lastTouchTeam=t.team,n.lastTouchPlayerId=t.id,n.lastKickId=t.id,n.lastKickTime=e.time,n.z=tt,n.vz=0,n.spinX=0,n.spinY=0,n.spinZ=0;let r=.42;n.x=z(t.x+Math.cos(t.facing)*r,-L.halfLength+.5,L.halfLength-.5),n.y=z(t.y+Math.sin(t.facing)*r,-L.halfWidth+.5,L.halfWidth-.5),n.vx=t.vx,n.vy=t.vy,n.noControlUntil=0,n.looseSince=0,n.rolling=!0,t.actionCooldown=Math.max(t.actionCooldown,e.time+se.settleMin),t.controlCooldown=0,t.isGK&&(t.holdUntil=e.time+e.rng.range(se.keeperHoldMin,se.keeperHoldMax))}function yt(e,t){let n=e.ball;if(!n.ownerId)return;let r=e.byId.get(n.ownerId);if(!r||!r.onPitch){n.ownerId=null,n.looseSince=e.time;return}let i=r.isGK?.28:.36+Math.min(.34,r.speed*.05),a=z(r.x+Math.cos(r.facing)*i,-L.halfLength+.35,L.halfLength-.35),o=z(r.y+Math.sin(r.facing)*i,-L.halfWidth+.35,L.halfWidth-.35),s=n.x,c=n.y,l=1-Math.exp(-26*t);n.x+=(a-n.x)*l,n.y+=(o-n.y)*l,n.z=tt,n.vz=0;let u=1/Math.max(t,1e-4);n.vx=z((n.x-s)*u,-12,12),n.vy=z((n.y-c)*u,-12,12),n.spinX=-n.vy/tt,n.spinY=n.vx/tt,n.spinZ=0,n.rolling=!0,n.lastTouchTeam=r.team,n.lastTouchPlayerId=r.id}function bt(e){if(e.mode!==`play`)return null;let t=e.ball;if(!t.ownerId)return null;let n=e.byId.get(t.ownerId);if(!n||!n.onPitch||n.isGK)return null;let r=n.team,i=Ce(r),a=W(e,i),o=a.attackDir;if(e.time<a.tackleLockUntil)return null;let s=null,c=99,l=!1;for(let t of e.onPitch){if(t.team!==i||t.tackleCooldown>0)continue;let e=Math.hypot(t.x-n.x,t.y-n.y),r=!t.isGK&&t.slideCooldown<=0&&n.speed>5;if(e>(t.isGK?1.9:1.12+(t.attrs.defending-50)*.0024+(n.speed>5?.2:0)+(r?.14:0))||t.isGK&&!xt(a,n.x,n.y))continue;let o=e-(r?.12:0);o<c&&(c=o,s=t,l=r)}if(!s)return null;let u=s;e.debug.tackleRolls++,e.debug.tackleLog.length<80&&e.debug.tackleLog.push(`${e.time.toFixed(1)} ${i} spd=${n.speed.toFixed(1)} d=${c.toFixed(2)} role=${u.role} slide=${l} x=${n.x.toFixed(0)} y=${n.y.toFixed(0)} bp=${St(e,n,o).toFixed(2)}`);let d=St(e,n,o)<.34,f=n.speed<3.6?.15:d?.46:.07;if(!e.rng.chance(z(f+(u.attrs.aggression-50)*.0026+(u.attrs.decisions-50)*.0014,.05,.9)))return e.debug.tackleCommitFails++,u.tackleCooldown=e.rng.range(4.5,7.5),a.tackleLockUntil=e.time+e.rng.range(5,8),null;let p=xt(a,n.x,n.y),m=!1;l&&n.speed>4.6&&(!p||e.rng.chance(.05))&&(St(e,n,o)>.52||p)&&e.rng.chance(.45+(u.attrs.aggression-50)*.003)&&(m=!0),u.tackleCooldown=e.rng.range(26,36)+(m?2:0),u.lastTackleTime=e.time,a.tackleLockUntil=e.time+e.rng.range(28,42),e.debug.tackleAttempts++,m?(u.slideCooldown=se.slideCooldown,nt(u,`slide`,.6,e.time)):nt(u,`tackle`,.34,e.time);let h=u.attrs.defending*.56+u.attrs.physical*.26+u.attrs.decisions*.18+(u.isGK?u.attrs.goalkeeping*.2:0),g=n.attrs.dribbling*.58+n.attrs.physical*.18+n.attrs.pace*.14+n.attrs.composure*.1,_=z((n.speed-4.5)*4.5,-6,9),v=(u.stamina-n.stamina)*.06,y=.46+(h-g)*.0075-_*.012+v*.01;m&&(y+=.08),u.isGK&&(y=z(.62+(u.attrs.goalkeeping-65)*.004,.45,.85)),y=z(y,.2,.82);let b=.13+(u.attrs.aggression-50)*.0018+(n.speed>5.2?.025:0)-(u.attrs.defending-50)*.001;m&&(b+=.09),u.isGK&&(b=.04),p&&(b*=.07),b=z(b,.02,.5);let x=e.rng.next();if(x<b){e.debug.tackleFouls++;let t=z(n.x,-L.halfLength+1.5,L.halfLength-1.5),r=z(n.y,-L.halfWidth+1,L.halfWidth-1);return e.ball.ownerId=null,e.ball.x=t,e.ball.y=r,e.ball.z=tt,e.ball.vx=0,e.ball.vy=0,e.ball.vz=0,e.ball.looseSince=e.time,e.ball.lastTouchTeam=u.team,e.ball.lastTouchPlayerId=u.id,e.pendingPass=null,e.lastPass=null,nt(n,`down`,.55,e.time),V(e,n,-.02),{offenderId:u.id,victimId:n.id,x:t,y:r,slide:m}}if(x<b+y*(1-b)){e.debug.tackleSuccess++;let t=St(e,n,o)>.66,i=xt(a,n.x,n.y);a.stats.tackles++,V(e,u,i||t?.14:.07),V(e,n,-.03),e.pendingPass=null,e.lastPass=null,e.deflectedShot=null,vt(e,u),u.actionCooldown=e.time+.16,nt(u,`tackle`,.3,e.time);let s=W(e,r);return s.pressUntil=e.time+2+le[s.tactics.pressing]*.35,a.wonBallAt=e.time,(i||t)&&e.rng.chance(.72)?(Ve(e,`key_tackle`,{team:u.team,playerId:u.id,secondaryPlayerId:n.id,detail:{zone:i?`box`:`final_third`}}),V(e,u,.08)):e.time-a.wonBallAt<.01&&e.rng.chance(.18)&&Ve(e,`key_tackle`,{team:u.team,playerId:u.id,secondaryPlayerId:n.id,detail:{zone:`counter`}}),null}return e.debug.tackleMiss++,null}function xt(e,t,n){let r=(t- -e.attackDir*L.halfLength)*e.attackDir;return r>=0&&r<=L.penaltyDepth&&Math.abs(n)<=L.penaltyHalfWidth}function St(e,t,n){return z(n===1?(t.x+L.halfLength)/(L.halfLength*2):(L.halfLength-t.x)/(L.halfLength*2),0,1)}function Ct(e,t,n,r){if(e.phase===`fulltime`||t!==`home`&&t!==`away`)return!1;let i=W(e,t);if(i.subsUsed>=5||!n||!r||n===r||!i.bench.includes(r))return!1;let a=e.byId.get(n),o=e.byId.get(r);if(!a||!o||!a.onPitch||a.team!==t||a.sentOff||o.onPitch||o.team!==t)return!1;let s=e.onPitch.indexOf(a);return s<0?!1:(o.onPitch=!0,o.subbedIn=!0,o.role=a.role,o.isGK=a.isGK,o.slotId=a.slotId,o.slotX=a.slotX,o.slotY=a.slotY,o.slotLine=a.slotLine,o.x=a.x,o.y=a.y,o.vx=a.vx,o.vy=a.vy,o.facing=a.facing,o.targetX=a.targetX,o.targetY=a.targetY,o.restartX=a.restartX,o.restartY=a.restartY,o.restartIntent=a.restartIntent,o.overrideUntil=0,o.tackleCooldown=.4,o.slideCooldown=0,o.controlCooldown=0,o.actionCooldown=e.time+.3,o.anim=null,o.animUntil=0,o.rating=o.baseRating,o.runTimer=0,a.onPitch=!1,a.secondsPlayed=Math.max(a.secondsPlayed,0),a.vx=0,a.vy=0,e.onPitch.splice(s,1,o),i.bench=i.bench.filter(e=>e!==r),i.subsUsed++,e.ball.ownerId===n&&(e.ball.ownerId=r,e.ball.lastTouchPlayerId=r),Ve(e,`substitution`,{team:t,playerId:r,secondaryPlayerId:n,detail:{inId:r,outId:n}}),!0)}function wt(e,t){let n=W(e,t),r=W(e,Ce(t)),i=n.tactics,a=ce[i.mentality]??0,o=le[i.pressing]??1,s=ue[i.tempo]??0,c=de[i.width]??0,l=fe[i.line]??0,u=pe[i.passing]??0,d=0,f=0,p=e.time/60,m=n.score-r.score;if(p>56){if(m<0){let e=z((p-56)/22,0,1),t=Math.min(2,-m+.35);d+=.05*e*t,a+=.95*e*Math.min(1.6,t),s+=.35*e,o+=.4*e,u+=.45*e,l+=.3*e,f+=.55*e}else if(m>0){let e=z((p-54)/24,0,1);d-=.032*e,a-=.6*e,s-=.32*e,l-=.32*e,u-=.28*e,f+=.12*e}}if(n.wonBallAt>0&&e.time-n.wonBallAt<4.6){let t=1-(e.time-n.wonBallAt)/4.6;s+=.5*t,u+=.42*t,f+=.45*t,d+=.022*t}let h=0;n.ownHalfSince>0&&(h=z((e.time-n.ownHalfSince-7)/9,0,1),f+=.35*h,u+=.3*h,s+=.15*h);let g=e.time<n.pressUntil?Math.max(o,2.15):o,_=e.time<n.pressUntil?z((n.pressUntil-e.time)/2.2,0,1):0;return{mentality:z(a,-2.3,2.3),pressing:z(g,0,3.2),tempo:z(s,-1.25,1.45),width:z(c,-1,1),line:z(l,-1.4,1.4),passing:z(u,-1.2,1.5),push:z(d,-.055,.085),pressUrgency:_,urgency:z(f,0,1.5)}}var Tt={CB:{ST:0,AM:5,W:10,CM:9,FB:13,DM:11},FB:{W:0,FB:2,ST:13,AM:8,CM:8,DM:10},DM:{AM:0,CM:2,ST:7,W:11,FB:11,DM:4},CM:{CM:0,AM:2,DM:2,ST:11,W:8,FB:8},W:{FB:0,W:2,CM:9,AM:9,ST:15,DM:13},AM:{CM:4,AM:4,DM:5,FB:9,W:8,ST:13},ST:{CM:7,FB:13,DM:10,AM:11,W:11,ST:20}};function Et(e,t){if(e.mode===`restart`&&e.restart)return e.restart.team===t;if(e.mode===`goal`&&e.goalFor)return e.goalFor!==t;if(e.mode===`ended`)return!0;let n=e.ball.ownerId;if(n){let r=e.byId.get(n);if(r)return r.team===t}return e.pendingPass?e.pendingPass.fromTeam===t:e.pendingShot?e.pendingShot.team===t:(e.ball.lastTouchTeam??`home`)===t}function Dt(e){let t=e.ball;if(t.ownerId){let n=e.byId.get(t.ownerId);if(n&&n.onPitch)return{x:n.x+n.vx*.1,y:n.y+n.vy*.1,isCarrier:!0}}let n=et(t,.32);return{x:z(n.x,-L.halfLength+.5,L.halfLength-.5),y:z(n.y,-L.halfWidth+.5,L.halfWidth-.5),isCarrier:!1}}function Ot(e,t,n,r){let i=W(e,t).attackDir,a=Dt(e),o={presserIds:[],chaserIds:[],marks:new Map,chaseX:a.x,chaseY:a.y,targetIsCarrier:a.isCarrier},s=[],c=[];for(let n of e.onPitch)n.team===t?n.isGK||s.push(n):n.isGK||c.push(n);if(s.length===0)return o;let l=r?null:e.ball.ownerId,u=e.pendingPass,d=!!e.pendingShot;if(r){if(!e.ball.ownerId&&!u&&!d){s.sort((e,t)=>_e(e.x,e.y,a.x,a.y)-_e(t.x,t.y,a.x,a.y));for(let e=0;e<Math.min(2,s.length);e++)o.chaserIds.push(s[e].id)}return o}if(!d&&(s.sort((e,t)=>_e(e.x,e.y,a.x,a.y)-_e(t.x,t.y,a.x,a.y)),n.pressing>=.45||n.pressUrgency>.15||De(e.ball.x,i)<.6)){o.presserIds.push(s[0].id);let t=De(e.ball.x,i);(n.pressing>=1.5||n.pressUrgency>.2&&n.pressing>=.9||u&&n.pressing>=.9&&t<.56||u&&n.pressUrgency>.1)&&s.length>1&&o.presserIds.push(s[1].id)}let f=new Set(o.presserIds),p=s.filter(e=>!f.has(e.id));if(p.length===0)return o;let m=-i*L.halfLength,h=c.filter(e=>e.id!==l).filter(e=>i*(e.x-m)<58).sort((e,t)=>i*(e.x-m)-i*(t.x-m)),g=new Set,_=new Set,v=De(e.ball.x,i)<.42,y=0;for(let e of h){if(y>=6)break;if(_.has(e.id))continue;let t=null,n=1e9;for(let r of p){if(g.has(r.id))continue;let a=Tt[r.role]?.[e.role]??11;if(r.role!==`ST`&&r.role!==`AM`||v||(a+=6),r.role===`W`&&!v&&e.role!==`FB`&&e.role!==`W`&&(a+=4),e.role===`W`||e.role===`FB`){let t=Math.sign(r.slotY*i)===Math.sign(e.y||1);a+=t?-3:5}a+=_e(r.x,r.y,e.x,e.y)*.17,a<n&&(n=a,t=r)}t&&n<19.5&&(g.add(t.id),_.add(e.id),o.marks.set(t.id,e.id),y++)}return o}function kt(e,t,n,r){let i=W(e,t),a=i.attackDir,o=Et(e,t),s=e.ball,c=s.ownerId?e.byId.get(s.ownerId)??null:null,l=e.pendingPass;return{state:e,team:i,side:t,opp:W(e,Ce(t)),dir:a,poss:o,bp:z(De(s.x,a),0,1),ballX:s.x,ballY:s.y,eff:n,carrier:c,plan:r,passFromUs:!!l&&l.fromTeam===t,passToUs:!!l&&l.fromTeam!==t,shotLive:!!e.pendingShot}}function At(e,t){return{x:z(e,-L.halfLength+1,L.halfLength-1),y:z(t,-L.halfWidth+1.2,L.halfWidth-1.2)}}function jt(e,t,n){let{dir:r,eff:i,poss:a,bp:o,ballX:s,ballY:c,team:l}=n,u=-r*L.halfLength;r*L.halfLength;let d=c>=0?1:-1,f=t.slotY*31*r,p=Math.sign(t.slotY*r)||d,m=p===d,h=1+i.width*.13;a&&(e.ball.ownerId===null||n.passFromUs||De(e.ball.x,r));let g=a&&o<.4,_=o>.68,v=Math.abs(c)>11,y=e=>u+r*z(e,.02,.965)*L.halfLength*2,b=e=>z(e,-L.halfLength+1.5,L.halfLength-1.5),x;x=a?.245+(o-.45)*.42+i.mentality*.034+i.line*.038+i.push*.55:.135+o*.34+i.mentality*.026+i.line*.048+i.push*.55+Math.max(0,i.pressing-1)*.018,x=z(x,.085,.64);let S=0,C=0,w=!1;switch(t.role){case`GK`:return S=u+r*3,C=z(c*.12,-3,3),{x:S,y:C,run:!1};case`CB`:{let e=x+(t.slotX-.19)*.28;C=f*.92+(c-f)*(a?.14:.22),a&&g&&(C=f*1.05+(t.slotY<0?-3.2:3.2),e=x+.015),a&&o>.62&&i.mentality>.5&&(e+=.02),S=y(e);break}case`FB`:{let e=t.slotLine===`MID`,n;if(a){if(o<.42)n=x+.035,C=f*.95*h+(c-f)*.08;else if(o<.68){let e=m;n=x+.1+(e?.075:.01),C=f*.98*h+(c-f)*.09+(e?p*1.5:0)}else m?(n=.88,C=p*(25.5+i.width*1.5)):(n=.78+(e?.04:0),C=.88*h*f),i.mentality<=-1&&(n-=.05),i.mentality>=1.2&&(n+=.02);S=y(n)}else n=x-.005+(t.slotX-.24)*.2+(e?.03:0),S=y(n),C=f*.8+(c-f)*.18;break}case`DM`:{let n;if(a){let a=e.ball.ownerId?e.byId.get(e.ball.ownerId):null;g&&a&&(a.isGK||a.role===`CB`||a.role===`FB`)?(n=x+.07,C=z(c*.25+t.slotY*31*r*.4,-12,12)):_?(n=z(.62+(o-.72)*.3,.6,.72)+i.urgency*.02,C=f*.3+c*.32):(n=z(x+.12+Math.max(0,o-.45)*.24,.3,.68)+i.urgency*.025,C=f*.5+c*.3),S=y(n)}else{let e=z(x+.085+(o-.3)*.05,.12,.48);o<.2&&(e=Math.min(e,.12)),S=y(e),C=z(f*.45+c*.4,-14,14)}break}case`CM`:{let e;if(a){if(_){let t=p!==d;e=t?.82+(o-.72)*.1:.74+(o-.72)*.14,C=t?-d*6.5:d*8.5,w=t}else e=z(o+.02+(o<.4?.09:0),.34,.82)+i.urgency*.03,C=f*.7+c*.28;S=y(e)}else S=y(z(x+.145+Math.max(0,o-.35)*.12,.16,.56)),C=z(f*.58+c*.36,-20,20);break}case`AM`:{let e;a?(_?(e=.84+(o-.72)*.15,C=z(c*.28+t.runSide*4.5,-12,12),w=!0):(e=z(o+.1+(o<.4?.06:0),.42,.82)+i.urgency*.035,C=f*.5+c*.3),S=y(e)):(S=y(z(x+.17+o*.05,.18,.56)),C=z(f*.42+c*.36,-16,16));break}case`W`:{let e;a?(o<.55?(e=z(.48+(o-.3)*.55,.45,.67)+i.urgency*.02,C=f*h+(c-f)*.06,m?C+=p*1.5:C*=.9):o<.72?(e=.72+(o-.55)*.5,C=m?f*1.02*h:f*.82,w=!0):(m?(e=.9+(o-.72)*.12,C=p*(24.5+2*i.width)):(e=.885+(o-.72)*.1,C=-d*6.5+t.runSide*1.4),w=!0),S=y(e)):(S=y(x+.075+(o<.45?.025:.055)),C=z(f*.72*h+c*.14,-28,28));break}default:{let e;a?(o>.68?(e=.885+z((o-.68)*.18,0,.05),C=v?(t.runSide>=0?d:-d)*(t.runSide===0?5:6.5):t.runSide*6.2+c*.18,Math.abs(C)<1.8&&(C=d*2.6),w=!0):o>.55?(e=z(.72+(o-.55)*.72,.7,.83)+i.urgency*.025,C=f*.45+c*.14+t.runSide*2.2,w=!0):(e=z(.58+(o-.3)*.45,.52,.69)+i.urgency*.03,C=f*.4+c*.18+t.runSide*1.2),S=y(e)):(e=z(.43+.2*o+.06+i.push*1.2,.38,.6),S=y(e),C=z(f*.45+c*.2,-12,12));break}}if(!a){let i=n.plan.marks.get(t.id);if(i){let n=e.byId.get(i);if(n&&n.onPitch){let e=De(n.x,r)<.17,i=e?.58:1.02+(t.role===`CB`?.22:t.role===`FB`?.08:.32),a=n.x-r*i;if(a=z(a,-L.halfLength+.9,L.halfLength-.9),e){let e=z(n.y*.97+c*.03,-28,28);S=he(S,a,.96),C=he(C,e,.9);let t=At(b(S),C);return{x:t.x,y:t.y,run:w}}if(t.role===`CB`||t.role===`FB`){let e=y(x+.035);r*(n.x-e)>0&&(a=r===1?Math.min(a,e):Math.max(a,e))}let o=z(n.y*.9+c*.06,-29,29),s=t.role===`CB`||t.role===`FB`?.94:t.role===`DM`?.8:t.role===`W`?.72:.68;S=he(S,a,s),C=he(C,o,s)}}(t.role===`CM`||t.role===`AM`)&&(C=z(C,-24,24))}if(a&&w&&!n.passFromUs&&!n.shotLive){let n=r*S;if(n>.5){let i=at(e,l.side)+t.runSlack;n>i&&(S=r*i)}}let T=At(b(S),C);return{x:T.x,y:T.y,run:w}}function Mt(e,t,n,r,i,a){let o=wt(e,n),s=W(e,n),c=s.attackDir,l={presserIds:[],chaserIds:[],marks:new Map,chaseX:i,chaseY:a,targetIsCarrier:!1},u=jt(e,t,{state:e,team:s,side:n,opp:W(e,Ce(n)),dir:c,poss:r,bp:z(De(i,c),0,1),ballX:i,ballY:a,eff:o,carrier:null,plan:l,passFromUs:!1,passToUs:!1,shotLive:!1});return{x:u.x,y:u.y}}function Nt(e,t,n){let{dir:r,poss:i}=n,a=-r*L.halfLength,o=e.ball,s=Math.abs(o.x-a),c=e.ball;if(c.ownerId===t.id)return{x:a+r*z(2.6+De(c.x,r)*105*.08,2.6,5.8),y:z(o.y*.2,-5,5),intent:1};let l=!!e.pendingPass&&e.pendingPass.fromTeam!==t.team&&(e.pendingPass.kind===`cross`||e.pendingPass.kind===`lofted`)&&Math.abs(e.pendingPass.targetX-a)<7&&Math.abs(e.pendingPass.targetY)<4.6,u=Math.hypot(c.vx,c.vy);if(!c.ownerId&&(s<6&&Math.abs(o.y)<4.6&&u<7||l)){let e=et(c,.36),t=Math.min(a+r*1,a+r*1.9),n=Math.max(a+r*1,a+r*1.9);return{x:z(e.x,t,n),y:z(e.y,-2.6,2.6),intent:3}}let d=z(1.25+(s-9)*.11,1,5.6);return s<12&&(d=z(1+s*.09,1,2.4)),i&&(d=Math.min(d,4)),{x:a+r*d,y:z(o.y*d*1.12/(s+1.5),-3.4,3.4),intent:2}}function Pt(e,t,n){let{plan:r,dir:i,team:a,poss:o,eff:s}=n,c=e.ball;if(e.time,t.isGK){let r=e.pendingPass;if(r&&r.fromTeam===a.side&&r.targetId===t.id){let n=Math.hypot(e.ball.x-t.x,e.ball.y-t.y),r=et(e.ball,z(n/8,.08,.8));return{x:z(r.x,-L.halfLength+1,L.halfLength-1),y:z(r.y,-L.halfWidth+1,L.halfWidth-1),intent:3}}let i=Nt(e,t,n),o=_e(t.x,t.y,i.x,i.y);return{x:i.x,y:i.y,intent:o>7?3:i.intent}}let l=c.ownerId?e.byId.get(c.ownerId):null;if(l&&l.id===t.id)return{x:t.targetX,y:t.targetY,intent:t.intent};let u=e.pendingPass;if(u&&u.fromTeam===a.side&&u.targetId===t.id){let e=Math.hypot(c.x-t.x,c.y-t.y),n=et(c,z(e/9.5,.06,.75)),r=z(n.x,-L.halfLength+1,L.halfLength-1),i=z(n.y,-L.halfWidth+1,L.halfWidth-1);return e<3.2&&(r=z(c.x+c.vx*.12,-L.halfLength+1,L.halfLength-1),i=z(c.y+c.vy*.12,-L.halfWidth+1,L.halfWidth-1)),{x:r,y:i,intent:3}}let d=r.presserIds.indexOf(t.id);if(d>=0||r.chaserIds.includes(t.id)){let n=r.chaseX,o=r.chaseY;if(r.targetIsCarrier&&l&&l.onPitch){let t=-i*L.halfLength-l.x,r=0-l.y,s=Math.hypot(t,r)||1,u=l.speed<3.6,f=De(l.x,i)<.34,p=f?.05:.14,m;if(m=d<=0?u?1.08:f?1.28:2.25:u?1.9:f?1.5:2.9,n=l.x+l.vx*p+t/s*m,o=l.y+l.vy*p+r/s*m,e.pendingPass&&e.pendingPass.fromTeam!==a.side){let e=et(c,.38);n=e.x,o=e.y}}let s=_e(t.x,t.y,n,o)>.6?3:2;return{x:z(n,-L.halfLength+.5,L.halfLength-.5),y:z(o,-L.halfWidth+.5,L.halfWidth-.5),intent:s}}let f=jt(e,t,n),p=2,m=_e(t.x,t.y,f.x,f.y);return p=f.run||m>9.5?3:m>2.8?2:1,{x:f.x,y:f.y,intent:p}}function Ft(e,t,n,r){let i=99,a=0;for(let o of e.onPitch){if(o.team===t.team||o.isGK)continue;let e=B(o.x,o.y,t.x,t.y,n,r),s=Math.sqrt(e.d2);s<i&&(i=s),s<2.3&&a++}return{laneMin:i,laneCount:a}}function It(e,t,n,r,i=`normal`){let{dir:a,eff:o}=n,s=[];a*L.halfLength,-a*L.halfLength;let c=De(t.x,a),l=e.ball.ownerId===t.id?De(t.x,a):c;for(let n of e.onPitch){if(n.id===t.id||n.team!==t.team||n.sentOff||i===`keeper`&&n.role!==`CB`&&n.role!==`FB`&&n.role!==`DM`||n.isGK&&(i!==`normal`||n.team!==t.team||l>.48))continue;let u=_e(t.x,t.y,n.x,n.y);if(u<2.2||u>55)continue;let d=z(u/19,.12,.6),f=n.x+n.vx*d,p=n.y+n.vy*d;n.vx*a>1.5&&(f+=a*.5),f=z(f,-L.halfLength+1.5,L.halfLength-1.5),p=z(p,-L.halfWidth+1.5,L.halfWidth-1.5),L.halfLength-f*a<7&&(f=a*(L.halfLength-7));let m=Math.hypot(f-t.x,p-t.y);if(m<2)continue;let h=Ft(e,t,f,p),g=99;for(let n of e.onPitch){if(n.team===t.team||n.isGK)continue;let e=Math.hypot(n.x-f,n.y-p);e<g&&(g=e)}let _=ot(e,n,t),v=De(f,a),y=v-c,b=.85+o.tempo*.28+o.mentality*.13+o.passing*.18+o.urgency*.35,x=1-o.mentality*.05-o.tempo*.05,S=0;S+=y*1.75*b,m>22&&(S-=(m-22)*.07*(1.4-o.passing*.35)),o.passing<0&&m>20&&(S-=(m-20)*.05),o.passing<.3&&m>34&&(S-=.6),o.passing>0&&m<9&&(S-=.1);let C=z(1-h.laneMin/3.2,0,1);S-=C*1.15*x,S+=z(g/8,0,1)*.5*x,g<2.2&&(S-=.4),y<-.015&&(S+=y*1.5*b,(r>.52||o.mentality<-.6)&&(S+=.38));let w=v>.84&&Math.abs(p)<12,T=z((3-g)/1.8,0,1);v>.76&&Math.abs(p)<14&&(S+=.16-T*.3),v>.86&&Math.abs(p)<10&&(S+=.16-T*.42),w&&T>.3&&(S-=.35),w&&h.laneMin<2.2&&(S-=.3),n.isGK&&(S-=.75),_&&(S-=.72+(t.attrs.decisions-50)*.008),v>c+.12&&g>4.5&&(S+=.18*b),S+=e.rng.range(-.2,.2),i===`through`&&(v<.56||v<c+.04||n.role===`CB`||n.role===`FB`||n.role===`DM`)||s.push({receiver:n,tx:f,ty:p,dist:m,score:S,laneMin:h.laneMin,openness:g,offside:_,progressGain:y,toBox:v>.84&&Math.abs(p)<12})}return s.sort((e,t)=>t.score-e.score),s}function Lt(e,t,n,r,i){let a=ht(e,Ce(t.team)),o=a?a.y:0,s;s=e.rng.chance(.58)?o>=0?-1:1:e.rng.chance(.5)?1:-1;let c;c=e.rng.chance(.2)?e.rng.range(-.9,.9):s*e.rng.range(1.95,2.95);let l=e.rng.next(),u;u=l<.52?e.rng.range(.28,.85):l<.86?e.rng.range(.85,1.55):e.rng.range(1.55,2.15);let d=ct(t.x,t.y,n,!1),f=z(1.62-(t.attrs.shooting*.6+t.attrs.composure*.4)/100*1.02,.42,1.32),p=1+(1-t.stamina/100)*.25,m=(1.78+r*.19+i*1.15)*f*p,h=(.98+r*.1+i*.62)*f*p;return{aimY:c,aimZ:u,errY:m,errZ:h,xg:d}}function Rt(e,t,n,r,i){let a=Lt(e,t,n,r,i);e.pendingShot=null,_t(e,t,{aimY:a.aimY,aimZ:a.aimZ,xg:a.xg,errorY:a.errY,errorZ:a.errZ,speed:23+t.attrs.shooting*.035+e.rng.range(0,2.5)})}function zt(e,t,n,r){let i=n*L.halfLength,a=e.rng.next(),o,s;a<.34?(o=i-n*e.rng.range(8.4,9.8),s=r*e.rng.range(4,6.6)):a<.68?(o=i-n*e.rng.range(9.8,11.8),s=-r*e.rng.range(4.8,8.2)):a<.88?(o=i-n*e.rng.range(11.2,13.2),s=e.rng.range(-3.2,3.2)):(o=i-n*e.rng.range(14.2,17),s=e.rng.range(-5,5));let c=null,l=99;for(let n of e.onPitch){if(n.team!==t.team||n.id===t.id||n.isGK)continue;let e=Math.hypot(n.x-o,n.y-s);e<l&&(l=e,c=n)}return{x:o,y:s,receiverId:c?c.id:null}}function Bt(e,t,n,r){let i=zt(e,t,n.dir,e.ball.y>=0?1:-1),a=Math.hypot(i.x-t.x,i.y-t.y),o=lt(e,t,a,`cross`)*1.38;mt(e,t,{kind:`cross`,targetX:i.x,targetY:i.y,targetZ:e.rng.range(1.9,2.5),lofted:!0,flightTime:z(a/14.5,.9,1.75),receiverId:i.receiverId,counted:!0,errorSigma:o,backspin:20,sideSpin:e.rng.range(-8,8)})}function Vt(e,t,n,r,i){let a=n.dir,o=r.receiver,s=a*L.halfLength,c=e.rng.chance(.24),l=o.x+a*e.rng.range(2.2,4.8),u=o.y+e.rng.range(-2,2)+(o.role===`W`?o.y>=0?-2:2:0);l=Math.min(a===1?l:-l,L.halfLength-4)*a,l=a===1?Math.min(l,s-4):Math.max(l,s+4),l=z(l,-L.halfLength+5,L.halfLength-5),u=z(u,-20,20);let d=Math.hypot(l-t.x,u-t.y),f=lt(e,t,d,`through`)*(c?1.05:1);mt(e,t,{kind:`through`,targetX:l,targetY:u,receiverId:o.id,counted:!0,lofted:c,targetZ:c?.45:void 0,flightTime:c?z(d/15.5,.8,1.7):void 0,errorSigma:f,backspin:c?8:0,sideSpin:e.rng.range(-4,4)})}function Ht(e,t,n){let r=n.dir,i=r*L.halfLength,a=e.rng.chance(.5)?1:-1,o=z(i-r*e.rng.range(22,34),-L.halfLength+8,L.halfLength-8),s=a*e.rng.range(10,24),c=Math.hypot(o-t.x,s-t.y),l=null,u=99;for(let n of e.onPitch){if(n.team!==t.team||n.id===t.id||n.isGK||n.role!==`ST`&&n.role!==`W`&&n.role!==`AM`)continue;let e=Math.hypot(n.x-o,n.y-s)+Math.abs(n.x-(t.x+r*25))*.3;e<u&&(u=e,l=n)}e.debug.clearances++,mt(e,t,{kind:`clearance`,targetX:o,targetY:s,targetZ:e.rng.range(.5,1.2),lofted:!0,flightTime:z(c/18,1.1,2.3),receiverId:l?l.id:null,counted:!1,offsideExempt:!0,errorSigma:e.rng.range(2.2,4),backspin:8,sideSpin:e.rng.range(-10,10)})}function Ut(e,t,n){if(e.time<t.holdUntil)return;let r=it(e,t),i=It(e,t,n,r,`keeper`),a=i.length?i[0]:null;if(!(r>.62||n.eff.passing>.45||n.eff.urgency>.75||!a||a.laneMin<1.8||a.openness<1.8||n.eff.tempo>.85||e.rng.chance(.08))&&a){mt(e,t,{kind:`ground`,targetX:a.tx,targetY:a.ty,receiverId:a.receiver.id,counted:!0,errorSigma:lt(e,t,a.dist,`ground`)*.9});return}let o=n.dir,s=o*L.halfLength-o*e.rng.range(42,56),c=e.rng.range(-17,17),l=null,u=99;for(let n of e.onPitch){if(n.team!==t.team||n.id===t.id||n.isGK||n.role!==`ST`&&n.role!==`CM`&&n.role!==`AM`&&n.role!==`W`)continue;let e=Math.hypot(n.x-s,n.y-c);e<u&&(u=e,l=n)}l&&(s=z(l.x+o*e.rng.range(2,7),-L.halfLength+12,L.halfLength-9),c=z(l.y+e.rng.range(-4,4),-22,22));let d=Math.hypot(s-t.x,c-t.y);mt(e,t,{kind:`lofted`,targetX:s,targetY:c,targetZ:e.rng.range(.4,.9),lofted:!0,flightTime:z(d/17,1.2,2.4),receiverId:l?l.id:null,counted:!0,backspin:11,errorSigma:lt(e,t,d,`lofted`)*.85})}function Wt(e,t,n,r){let{dir:i,eff:a}=n,o=i*L.halfLength;-i*L.halfLength;let s=z(De(t.x,i),0,1),c=null,l=99;for(let n of e.onPitch){if(n.team===t.team)continue;let e=Math.hypot(n.x-t.x,n.y-t.y);e<l&&(l=e,c=n)}let u=o-t.x,d=(0-t.y)*.55,f=Math.hypot(u,d)||1;if(u/=f,d/=f,c&&l<5){let e=(5-l)/5,n=t.x-c.x,r=t.y-c.y,i=Math.hypot(n,r)||1;n/=i,r/=i;let a=n*u+r*d,o=n-a*u,s=r-a*d,p=Math.hypot(o,s);p<.25?(o=-d,s=u,n*o+r*s<0&&(o=-o,s=-s),p=1):(o/=p,s/=p),u+=o*1.45*e,d+=s*1.45*e,l<1.6&&(u+=n*.8,d+=r*.8),f=Math.hypot(u,d)||1,u/=f,d/=f}if(s>.7&&Math.abs(t.y)>17){let e=Math.sign(t.y)||1;u=i*.55,d=e*.55+(c&&l<4?-Math.sign(c.y-t.y)*.25:0),f=Math.hypot(u,d)||1,u/=f,d/=f}let p=7.5,m=t.x+u*p,h=t.y+d*p;m=z(m,-L.halfLength+3,L.halfLength-2.5),h=z(h,-L.halfWidth+1.8,L.halfWidth-1.8),s>.86&&Math.abs(t.y)>20&&(m=z(t.x+i*1.2,-L.halfLength+3,L.halfLength-2),h=t.y);let g=Math.hypot(m-t.x,h-t.y),_=3;return(r>.65||g<1.5)&&(_=2),a.tempo<-.5&&r<.3&&(_=2),{x:m,y:h,intent:_}}function Gt(e,t,n){let{dir:r,eff:i,team:a}=n,o=r*L.halfLength;-r*L.halfLength;let s=Math.hypot(o-t.x,t.y),c=z(De(t.x,r),0,1),l=it(e,t),u=(()=>{let n=99;for(let r of e.onPitch){if(r.team===t.team)continue;let e=Math.hypot(r.x-t.x,r.y-t.y);e<n&&(n=e)}return n})();if(t.isGK){Ut(e,t,n);return}let d=It(e,t,n,l),f=d.length?d[0]:null,p=z(1-(e.time-e.lastKickoffAt)/18,0,1),m=Math.abs(t.y)>9||Math.abs(t.y)>7&&s<12,h=m?18:25,g=Math.abs(t.y)>5.2+Math.max(0,s-6)*.55;if(s<h&&s>2.5&&!g){let n,a=s;n=a<8?.36:a<11?.27:a<14?.19:a<17?.13:a<20?.08:a<23?.045:a<26?.025:.012,n*=.72+t.attrs.shooting/100*.68,n*=.78+t.attrs.composure/100*.42,n*=1-l*.62,u<1.4?n*=.12:u<2.3?n*=.28:u<3.2&&(n*=.55),m&&(n*=Math.abs(t.y)>22?.22:.42),u>4&&t.attrs.shooting>70&&a>21&&(n+=.035),n*=1-.7*p,i.mentality>1?n*=1.22:i.mentality<-1?n*=.72:i.mentality>.5&&(n*=1.1),i.tempo>.5&&(n*=1.08),i.tempo<-.5&&(n*=.92);let o=ct(t.x,t.y,r,!1),c=0;if(f&&(c=f.toBox?.42:f.progressGain>.08&&f.openness>4?.18:.07+Math.max(0,f.score)*.05),c>o*1.4+.04&&(n*=.36),n=z(n+Math.max(0,a<10?.05:0),0,.92),e.rng.chance(n)){Rt(e,t,r,s,l);return}}if(Math.abs(t.y)>21&&c>.74&&s<29){let r=.028+(c>.9?.045:0)+l*.035+(t.attrs.passing-60)*.002;if(i.passing>.4&&(r+=.06),i.mentality<-.5&&(r-=.08),f&&f.toBox===!1&&f.progressGain>.08&&c<.78&&(r-=.12),r*=1-.7*p,e.rng.chance(z(r,.05,.6))){Bt(e,t,n,l);return}}if(c>.3&&s>9){let r=.028+(t.attrs.passing-55)*.0012+(t.attrs.vision-55)*.0012+i.tempo*.035+i.passing*.05+i.urgency*.06;e.time-a.wonBallAt<4.5&&(r+=.12),l>.5&&(r+=.04),c>.74&&(r*=.4),r*=1-.85*p;let o=It(e,t,n,l,`through`).filter(e=>!e.offside&&e.openness>3&&e.laneMin>1.7&&e.progressGain>.08);if(o.length>0){let i=o[0];if(e.rng.chance(z(r,.02,.42))){Vt(e,t,n,i,l);return}}}let _=!1;if(f){let n=f.score>.04,r=l>.55,a=i.urgency>.6&&c<.55;if(n||r||a){let n=.26+(t.attrs.dribbling-60)*.005-l*.35+(f.score<.3?.1:0),r=.15+f.score*.32+l*.72+(f.toBox?.22:0)-n*.46+(c>.72?.06:0);i.tempo>.4&&(r+=.08),i.tempo<-.4&&(r-=.07),f.openness<2.4&&(r-=.12),r=z(r,.05,.93),_=e.rng.chance(r)||l>.72||f.toBox&&f.openness>3&&e.rng.chance(.55)||a&&e.rng.chance(.5)}}if(f&&_){let n=f.dist,r=f.laneMin<1.4&&f.openness>5,a=!1;n>36&&(i.passing>.35||r||e.rng.chance(.12))||r&&n>18&&e.rng.chance(.25)?a=!0:f.receiver.isGK&&(a=!1),a?mt(e,t,{kind:`lofted`,targetX:f.tx,targetY:f.ty,targetZ:f.toBox?1.6:.55,lofted:!0,flightTime:z(n/16,.9,2.3),receiverId:f.receiver.id,counted:!0,errorSigma:lt(e,t,n,`lofted`)*.95,backspin:f.toBox?14:10,sideSpin:e.rng.range(-5,5)}):mt(e,t,{kind:`ground`,targetX:f.tx,targetY:f.ty,receiverId:f.receiver.id,counted:!0,errorSigma:lt(e,t,n,`ground`)})}else c<.24&&l>.6&&(!f||f.score<.08||u<1.9)&&(e.rng.chance(.4)||c<.14)?Ht(e,t,n):t.actionCooldown=Math.max(t.actionCooldown,e.time+e.rng.range(.85,1.6))}function Kt(e){if(e.mode!==`play`)return;let t=e.ball,n=t.ownerId?e.byId.get(t.ownerId):null;if(n&&n.onPitch){let r=n.team,i=kt(e,r,wt(e,r),{presserIds:[],chaserIds:[],marks:new Map,chaseX:t.x,chaseY:t.y,targetIsCarrier:!0}),a=qt(e,n,i);n.targetX=a.x,n.targetY=a.y,n.intent=a.intent,e.time>=n.actionCooldown&&Gt(e,n,i)}let r=wt(e,`home`),i=wt(e,`away`),a=Et(e,`home`),o=Et(e,`away`),s=Ot(e,`home`,r,a),c=Ot(e,`away`,i,o),l=kt(e,`home`,r,s),u=kt(e,`away`,i,c),d=e.ball.ownerId?e.byId.get(e.ball.ownerId):null;for(let t of e.onPitch)if(!t.isGK&&!(e.time<t.runTimer)&&(t.role===`ST`||t.role===`W`||t.role===`AM`||t.role===`CM`)){t.runTimer=e.time+e.rng.range(.9,2.5),t.runSlack=e.rng.next()<.34?e.rng.range(.5,1.8):e.rng.range(-1.9,.12);let n=e.rng.next();t.runSide=n<.36?-1:+(n<.72)}for(let t of e.onPitch){if(e.time<t.overrideUntil)continue;if(d&&d.id===t.id){let n=qt(e,t,t.team===`home`?l:u);t.targetX=n.x,t.targetY=n.y,t.intent=n.intent;continue}let n=Pt(e,t,t.team===`home`?l:u);t.targetX=n.x,t.targetY=n.y,t.intent=n.intent}e.aiDirty=!1}function qt(e,t,n){if(t.isGK){let r=Nt(e,t,n);return{x:r.x,y:r.y,intent:r.intent}}return Wt(e,t,n,it(e,t))}var Jt={GK:`GK`,CB:`DEF`,FB:`DEF`,DM:`MID`,CM:`MID`,AM:`MID`,W:`FWD`,ST:`FWD`};function Yt(e){if(e.phase===`first_half`||e.phase===`second_half`)for(let t of[`home`,`away`]){if(t===e.userSide)continue;let n=W(e,t);if(n.subPlan.length)for(let r of n.subPlan){if(r.done||e.time<r.at||(r.done=!0,n.subsUsed>=5||n.bench.length===0))continue;let i=null,a=-1e9;for(let n of e.onPitch){if(n.team!==t||n.isGK||n.subbedIn||n.sentOff)continue;let e=100-n.stamina+Math.max(0,6.6-n.rating)*9+(n.role===`ST`||n.role===`W`?2:0);e>a&&(a=e,i=n)}if(!i||a<18&&e.time<4200)continue;let o=Jt[i.role],s=null,c=-1e9;for(let t of n.bench){let n=e.byId.get(t);if(!n||n.onPitch||n.isGK)continue;let r=Jt[n.role],a=n.attrs?(n.attrs.pace+n.attrs.passing+n.attrs.defending+n.attrs.shooting)*.01:0;a+=2.2-Math.abs((n.position===`ST`?3:n.position===`LW`||n.position===`RW`||n.position===`AM`?2:n.position===`CM`?1:+(n.position===`DM`))-(i.role===`ST`?3:i.role===`W`||i.role===`AM`?2:i.role===`CM`?1:+(i.role===`DM`)))*.4,r===o&&(a+=2.4),a+=n.stamina/100*.8,a>c&&(c=a,s=n)}s&&Ct(e,t,i.id,s.id)}}}var Xt=I.radius;function Zt(e,t,n,r=2){e.restartX=z(t,-L.halfLength+1,L.halfLength-1),e.restartY=z(n,-L.halfWidth+1,L.halfWidth-1),e.restartIntent=r}function Qt(e,t){return t*e.attackDir<0?`left`:`right`}function $t(e,t,n){let r=e.ball;r.ownerId=null,r.x=z(t,-L.halfLength+.4,L.halfLength-.4),r.y=z(n,-L.halfWidth+.4,L.halfWidth-.4),r.z=Xt,r.vx=0,r.vy=0,r.vz=0,r.spinX=0,r.spinY=0,r.spinZ=0,r.rolling=!0,r.noControlUntil=0,r.looseSince=0,r.lastKickId=null,r.lastKickTime=-10}function en(e,t,n,r,i,a,o,s={}){let c={type:t,team:n,timer:o,total:o,x:z(r,-L.halfLength+.3,L.halfLength-.3),y:z(i,-L.halfWidth+.3,L.halfWidth-.3),takerId:a.id,direct:!1,spotSide:i>=0?1:-1,penaltyTakerId:null,penaltyKeeperId:null,allowEnd:!1,setup:!0,penaltyPlan:null,penaltyAimY:0,penaltyAimZ:0,penaltyKeeperDiveY:0,penaltyKeeperDiveAt:0,executeAt:0,...s};e.restart=c,e.mode=`restart`,e.pendingPass=null,e.pendingShot=null,e.deflectedShot=null,e.woodworkShot=null,e.lastPass=null,e.goalFor=null,e.goalCelebrantId=null,e.goalTimer=0,e.endAfterPenalty=!1,e.possessionTeam=n,$t(e,c.x,c.y);for(let t of e.onPitch)t.targetX=t.x,t.targetY=t.y,t.overrideUntil=0,t.anim=null,t.animUntil=0;return c}function tn(e,t,n,r,i={}){let a=null,o=1e9;for(let s of e.onPitch){if(s.team!==t||s.sentOff||s.id===i.excludeId||s.isGK&&!i.allowGK)continue;let e=ve(s.x,s.y,n,r);e<o&&(o=e,a=s)}if(!a){for(let n of e.onPitch)if(n.team===t&&n.id!==i.excludeId)return n;a=e.onPitch[0]}return a}function nn(e,t){return ht(e,t)}function rn(e,t){for(let n of e.onPitch){let r=n.team===t.team,i=Mt(e,n,n.team,r,t.x,t.y),a=ve(n.x,n.y,i.x,i.y);Zt(n,i.x,i.y,a>9?3:2)}}var an={ST:0,W:1,AM:2,CB:3,CM:4,FB:5,DM:6,GK:9};function on(e,t,n,r,i,a){let o=0;for(let t of n){if(!t)continue;let n=e.byId.get(t);if(!n||!n.onPitch)continue;let r=Math.hypot(n.x-n.restartX,n.y-n.restartY);r>o&&(o=r)}let s=z(Math.max(r,.32+o/7.2),i,a);t.timer=s,t.total=s}function sn(e,t){let n=W(e,t).attackDir,r=null,i=-1e9;for(let n of e.onPitch){if(n.team!==t||n.isGK)continue;let e=-ve(n.x,n.y,0,0)*.08;n.role===`ST`?e+=3:(n.role===`AM`||n.role===`CM`)&&(e+=2),e>i&&(i=e,r=n)}r||=tn(e,t,0,0,{allowGK:!0});let a=null,o=1e9;for(let n of e.onPitch){if(n.team!==t||n.id===r.id||n.isGK)continue;let e=ve(n.x,n.y,0,0)+(n.role===`ST`||n.role===`AM`||n.role===`CM`?-3:0);e<o&&(o=e,a=n)}for(let i of e.onPitch)if(i.id===r.id)Zt(i,-n*.9,0,3);else if(a&&i.id===a.id)Zt(i,-n*2.4,1.6,3);else{let n=W(e,i.team).attackDir,r=-n,a=Ee(n)+n*(i.slotX*.44*105+1.5),o=i.slotY*31*n*.92;if(i.team!==t){let e=Math.sqrt(Math.max(0,9.7*9.7-o*o));a=r*Math.max(Math.abs(a),e)}else a=r*Math.abs(a);Zt(i,a,o,2)}return{taker:r,second:a}}function cn(e,t,n){let{taker:r,second:i}=sn(e,t);e.lastKickoffAt=e.time;for(let t of e.onPitch)t.x=z(t.restartX,-L.halfLength+.5,L.halfLength-.5),t.y=z(t.restartY,-L.halfWidth+.5,L.halfWidth-.5),t.vx=0,t.vy=0,t.speed=0,t.targetX=t.x,t.targetY=t.y,t.intent=t.restartIntent,t.tackleCooldown=0,t.slideCooldown=0,t.controlCooldown=0,t.overrideUntil=0,t.actionCooldown=e.time+.4,t.runTimer=0,t.runSlack=0,t.runSide=0;for(let t of[`home`,`away`]){let n=W(e,t);n.tackleLockUntil=-10,n.pressUntil=0,n.ownHalfSince=0}let a=en(e,`kickoff`,t,0,0,r,1.35);a.spotSide=1,on(e,a,[r.id,i?i.id:null],1.1,1.1,1.9),n&&Ve(e,`kickoff`,{team:t,playerId:r.id,detail:{half:e.half}})}function ln(e,t){let n=W(e,t.team).attackDir,r=e.byId.get(t.takerId??``);if(!r||!r.onPitch)return;r.x=-n*.75,r.y=0,r.vx=0,r.vy=0;let i=null,a=-1e9;for(let o of e.onPitch){if(o.team!==t.team||o.id===r.id||o.isGK)continue;let e=ve(r.x,r.y,o.x,o.y);if(e>20)continue;let s=-e*.1;De(o.x,n)<.5&&(s+=.6),(o.role===`CM`||o.role===`DM`||o.role===`AM`)&&(s+=.5),s>a&&(a=s,i=o)}i&&mt(e,r,{kind:`ground`,targetX:z(i.x+i.vx*.2,-L.halfLength+2,L.halfLength-2),targetY:z(i.y+i.vy*.2,-L.halfWidth+2,L.halfWidth-2),receiverId:i.id,counted:!0,speed:13.5,errorSigma:.35})}function un(e,t,n,r){let i=W(e,t),a=i.attackDir,o=z(n,-L.halfLength+1.2,L.halfLength-1.2),s=Math.sign(r||1)*(L.halfWidth-.25),c=tn(e,t,o,s,{}),l=en(e,`throw_in`,t,o,s,c,1);l.spotSide=Math.sign(s)||1,rn(e,l),Zt(c,o,s-Math.sign(s)*.85,3);let u=e.onPitch.filter(e=>e.team===t&&e.id!==c.id&&!e.isGK).sort((e,t)=>ve(e.x,e.y,o,s)-ve(t.x,t.y,o,s)),d=-Math.sign(s);u[0]&&Zt(u[0],o+a*4.2,z(s+d*6,-L.halfWidth+2,L.halfWidth-2),3),u[1]&&Zt(u[1],o-a*2.2,z(s+d*9.5,-L.halfWidth+2,L.halfWidth-2),3),on(e,l,[c.id,u[0]?.id,u[1]?.id],.85,.95,2.6),Ve(e,`throw_in`,{team:t,playerId:c.id,detail:{side:Qt(i,s)}})}function dn(e,t){let n=W(e,t.team).attackDir,r=e.byId.get(t.takerId??``);if(!r||!r.onPitch)return;-Math.sign(t.y),r.x=z(t.x,-L.halfLength+1,L.halfLength-1),r.y=t.y-Math.sign(t.y)*.7,r.vx=0,r.vy=0,nt(r,`throw`,.4,e.time);let i=null,a=-1e9;for(let o of e.onPitch){if(o.team!==t.team||o.id===r.id||o.isGK)continue;let s=Math.hypot(o.x-t.x,o.y-t.y);if(s<3.5||s>24)continue;let c=99,l=99;for(let n of e.onPitch){if(n.team===t.team)continue;let e=Math.hypot(n.x-o.x,n.y-o.y);e<c&&(c=e);let r=o.x-t.x,i=o.y-t.y,a=r*r+i*i||1,s=((n.x-t.x)*r+(n.y-t.y)*i)/a;s=z(s,0,1);let u=Math.hypot(n.x-(t.x+r*s),n.y-(t.y+i*s));u<l&&(l=u)}let u=(De(o.x,n)-De(t.x,n))*1.5+Math.min(c,7)*.18-s*.035;l<1.8&&(u-=.8),u>a&&(a=u,i=o)}i||=tn(e,t.team,t.x,t.y,{excludeId:r.id});let o=z(i.x+i.vx*.25,-L.halfLength+1,L.halfLength-1),s=z(i.y+i.vy*.25,-L.halfWidth+1.2,L.halfWidth-1.2),c=Math.hypot(o-t.x,s-t.y);mt(e,r,{kind:`throw`,targetX:o,targetY:s,targetZ:.72,lofted:!0,flightTime:z(c/12.5,.45,1.05),receiverId:i.id,counted:!1,offsideExempt:!0,errorSigma:z(.45+c*.028,.5,1.25),backspin:4})}function fn(e,t,n,r){let i=Te(n);return{points:[{x:i-n*5,y:r*4.8},{x:i-n*7.7,y:-r*6.2},{x:i-n*9.8,y:r*1.8},{x:i-n*8.8,y:-r*7.6},{x:i-n*6.4,y:r*2.6},{x:i-n*12.8,y:-r*3.4}]}}function pn(e,t,n,r,i){let a=W(e,t.team),o=W(e,Ce(t.team)),s=a.attackDir,c=Te(s),l=t.spotSide||1,u=fn(e,t,s,l),d=e.byId.get(t.takerId??``),f=e.onPitch.filter(e=>e.team===t.team&&!e.isGK&&e.id!==t.takerId).sort((e,t)=>an[e.role]-an[t.role]),p=e.onPitch.filter(e=>e.team===o.side&&!e.isGK),m=nn(e,o.side);for(let e=0;e<f.length;e++){let t=f[e];e<u.points.length&&e<5?Zt(t,u.points[e].x+(e===0?-s*0:0),u.points[e].y,3):e===5?Zt(t,c-s*16.8,-l*7.5,2):e===6?Zt(t,c-s*34,-l*6,2):e===7?Zt(t,c-s*29,l*5,2):Zt(t,c-s*24,0,2)}let h=new Set;if(n>0){let e=p.slice().sort((e,n)=>ve(e.x,e.y,t.x,t.y)-ve(n.x,n.y,t.x,t.y)).slice(0,n),r=c-t.x,i=-t.y,a=Math.hypot(r,i)||1,o=r/a,s=i/a,l=t.x+o*9.15,u=t.y+s*9.15;for(let t=0;t<e.length;t++){let n=(t-(e.length-1)/2)*.95,r=l+-s*n,i=u+o*n;Zt(e[t],r,i,3),h.add(e[t].id)}}let g=p.filter(e=>!h.has(e.id)).sort((e,t)=>an[e.role]-an[t.role]);for(let e=0;e<g.length;e++){let t=g[e];if(e<5){let n=u.points[e];Zt(t,n.x+s*1.35,n.y*.9+l*.25,3)}else e===5?Zt(t,c-s*1.1,l*2.6,3):e===6?Zt(t,c-s*15.2,0,2):e===7?Zt(t,c-s*33,-l*5,2):Zt(t,c-s*28,l*4,2)}m&&Zt(m,c-s*.7,l*.8,3);let _=d&&d.onPitch?d:null;_&&Zt(_,r,i,3)}function mn(e,t,n,r){let i=W(e,t),a=i.attackDir,o=Te(a),s=r>=0?1:-1,c=o-a*.25,l=s*(L.halfWidth-.25),u=null,d=-1e9;for(let n of e.onPitch){if(n.team!==t||n.isGK)continue;let e=ve(n.x,n.y,c,l),r=(n.attrs.passing*.6+n.attrs.vision*.4)*.035-e*.06;r>d&&(d=r,u=n)}u||=tn(e,t,c,l,{});let f=en(e,`corner`,t,c,l,u,1.8);f.spotSide=s,pn(e,f,0,o-+a,l-s*.85);let p=[u.id];for(let n of e.onPitch)n.team===t&&!n.isGK&&n.id!==u.id&&p.length<6&&p.push(n.id);on(e,f,p,1.35,1.8,3.3),i.stats.corners++,e.debug.cornersTaken++,Ve(e,`corner`,{team:t,playerId:u.id,detail:{side:Qt(i,l)}})}function hn(e,t){let n=W(e,t.team).attackDir,r=Te(n),i=t.spotSide||1,a=e.byId.get(t.takerId??``);if(!a||!a.onPitch)return;a.x=r-n*.9,a.y=i*(L.halfWidth-.8),a.vx=0,a.vy=0;let o=e.rng.next(),s,c;if(o<.3)s=r-n*7,c=i*4.8;else if(o<.62)s=r-n*9.2,c=-i*6.4;else if(o<.82)s=r-n*11,c=i*1.6;else if(o<.92)s=r-n*9.6,c=-i*7.6;else{let o=null,l=99;for(let r of e.onPitch){if(r.team!==t.team||r.id===a.id||r.isGK||Math.hypot(r.x-t.x,r.y-t.y)>14||De(r.x,n)>.9)continue;let e=Math.hypot(r.x-t.x,r.y-t.y);e<l&&(l=e,o=r)}if(o){Math.hypot(o.x-t.x,o.y-t.y),mt(e,a,{kind:`ground`,targetX:o.x+o.vx*.2,targetY:o.y+o.vy*.2,receiverId:o.id,counted:!1,offsideExempt:!0,speed:14,errorSigma:.4});return}s=r-n*8,c=-i*6.3}let l=null,u=99;for(let n of e.onPitch){if(n.team!==t.team||n.id===a.id||n.isGK)continue;let e=Math.hypot(n.x-s,n.y-c);e<u&&(u=e,l=n)}let d=Math.hypot(s-a.x,c-a.y);mt(e,a,{kind:`cross`,targetX:s,targetY:c,targetZ:e.rng.range(1.85,2.4),lofted:!0,flightTime:z(d/14.5,.85,1.6),receiverId:l?l.id:null,counted:!1,offsideExempt:!0,errorSigma:lt(e,a,d,`cross`)*1.28,backspin:20,sideSpin:e.rng.range(-8,8)})}function gn(e,t,n,r){let i=W(e,t).attackDir,a=Te(i),o=a-i*5.2,s=z(r*.25,-4.5,4.5),c=nn(e,t);c||=tn(e,t,o,s,{});let l=en(e,`goal_kick`,t,o,s,c,1.4);l.spotSide=s>=0?1:-1;let u=-i*L.halfLength,d=e.onPitch.filter(e=>e.team===t&&!e.isGK);for(let e of d){let t,n;switch(e.role){case`CB`:t=u+i*(13.5+(e.slotX<.18?1.5:0)),n=(e.slotY<0?-1:1)*10.5;break;case`FB`:t=u+i*19.5,n=(e.slotY<0?-1:1)*(21+2.5*(e.slotX*10%1));break;case`DM`:t=u+i*21,n=z(e.slotY*18,-8,8);break;case`CM`:t=u+i*29,n=e.slotY*24;break;case`AM`:t=u+i*35,n=e.slotY*20;break;case`W`:t=u+i*41,n=(e.slotY<0?-1:1)*22;break;default:t=u+i*43,n=e.slotY*14}Zt(e,t+i*.4,n,2)}c&&Zt(c,o-i*.6,s,3);let f=W(e,Ce(t)),p=wt(e,f.side);for(let t of e.onPitch){if(t.team!==f.side)continue;if(t.isGK){Zt(t,a+i*4.5,0,2);continue}let n=Mt(e,t,f.side,!1,o,s),r=n.x,c=n.y;p.pressing>=1.5&&(t.role===`ST`||t.role===`W`||t.role===`AM`?(r=u+i*(30+(t.role===`ST`?6:0)),c=t.slotY*20+(t.role,0)):t.role===`CM`&&p.pressing>=2.2&&(r=u+i*27)),Zt(t,r,c,2)}on(e,l,[c.id],1.25,1.35,2.4),Ve(e,`goal_kick`,{team:t,playerId:c.id})}function _n(e,t){let n=W(e,t.team).attackDir,r=e.byId.get(t.takerId??``);if(!r||!r.onPitch)return;r.x=t.x-n*.6,r.y=t.y,r.vx=0,r.vy=0;let i=wt(e,t.team),a=it(e,r),o=null,s=-1e9,c=99;for(let n of e.onPitch){if(n.team!==t.team||n.id===r.id||n.isGK||n.role!==`CB`&&n.role!==`FB`&&n.role!==`DM`)continue;let i=Math.hypot(n.x-t.x,n.y-t.y);if(i>36)continue;let a=99,l=99;for(let r of e.onPitch){if(r.team===t.team)continue;let e=Math.hypot(r.x-n.x,r.y-n.y);e<a&&(a=e);let i=n.x-t.x,o=n.y-t.y,s=i*i+o*o||1,c=((r.x-t.x)*i+(r.y-t.y)*o)/s;c=z(c,0,1);let u=Math.hypot(r.x-(t.x+i*c),r.y-(t.y+o*c));u<l&&(l=u)}let u=Math.min(a,8)*.16-i*.03+(l>2.6?.5:-.9)+(n.role===`CB`?.25:0);u>s&&(s=u,o=n,c=l)}if(o&&s>.2&&c>2.4&&a<.4&&i.passing<.5&&(i.passing<-.3||e.rng.chance(.55))&&o){let n=z(o.x+o.vx*.25,-L.halfLength+2,L.halfLength-2),i=z(o.y+o.vy*.25,-L.halfWidth+2,L.halfWidth-2),a=Math.hypot(n-t.x,i-t.y);mt(e,r,{kind:`ground`,targetX:n,targetY:i,receiverId:o.id,counted:!0,offsideExempt:!0,speed:z(11+a*.3,12,19),errorSigma:lt(e,r,a,`ground`)*.9});return}let l=z(Te(n)-n*e.rng.range(40,54),-L.halfLength+14,L.halfLength-12),u=e.rng.range(-17,17),d=null,f=99;for(let n of e.onPitch){if(n.team!==t.team||n.id===r.id||n.isGK||n.role!==`ST`&&n.role!==`CM`&&n.role!==`AM`&&n.role!==`W`)continue;let e=Math.hypot(n.x-l,n.y-u)+Math.abs(n.y-u)*.2;e<f&&(f=e,d=n)}let p=l,m=u;d&&(p=z(d.x+n*e.rng.range(2,7),-L.halfLength+12,L.halfLength-8),m=z(d.y+e.rng.range(-4,4),-22,22));let h=Math.hypot(p-t.x,m-t.y);mt(e,r,{kind:`goal_kick`,targetX:p,targetY:m,targetZ:e.rng.range(.45,.95),lofted:!0,flightTime:z(h/17,1.2,2.45),receiverId:d?d.id:null,counted:!0,offsideExempt:!0,errorSigma:lt(e,r,h,`lofted`)*.85,backspin:10,sideSpin:e.rng.range(-6,6)})}function vn(e,t,n,r){let i=W(e,t).attackDir,a=Te(i),o=z(n,-L.halfLength+2,L.halfLength-2),s=z(r,-L.halfWidth+1.5,L.halfWidth-1.5),c=Math.hypot(a-o,s),l=De(o,i),u=c<30&&Math.abs(s)<16&&l>.55,d=null,f=-1e9;for(let n of e.onPitch){if(n.team!==t||n.isGK)continue;let e;e=u||l>.62?n.attrs.shooting*.42+n.attrs.passing*.36+n.attrs.vision*.14+n.attrs.composure*.08:-ve(n.x,n.y,o,s)*.6+n.attrs.passing*.25,e>f&&(f=e,d=n)}d||=tn(e,t,o,s,{});let p=en(e,`free_kick`,t,o,s,d,1.4,{direct:u});if(p.spotSide=s>=0?1:-1,e.debug.freeKicks++,u||l>.62){pn(e,p,u?3:0,o-i*.95,s);let n=[d.id];for(let r of e.onPitch)r.team===t&&!r.isGK&&r.id!==d.id&&n.length<6&&n.push(r.id);on(e,p,n,1.3,1.7,3.2)}else{rn(e,p),Zt(d,o-i*.95,s,3);let n=e.onPitch.filter(e=>e.team===t&&e.id!==d.id&&!e.isGK).sort((e,t)=>ve(e.x,e.y,o,s)-ve(t.x,t.y,o,s));n[0]&&Zt(n[0],o+i*5,z(s-5,-L.halfWidth+2,L.halfWidth-2),3),n[1]&&Zt(n[1],o-i*3,z(s+6,-L.halfWidth+2,L.halfWidth-2),3),on(e,p,[d.id,n[0]?.id,n[1]?.id],1.05,1.25,2.9)}}function yn(e,t){let n=W(e,t.team).attackDir,r=Te(n),i=e.byId.get(t.takerId??``);if(!i||!i.onPitch)return;i.x=t.x-n*.85,i.y=t.y,i.vx=0,i.vy=0;let a=Math.hypot(r-t.x,t.y),o=De(t.x,n),s=wt(e,t.team),c=i.attrs.shooting,l=i.attrs.composure,u=t.spotSide||1;if(t.direct&&a<30&&Math.abs(t.y)<17){let r=z(.62-Math.max(0,a-17)*.034,.16,.72)*(.72+c*.006)+(s.mentality>.5?.08:0)+(s.mentality<-.5?-.08:0);if(Math.abs(t.y)>12&&(r*=.45),e.rng.chance(z(r,.07,.84))){let t=ct(i.x,i.y,n,!1)*.85,r=(e.rng.chance(.5)?1:-1)*e.rng.range(2.25,3.15),o=e.rng.range(.8,2.15),s=z(1.95-(c*.5+l*.5)/100*1.12,.55,1.5);_t(e,i,{aimY:r,aimZ:o,xg:t,errorY:(.56+a*.055)*s,errorZ:(.36+a*.04)*s,speed:24.5+c*.025,freeKick:!0,noBlock:!0});return}}if(o>.62&&a<44){let a=e.rng.next(),o,s;a<.34?(o=r-n*7.4,s=u*4.8):a<.68?(o=r-n*9.4,s=-u*6.2):a<.88?(o=r-n*11.2,s=u*1.5):(o=r-n*14,s=-u*3);let c=null,l=99;for(let n of e.onPitch){if(n.team!==t.team||n.id===i.id||n.isGK)continue;let e=Math.hypot(n.x-o,n.y-s);e<l&&(l=e,c=n)}let d=Math.hypot(o-t.x,s-t.y);mt(e,i,{kind:`cross`,targetX:o,targetY:s,targetZ:e.rng.range(1.85,2.4),lofted:!0,flightTime:z(d/14.5,.9,1.8),receiverId:c?c.id:null,counted:!0,errorSigma:lt(e,i,d,`cross`)*1.24,backspin:18,sideSpin:e.rng.range(-8,8)});return}let d=null,f=-1e9,p=0;for(let r of e.onPitch){if(r.team!==t.team||r.id===i.id||r.isGK)continue;let a=Math.hypot(r.x-t.x,r.y-t.y);if(a<4||a>46)continue;let o=99,s=99;for(let n of e.onPitch){if(n.team===t.team)continue;let e=Math.hypot(n.x-r.x,n.y-r.y);e<o&&(o=e);let i=r.x-t.x,a=r.y-t.y,c=i*i+a*a||1,l=((n.x-t.x)*i+(n.y-t.y)*a)/c;l=z(l,0,1);let u=Math.hypot(n.x-(t.x+i*l),n.y-(t.y+a*l));u<s&&(s=u)}let c=(De(r.x,n)-De(t.x,n))*1.4+Math.min(o,8)*.12-a*.025+(s>2.5?.5:-.8);(r.role===`ST`||r.role===`W`)&&(c+=.2),c>f&&(f=c,d=r,p=s)}if(!d){mt(e,i,{kind:`lofted`,targetX:r-n*35,targetY:0,lofted:!0,targetZ:.5,counted:!0,offsideExempt:!1,errorSigma:2.5});return}let m=Math.hypot(d.x-t.x,d.y-t.y),h=m>24&&(o<.4||s.passing>.1||e.rng.chance(.45))||m>30&&e.rng.chance(.6)||p<1.6&&m>14,g=z(m/18,.15,.7),_=z(d.x+d.vx*g+n*(h?2.5:.6),-L.halfLength+1.5,L.halfLength-1.5),v=z(d.y+d.vy*g,-L.halfWidth+1.5,L.halfWidth-1.5);h?mt(e,i,{kind:`lofted`,targetX:_,targetY:v,targetZ:.5,lofted:!0,flightTime:z(m/16,.9,2.2),receiverId:d.id,counted:!0,offsideExempt:!1,errorSigma:lt(e,i,m,`lofted`)*.95,backspin:10,sideSpin:e.rng.range(-5,5)}):mt(e,i,{kind:`ground`,targetX:_,targetY:v,receiverId:d.id,counted:!0,offsideExempt:!1,errorSigma:lt(e,i,m,`ground`)})}function bn(e,t){let n=W(e,t),r=W(e,Ce(t)),i=n.attackDir,a=Te(i),o=a-i*L.penaltySpot,s=null,c=-1e9;for(let n of e.onPitch){if(n.team!==t||n.isGK)continue;let e=n.attrs.shooting*.6+n.attrs.composure*.4+(n.role===`ST`?2:0);e>c&&(c=e,s=n)}s||=tn(e,t,a-i*11,0,{});let l=nn(e,r.side),u=en(e,`penalty`,t,o,0,s,2.5,{penaltyTakerId:s.id,penaltyKeeperId:l?l.id:null,allowEnd:e.endPending});u.spotSide=1,Zt(s,o-i*2.6,0,3),l&&Zt(l,a-i*.35,0,3);for(let n of[`home`,`away`]){let r=e.onPitch.filter(e=>e.team===n&&e.id!==s.id&&(!l||e.id!==l.id)),o=r.length;for(let e=0;e<o;e++){let s=r[e],c=o>1?-13+e/(o-1)*26:0;Zt(s,a-i*(18.6+e%2*1.8+(n===t?0:.5)),c,2)}}let d=l?l.attrs.goalkeeping:50,f=z(.758+(s.attrs.shooting*.6+s.attrs.composure*.4-72)*.0024-(d-72)*.0017,.66,.9),p=e.rng.next(),m;m=p<f?`goal`:p<f+(1-f)*.66?`save`:`miss`;let h=e.rng.chance(.5)?1:-1,g=h*e.rng.range(2.25,3.05),_=e.rng.range(.3,1.25),v;m===`goal`?v=-h*e.rng.range(1.5,2.9):m===`save`?v=g:(g=h*e.rng.range(4.1,5),_=e.rng.chance(.45)?e.rng.range(2.8,3.3):e.rng.range(.5,1.4),v=h*e.rng.range(1,2.6)),u.penaltyPlan=m,u.penaltyAimY=g,u.penaltyAimZ=_,u.penaltyKeeperDiveY=v,e.debug.penalties++}function xn(e,t){let n=W(e,t.team).attackDir,r=Te(n),i=e.byId.get(t.penaltyTakerId??t.takerId??``);if(!i||!i.onPitch)return;i.x=t.x-n*.8,i.y=t.y,i.vx=0,i.vy=0,i.facing=n===1?0:Math.PI;let a=t.penaltyKeeperId?e.byId.get(t.penaltyKeeperId):null;a&&a.onPitch&&(a.x=r-n*.4,a.y=0,a.vx=0,a.vy=0,a.facing=n===1?Math.PI:0),e.ball.x=t.x,e.ball.y=t.y,e.ball.z=Xt,e.ball.vx=0,e.ball.vy=0,e.ball.vz=0;let o=t.penaltyPlan??`goal`;_t(e,i,{aimY:t.penaltyAimY,aimZ:t.penaltyAimZ,xg:.78,penalty:!0,noBlock:!0,speed:26,errorY:0,errorZ:0,keeperDiveY:t.penaltyKeeperDiveY,keeperSaveForced:o===`save`,forcedOffTarget:o===`miss`}),e.aiDirty=!0}function Sn(e,t){let n=e.restart;if(!n||e.mode!==`restart`)return;if(e.endPending&&n.type!==`penalty`){Ke(e);return}if(n.timer-=t,n.timer>0)return;let r=e.byId.get(n.takerId??``);if(r&&r.onPitch&&r.id!==n.penaltyTakerId){let t=n.type===`throw_in`?n.x:n.x-W(e,n.team).attackDir*.75,i=n.type===`throw_in`?n.y-Math.sign(n.y||1)*.75:n.y;Math.hypot(r.x-n.x,r.y-n.y)>2.6&&(r.x=t,r.y=i,r.vx=0,r.vy=0)}switch(n.type){case`kickoff`:ln(e,n);break;case`throw_in`:dn(e,n);break;case`corner`:hn(e,n);break;case`goal_kick`:_n(e,n);break;case`free_kick`:yn(e,n);break;case`penalty`:xn(e,n)}e.restart=null,e.mode=`play`,e.aiDirty=!0,e.endAfterPenalty&&=!1}function Cn(e,t,n){let r=null,i=1e9;for(let a of e.onPitch){if(a.team!==t||a.isGK)continue;let e=Math.hypot(a.x-n,a.y);e<i&&(i=e,r=a)}return r??e.onPitch.find(e=>e.team===t)??null}function wn(e,t){let n=e.home.attackDir===t?`home`:`away`,r=Ce(n),i=W(e,n);W(e,r);let a=i.attackDir,o=Te(a),s=e.pendingShot&&!e.pendingShot.resolved?e.pendingShot:null,c=e.deflectedShot,l=null,u=!1,d=!1,f=!1,p=!1,m=null,h=!1,g=!1;if(s&&s.team===n)l=e.byId.get(s.shooterId)??null,l&&l.team===n&&l.onPitch||(l=Cn(e,n,o)),d=s.penalty,f=s.header,p=s.freeKick,m=s.xg,g=!0;else if(c&&e.time-c.time<2.5&&c.team===n&&c.kind!==`parry`)l=e.byId.get(c.shooterId)??null,l&&l.team===n||(l=Cn(e,n,o)),g=!0;else if(c&&e.time-c.time<2.5&&c.team===n&&c.kind===`parry`)l=e.byId.get(c.shooterId)??null,l&&l.team===n||(l=Cn(e,n,o));else{let t=e.ball.lastTouchPlayerId,i=e.ball.lastTouchTeam,a=t?e.byId.get(t):null;i===r&&a?(u=!0,l=a,h=!1,g=!1):i===n&&a?(l=a,h=!1,g=!1):(l=Cn(e,n,o),h=!1,g=!1)}l||=Cn(e,n,o),l&&l.team!==n&&(u=!0);let _=null,v=e.lastPass;if(!u&&!d&&v&&v.fromTeam===n&&l&&v.fromId!==l.id&&e.time-v.time<=8){let t=e.byId.get(v.fromId);t&&t.onPitch&&t.team===n&&t.id!==l.id&&(_=t)}h&&i.stats.shots++,g&&i.stats.shotsOnTarget++,i.score++,i.lastShotAt=e.time;let y=Pe(e),b={team:n,playerId:l?l.id:``,playerName:l?l.name:`未知球员`,minute:y.minute,...y.stoppage?{stoppage:y.stoppage}:{},..._?{assistPlayerId:_.id,assistPlayerName:_.name}:{},...u?{ownGoal:!0}:{},...d?{penalty:!0}:{}};e.scorers.push(b),e.lastGoal=b,l&&(u?V(e,l,-.7):V(e,l,d?.75:f?.95:.9)),_&&V(e,_,.5),H(e,r),u&&l&&V(e,l,0);let x={homeGoals:e.home.score,awayGoals:e.away.score};m!==null&&(x.xg=ye(m,2)),d&&(x.penalty=!0),u&&(x.ownGoal=!0),f&&(x.header=!0),p&&(x.freeKick=!0),Ve(e,`goal`,{team:n,playerId:l?l.id:void 0,secondaryPlayerId:_?_.id:void 0,detail:x}),e.mode=`goal`,e.restart=null,e.pendingShot=null,e.pendingPass=null,e.deflectedShot=null,e.woodworkShot=null,e.lastPass=null,e.goalTimer=1.65,e.goalFor=n,e.goalCelebrantId=l?l.id:null,e.goalKickoffTeam=r;let S=e.ball;S.ownerId=null,S.x=z(o+a*.9,-L.halfLength-1.2,L.halfLength+1.2),S.y=z(S.y,-L.goalHalf+.5,L.goalHalf-.5),S.z=Xt,S.vx=0,S.vy=0,S.vz=0,S.spinX=0,S.spinY=0,S.spinZ=0,S.rolling=!0,e.possessionTeam=r,sn(e,r);for(let t of e.onPitch)t.id===e.goalCelebrantId&&t.team===n?(t.targetX=t.x,t.targetY=t.y,t.intent=0,t.vx=0,t.vy=0):(t.targetX=t.restartX,t.targetY=t.restartY,t.intent=2)}function Tn(e,t){e.debug.lastBallOutAt=e.time,e.pendingPass&&e.debug.passOut++;let n=e.pendingShot&&!e.pendingShot.resolved?e.pendingShot:null;if(n){let t=Te(W(e,n.team).attackDir);Ve(e,`shot_missed`,{team:n.team,playerId:n.shooterId,detail:{distance:ye(Math.hypot(t-n.fromX,n.fromY),1),...n.header?{header:!0}:{},...n.freeKick?{freeKick:!0}:{},...n.penalty?{penalty:!0}:{}}})}if(e.woodworkShot){let t=e.woodworkShot;e.woodworkShot=null;let n=Te(W(e,t.team).attackDir);Ve(e,`shot_missed`,{team:t.team,playerId:t.shooterId,detail:{woodwork:!0,distance:ye(Math.hypot(n-t.fromX,t.fromY),1),...t.header?{header:!0}:{},...t.freeKick?{freeKick:!0}:{}}})}e.pendingShot=null,e.pendingPass=null,e.lastPass=null,e.deflectedShot=null;let r=e.ball.lastTouchTeam;if(e.endPending){Ke(e);return}if(t.kind===`throw_in`){let n=r?Ce(r):`home`;e.debug.outThrowIn++,un(e,n,t.x,t.y);return}let i=e.home.attackDir===t.side?`home`:`away`,a=Ce(i),o=r;o===i?(e.debug.outGoalKick++,gn(e,a,t.side,t.y)):o===a?(e.debug.outCorner++,mn(e,i,t.side,t.y>=0?1:-1)):(e.debug.outGoalKick++,gn(e,a,t.side,t.y))}function En(e,t){t.sentOff=!0,t.onPitch=!1,t.vx=0,t.vy=0,t.speed=0,t.sentOff=!0;let n=e.onPitch.indexOf(t);n>=0&&e.onPitch.splice(n,1),e.ball.ownerId===t.id&&(e.ball.ownerId=null,e.ball.looseSince=e.time,e.ball.vx=0,e.ball.vy=0,e.ball.vz=0),e.aiDirty=!0,e.debug.redCards++}function Dn(e,t){let n=e.byId.get(t.offenderId),r=e.byId.get(t.victimId);if(!n||!r)return;let i=W(e,n.team);W(e,Ce(n.team));let a=ke(i,t.x,t.y);i.stats.fouls++,Ve(e,`foul`,{team:n.team,playerId:n.id,secondaryPlayerId:r.id,detail:{reason:t.slide?`slide`:`tackle`,...a?{penalty:!0}:{}}}),V(e,n,-.08);let o=e.home.stats.redCards+e.away.stats.redCards,s=i.stats.redCards<1&&o<2&&!n.isGK,c=n.attrs.aggression,l=!1,u=!1,d=!1,f=0;if(s&&(f=t.slide?.007+Math.max(0,c-70)*3e-4:.0012),s&&e.rng.chance(f))u=!0,d=!1;else{let r=.09+(c-50)*.0016+(t.slide?.07:0)+(a?.015:0);n.yellowCount>=1&&(r*=.24),i.stats.yellowCards>=4&&n.yellowCount===0&&(r=0),n.yellowCount>=1&&!s&&(r=0),e.rng.chance(z(r,0,.75))&&(l=!0,n.yellowCount>=1&&(u=!0,d=!0))}let p=Pe(e);if(l){n.yellowCount++,i.stats.yellowCards++;let t={team:n.team,playerId:n.id,playerName:n.name,minute:p.minute,...p.stoppage?{stoppage:p.stoppage}:{},color:`yellow`};e.cards.push(t),Ve(e,`yellow_card`,{team:n.team,playerId:n.id,detail:{reason:`foul`,...d?{secondYellow:!0}:{}}}),V(e,n,-.32)}if(u){i.stats.redCards++;let t={team:n.team,playerId:n.id,playerName:n.name,minute:p.minute,...p.stoppage?{stoppage:p.stoppage}:{},color:`red`};e.cards.push(t),Ve(e,`red_card`,{team:n.team,playerId:n.id,detail:d?{secondYellow:!0,reason:`second_yellow`}:{reason:a?`dogso`:`serious_foul`}}),V(e,n,-.8),En(e,n)}a?(bn(e,r.team),Ve(e,`penalty_awarded`,{team:r.team,playerId:r.id,secondaryPlayerId:n.id,detail:{reason:`foul`}}),e.endPending&&(e.endAfterPenalty=!0)):e.endPending?Ke(e):vn(e,r.team,t.x,t.y)}function On(e,t){let n=W(e,t.team),r=Ce(t.team);n.stats.offsides++,e.debug.offsideFlags++;let i=e.pendingPass?e.pendingPass.fromId:void 0;Ve(e,`offside`,{team:t.team,playerId:t.id,secondaryPlayerId:i});let a=z(t.x,-L.halfLength+2,L.halfLength-2),o=z(t.y,-L.halfWidth+1.5,L.halfWidth-1.5);e.ball.ownerId=null,e.ball.x=a,e.ball.y=o,e.ball.z=Xt,e.ball.vx=0,e.ball.vy=0,e.ball.vz=0,e.pendingPass=null,e.lastPass=null,e.ball.lastTouchTeam=t.team,e.ball.lastTouchPlayerId=t.id,e.endPending?Ke(e):vn(e,r,a,o)}function kn(e){let t=e.goalKickoffTeam??`home`;e.goalFor=null,e.goalCelebrantId=null,e.goalTimer=0,cn(e,t,!1),e.possessionTeam=t}I.radius;function An(e,t,n,r){let i=Math.hypot(e.ball.vx,e.ball.vy),a=.024+(t.attrs.defending-50)*.0032+(t.attrs.decisions-50)*.0018+(t.attrs.vision-50)*.001+(t.attrs.physical-50)*6e-4;return a-=z((i-14)*.012,0,.2),a+=z((1.35-r)*.22,0,.22),n.kind===`throw`&&(a-=.04),z(a,.03,.72)}function jn(e,t,n){let r=W(e,t.team),i=W(e,n.fromTeam);r.stats.interceptions++,e.debug.interceptions++,e.debug.passIntercepted++,V(e,t,.06),e.pendingPass=null,e.lastPass=null,e.deflectedShot=null,vt(e,t),t.actionCooldown=e.time+e.rng.range(.12,.26),i.pressUntil=e.time+2+le[i.tactics.pressing]*.35,r.wonBallAt=e.time}function Mn(e){let t=e.pendingShot;if(!t||t.resolved||t.keeperDone)return;let n=e.ball,r=W(e,t.team).attackDir,i=t.keeperId?e.byId.get(t.keeperId):null;if(!i||!i.onPitch||t.keeperDone)return;let a=(n.x-i.x)*r;if(a<-.75||a>.9||n.vx*r<=0)return;let o=(i.x-n.x)/(n.vx||1e-6);if(o<-.07||o>.12)return;e.debug.gkWindow++;let s=z((r*L.halfLength-n.x)/(n.vx||1e-6),0,.5),c=n.y+n.vy*s,l=n.z+n.vz*s-.5*I.gravity*s*s;if(l>L.goalHeight+.1||Math.abs(c)>L.goalHalf+.12){t.keeperDone=!0;return}let u=Math.abs(c-i.y),d=i.attrs.goalkeeping,f=2.42+d*.0044,p=2.3+d*.0015,m=u<=f&&l<=p;if(e.debug.gkLog.length<60&&e.debug.gkLog.push(`${t.penalty?`PEN`:t.header?`HDR`:`SHOT`} from(${t.fromX.toFixed(0)},${t.fromY.toFixed(0)}) k=(${i.x.toFixed(1)},${i.y.toFixed(1)}) ov=(${i.overrideX.toFixed(1)},${i.overrideY.toFixed(1)}) yC=${c.toFixed(2)} zC=${l.toFixed(2)} dy=${u.toFixed(2)} reach=${f.toFixed(2)} t=${(e.time-t.launchedAt).toFixed(2)} ${m?``:`NO_REACH`}`),!m&&!t.forcedSave){e.debug.gkNoReach++,t.keeperDone=!0;return}let h=z(Math.abs(c)/L.goalHalf,0,1),g=z((Math.hypot(n.vx,n.vy,n.vz)-18)/14,0,1),_=z((e.time-t.launchedAt-.2)/.55,0,1),v=z(1-u/Math.max(.35,f),0,1),y=.34+d*.005+(1-h)*.26+_*.17-g*.1+v*.18;if(t.header&&(y+=.1),t.freeKick&&(y+=.02),t.penalty&&(y=.99),y=z(y,.12,.96),!(t.forcedSave||e.rng.chance(y))){e.debug.gkBeaten++,t.keeperDone=!0,nt(i,`dive`,.55,e.time);return}e.debug.gkSaved++,t.resolved=!0,t.keeperDone=!0;let b=W(e,t.team),x=W(e,i.team);b.stats.shotsOnTarget++,x.stats.saves++,e.pendingShot=null,e.pendingPass=null,e.lastPass=null,i.overrideUntil=0,i.vx=0,i.vy=0,i.x=z(i.x,-L.halfLength+.6,L.halfLength-.6),i.y=z(c,-L.goalHalf-.3,L.goalHalf+.3);let S=z(.82-(Math.hypot(n.vx,n.vy)-19)*.012+(d-60)*.003-h*.13,.38,.95),C=t.penalty?e.rng.chance(.25):!e.rng.chance(S);if(Nn(e,i,t.shooterId,t.penalty,C),V(e,i,C?.17:.25),t.penalty&&V(e,i,.18),V(e,e.byId.get(t.shooterId),-.04),nt(i,`dive`,.65,e.time),!C){e.deflectedShot=null,vt(e,i),i.holdUntil=e.time+e.rng.range(se.keeperHoldMin,se.keeperHoldMax),i.anim=`dive`,i.animUntil=e.time+.6,e.debug.savesCaught++,e.aiDirty=!0;return}e.deflectedShot={shooterId:t.shooterId,team:t.team,time:e.time,kind:`parry`};let w=c>=0?1:-1,T=e.rng.chance(.78)?w:-w;n.x=z(i.x+r*.25,-L.halfLength+.6,L.halfLength-.6),n.y=z(c+T*e.rng.range(.2,.8),-L.halfWidth+.5,L.halfWidth-.5),n.z=e.rng.range(.2,.7),e.rng.chance(.2)?(n.vx=r*e.rng.range(5.5,9),n.vy=w*e.rng.range(4.6,7.4),n.vz=e.rng.range(.5,2)):(n.vx=-r*e.rng.range(4,9),n.vy=T*e.rng.range(3.5,8),n.vz=e.rng.range(.6,2.8)),n.spinX=0,n.spinY=0,n.spinZ=0,n.rolling=!1,n.lastTouchTeam=i.team,n.lastTouchPlayerId=i.id,n.lastKickId=i.id,n.lastKickTime=e.time,n.noControlUntil=e.time+.1,n.looseSince=e.time,e.debug.savesParried++,e.aiDirty=!0}function Nn(e,t,n,r,i){Ve(e,`save`,{team:t.team,playerId:t.id,secondaryPlayerId:n,detail:{...i?{parry:!0}:{},...r?{penalty:!0}:{}}})}function Pn(e){let t=e.ball;if(t.z>2.75)return!1;for(let n of e.onPitch){if(!n.isGK||n.controlCooldown>e.time||n.id===t.lastKickId&&e.time-t.lastKickTime<.25)continue;let r=W(e,n.team);if(!(Math.abs(t.x- -r.attackDir*L.halfLength)<L.penaltyDepth+.6&&Math.abs(t.y)<L.penaltyHalfWidth+.8)||Math.hypot(t.x-n.x,t.y-n.y)>1.85+(n.attrs.goalkeeping-60)*.004)continue;let i=e.pendingPass;return i&&i.fromTeam!==n.team&&V(e,n,.03),ft(e),e.pendingPass&&e.debug.passGKClaim++,e.pendingPass=null,e.lastPass=null,e.deflectedShot=null,e.pendingShot=null,vt(e,n),n.holdUntil=e.time+e.rng.range(se.keeperHoldMin,se.keeperHoldMax),n.anim=null,n.animUntil=0,e.aiDirty=!0,!0}return!1}function Fn(e,t){let n=e.ball,r=W(e,t.team).attackDir,i=r*L.halfLength,a=-r*L.halfLength,o=Math.hypot(i-t.x,t.y),s=De(t.x,r),c=e.pendingPass,l=c?c.fromTeam===t.team:n.lastTouchTeam===t.team,u=it(e,t),d=t.attrs.physical,f=t.attrs.composure;t.controlCooldown=e.time+.4,t.actionCooldown=e.time+.18,e.debug.headers++,nt(t,`kick`,.32,e.time),V(e,t,.02);let p=Math.abs(t.y)>5.6+Math.max(0,o-6)*.6;if(l&&(s>.68||o<22)&&!p){let n=.36;if(o>13&&(n=.24),o>17&&(n=.14),n*=.72+d/100*.36+f/100*.2,e.rng.chance(z(n,.18,.9))){let n=(e.rng.chance(.5)?1:-1)*e.rng.range(1.85,2.9),i=e.rng.range(.35,1.85),a=ct(t.x,t.y,r,!0),s=z(1.85-(d*.5+f*.5)/100*.95,.6,1.5),c=1+(1-t.stamina/100)*.25;_t(e,t,{aimY:n,aimZ:i,xg:a,header:!0,fromAir:!0,errorY:(1.24+o*.09+u*.6)*s*c,errorZ:(.7+o*.055+u*.35)*s*c});return}let a=null,s=1e9;for(let n of e.onPitch){if(n.team!==t.team||n.id===t.id||n.isGK||De(n.x,r)<.62)continue;let e=Math.hypot(n.x-t.x,n.y-t.y);e<3||e>18||e<s&&(s=e,a=n)}if(a){mt(e,t,{kind:`header`,targetX:z(a.x+r*1.5,-L.halfLength+2,L.halfLength-2),targetY:z(a.y,-L.halfWidth+2,L.halfWidth-2),targetZ:.9,lofted:!0,flightTime:z(s/13,.35,.9),receiverId:a.id,counted:!0,fromAir:!0,errorSigma:(1.2+s*.05)*(1.4-d*.004),backspin:2});return}mt(e,t,{kind:`clearance`,targetX:i-r*e.rng.range(12,18),targetY:e.rng.range(-8,8),targetZ:.8,lofted:!0,flightTime:.8,counted:!1,offsideExempt:!0,fromAir:!0,errorSigma:2.2});return}if(!l&&s<.22&&e.rng.chance(.08)){let n=Math.sign(t.y||0)||(e.rng.chance(.5)?1:-1),i=a+r*.6,o=n*e.rng.range(7.6,11.5);mt(e,t,{kind:`clearance`,targetX:i,targetY:o,targetZ:2.2,lofted:!0,flightTime:z(Math.hypot(i-t.x,o-t.y)/12,.7,1.3),counted:!1,offsideExempt:!0,fromAir:!0,errorSigma:.7,backspin:2,sideSpin:e.rng.range(-3,3)});return}if(!l&&(s<.46||o<30)&&e.rng.chance(.62)){let n=Math.sign(t.y||0)||(e.rng.chance(.5)?1:-1),a=z(i-r*e.rng.range(26,42),-L.halfLength+10,L.halfLength-8),o=n*e.rng.range(8,24),s=Math.hypot(a-t.x,o-t.y);e.debug.clearances++,mt(e,t,{kind:`clearance`,targetX:a,targetY:o,targetZ:e.rng.range(1,2),lofted:!0,flightTime:z(s/13,.85,1.9),counted:!1,offsideExempt:!0,fromAir:!0,errorSigma:(2.4+s*.03)*(1.25-d*.002),backspin:6,sideSpin:e.rng.range(-8,8)});return}let m=null,h=1e9;for(let n of e.onPitch){if(n.team!==t.team||n.id===t.id||n.isGK)continue;let i=Math.hypot(n.x-t.x,n.y-t.y);if(i<3||i>20)continue;let a=99;for(let r of e.onPitch){if(r.team===t.team)continue;let e=Math.hypot(r.x-n.x,r.y-n.y);e<a&&(a=e)}let o=-i*.04+Math.min(a,6)*.2+(De(n.x,r)-s)*.7;o<h&&(h=o,m=n)}if(m){let n=Math.hypot(m.x-t.x,m.y-t.y);mt(e,t,{kind:`header`,targetX:z(m.x+m.vx*.2,-L.halfLength+2,L.halfLength-2),targetY:z(m.y+m.vy*.2,-L.halfWidth+2,L.halfWidth-2),targetZ:.8,lofted:!0,flightTime:z(n/13,.35,.95),receiverId:m.id,counted:!0,fromAir:!0,errorSigma:(1.2+n*.05)*(1.4-d*.004),backspin:2})}else mt(e,t,{kind:`clearance`,targetX:i-r*e.rng.range(22,34),targetY:t.y*.5,targetZ:1.2,lofted:!0,flightTime:1,counted:!1,offsideExempt:!0,fromAir:!0,errorSigma:2.6})}function In(e){if(e.mode!==`play`)return;let t=e.ball;if(t.ownerId)return;if(e.pendingShot&&!e.pendingShot.resolved){Mn(e);return}if(t.noControlUntil>e.time)return;if(e.pendingPass){let n=e.time-e.pendingPass.launchedAt,r=Math.hypot(t.vx,t.vy),i=e.byId.get(e.pendingPass.targetId??``),a=i&&i.onPitch?Math.hypot(t.x-i.x,t.y-i.y):99;(n>5||r<.35&&n>1.7&&a>2.4)&&(e.debug.passDead++,e.pendingPass=null,e.lastPass=null)}if(Pn(e))return;if(t.z>=1.28&&t.z<=2.65&&t.vz<=2.8){let n=null,r=99,i=e.pendingPass;for(let a of e.onPitch){if(a.isGK||a.controlCooldown>e.time||a.id===t.lastKickId&&e.time-t.lastKickTime<.22)continue;let o=Math.hypot(t.x-a.x,t.y-a.y);if(o>1.42||i&&i.targetId===a.id&&t.z<1.95)continue;let s=o;i&&a.team!==i.fromTeam&&(s-=.5),s<r&&(r=s,n=a)}if(n){let t=e.pendingPass;if(t&&t.fromTeam===n.team&&t.offsideIds.includes(n.id)){On(e,n);return}ft(e),t&&(t.fromTeam===n.team&&t.counted&&!t.completed&&(t.completed=!0,e.debug.passCompleted++,W(e,n.team).stats.passesCompleted++,e.lastPass={fromId:t.fromId,fromTeam:t.fromTeam,toId:n.id,time:e.time,kind:t.kind}),e.debug.passHeaderEnd++),Fn(e,n);return}}if(t.z>1.3)return;let n=e.pendingPass,r=null,i=99,a=0;for(let o of e.onPitch){if(o.isGK||o.controlCooldown>e.time||o.id===t.lastKickId&&e.time-t.lastKickTime<.34)continue;let s=Math.hypot(t.x-o.x,t.y-o.y),c;if(c=n?n.fromTeam===o.team?n.targetId===o.id?1.38:1.16:1.3+(o.attrs.defending-50)*.002+(o.attrs.decisions-50)*.0015:1.18,s>c)continue;let l=s/c;l<i&&(i=l,r=o,a=s)}if(!r)return;let o=r;if(ft(e),!n)e.debug.looseClaims++,e.lastPass=null,e.deflectedShot=null,vt(e,o),o.actionCooldown=e.time+e.rng.range(.45,.95),V(e,o,.01);else if(n.fromTeam===o.team){if(n.offsideIds.includes(o.id)){On(e,o);return}let r=null,i=99;for(let a of e.onPitch){if(a.team===o.team||a.isGK||a.controlCooldown>e.time||n.checkedIds.includes(a.id))continue;let s=Math.hypot(t.x-a.x,t.y-a.y);s<=1.34+(a.attrs.defending-50)*.002+(a.attrs.decisions-50)*.0015&&s<i&&(i=s,r=a)}if(r){n.checkedIds.push(r.id);let t=i<=a+.3?.6:.38;if(e.rng.chance(An(e,r,n,i)*t)){jn(e,r,n);return}}let s=it(e,o),c=(n.targetId===o.id?.95:.84)+(o.attrs.composure-50)*.001+(o.attrs.decisions-50)*6e-4+(o.attrs.dribbling-50)*4e-4;if(c-=s*.1,n.kind===`throw`&&(c+=.05),c=z(c,.55,.98),e.rng.chance(c)){n.counted&&!n.completed&&(n.completed=!0,e.debug.passCompleted++,W(e,o.team).stats.passesCompleted++),e.lastPass={fromId:n.fromId,fromTeam:n.fromTeam,toId:o.id,time:e.time,kind:n.kind},e.pendingPass=null,e.deflectedShot=null,vt(e,o);let t=z(1.32+e.rng.range(0,.95)-(o.attrs.composure-50)*.004-s*.75-(n.kind===`cross`?.15:0),.3,2.2);o.actionCooldown=e.time+t,V(e,o,.012);return}o.controlCooldown=e.time+.32,e.debug.ctrlFailures++,e.debug.passControlFail++,nt(o,`kick`,.18,e.time),t.vx+=e.rng.range(-1.8,1.8),t.vy+=e.rng.range(-1.8,1.8),t.vz=Math.min(t.vz,.4),t.noControlUntil=e.time+.03}else if(!n.checkedIds.includes(o.id)){if(n.checkedIds.push(o.id),e.rng.chance(An(e,o,n,a)*.7))jn(e,o,n);else if(e.rng.chance(.14)){e.debug.passDeflected++,t.lastTouchTeam=o.team,t.lastTouchPlayerId=o.id,t.lastKickId=o.id,t.lastKickTime=e.time;let r=W(e,n.fromTeam).attackDir;if(n.kind===`cross`&&e.rng.chance(.45)){let n=t.y>=0?1:-1;t.vx=r*e.rng.range(6,9.5),t.vy=n*e.rng.range(4.6,7),t.vz=e.rng.range(.4,2)}else t.vx=e.rng.range(-6,6),t.vy=e.rng.range(-6,6),t.vz=Math.max(.4,t.vz+1.4);t.noControlUntil=e.time+.06,e.pendingPass=null,e.lastPass=null,nt(o,`tackle`,.26,e.time)}}}var Ln=I.radius,Rn=2700,zn=5.5;function Bn(e){return e.phase===`halftime`||e.phase===`fulltime`}function Vn(e){return e.mode}function Hn(e){return R.minStaminaFactor+(1-R.minStaminaFactor)*(z(e.stamina,0,100)/100)}function Un(e,t){let n=e.mode,r=e.restart,i=e.ball.ownerId;for(let a of e.onPitch){let o=a.targetX,s=a.targetY,c=a.intent;n===`restart`&&r?(o=a.restartX,s=a.restartY,c=a.restartIntent):n===`goal`?(o=a.targetX,s=a.targetY,c=a.intent):e.time<a.overrideUntil&&(o=a.overrideX,s=a.overrideY,c=3);let l=i===a.id,u=Hn(a),d=(a.isGK?R.keeperSprintBase+a.attrs.pace*R.keeperPace:R.sprintBase+a.attrs.pace*R.sprintPace)*u,f=n===`play`&&e.time<a.overrideUntil&&a.isGK;if(f&&(d=9.4+a.attrs.pace*.006),l){let e=R.dribbleBase+a.attrs.dribbling*R.dribbleDribbling+a.attrs.pace*R.dribblePace;d=Math.min(d,e*u),a.isGK&&(d=Math.min(d,3.4))}let p;p=c>=3?d:c===2?Math.min(d,(R.jogBase+a.attrs.pace*R.jogPace)*(.82+.18*u)):c===1?R.walkSpeed*(.86+.14*u):0,a.stamina<R.sprintFloor&&p>4.2&&(p=4.2);let m=0,h=0,g=o-a.x,_=s-a.y,v=Math.hypot(g,_);if(v>.04&&p>.01){let e=v<1.4?v/1.4:1,t=Math.min(p,Math.max(p*e,v*1.9));m=g/v*t,h=_/v*t}let y=f?60:(R.accelBase+a.attrs.pace*R.accelPace)*(R.minAccelFactor+(1-R.minAccelFactor)*(z(a.stamina,0,100)/100)),b=f?60:R.decel,x=m-a.vx,S=h-a.vy,C=Math.hypot(x,S);if(C>1e-7){let e=(x*a.vx+S*a.vy<0?b:y)*t;if(C>e){let t=e/C;x*=t,S*=t}a.vx+=x,a.vy+=S}let w=Math.hypot(a.vx,a.vy);if(w>d&&w>1e-5){let e=d/w;a.vx*=e,a.vy*=e}if(a.x+=a.vx*t,a.y+=a.vy*t,a.x<-L.halfLength-.8?(a.x=-L.halfLength-.8,a.vx<0&&(a.vx=0)):a.x>L.halfLength+.8&&(a.x=L.halfLength+.8,a.vx>0&&(a.vx=0)),a.y<-L.halfWidth-.9?(a.y=-L.halfWidth-.9,a.vy<0&&(a.vy=0)):a.y>L.halfWidth+.9&&(a.y=L.halfWidth+.9,a.vy>0&&(a.vy=0)),a.speed=Math.hypot(a.vx,a.vy),a.speed>.35){let e=Math.atan2(a.vy,a.vx)-a.facing;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;let n=R.turnRate*t;a.facing+=z(e,-n,n)}else if(a.isGK&&n===`play`){let n=Math.atan2(e.ball.y-a.y,e.ball.x-a.x)-a.facing;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;a.facing+=z(n,-R.turnRate*t*.5,R.turnRate*t*.5)}}}function Wn(e,t){for(let n of e.onPitch){let r=W(e,n.team),i=oe.pressFactor[le[r.tactics.pressing]??1]??1,a=z(oe.attrBase-n.attrs.stamina/oe.attrDiv,.55,1.15),o=n.speed,s;s=o>6?-oe.drainSprint*a*i:o>3.5?-oe.drainRun*a*(.7+.3*i):o>1.1?-oe.drainJog*a:oe.recoverIdle,n.stamina=z(n.stamina+s*t,0,100)}}function Gn(e,t){if(Bn(e))return;e.tick++,e.time+=t;for(let n of e.onPitch)n.secondsPlayed+=t,n.tackleCooldown>0&&(n.tackleCooldown=Math.max(0,n.tackleCooldown-t)),n.slideCooldown>0&&(n.slideCooldown=Math.max(0,n.slideCooldown-t)),n.controlCooldown>0&&(n.controlCooldown=Math.max(0,n.controlCooldown-t));let n=e.half===1?e.halfEnd:e.matchEnd;if(e.time>=n&&(e.endPending=!0),e.mode===`play`&&e.ball.ownerId){e.debug.ownerTicks++;let t=e.byId.get(e.ball.ownerId);t&&t.speed<3.6&&e.debug.carrierSlowTicks++}let r=qe(e);e.possessionTeam=r,r===`home`?e.home.possessionSeconds+=t:r===`away`&&(e.away.possessionSeconds+=t);for(let t of[`home`,`away`]){let n=t===`home`?e.home:e.away;r===t&&De(e.ball.x,n.attackDir)<.5?n.ownHalfSince<=0&&(n.ownHalfSince=e.time):n.ownHalfSince=0}if(e.mode===`goal`){if(e.goalTimer-=t,Un(e,t),Wn(e,t),e.goalTimer<=0){if(e.endPending){Ke(e);return}kn(e)}}else if(e.mode===`restart`){if(Un(e,t),Sn(e,t),Bn(e))return;Vn(e)===`play`&&(e.aiDirty=!0),Wn(e,t),Vn(e)===`play`&&e.endPending&&e.time>=n+zn&&Ke(e)}else{if((e.aiDirty||e.tick%9==0)&&(Kt(e),e.aiDirty=!1),Un(e,t),e.ball.ownerId)yt(e,t);else{let n=$e(e,t);if(n.goalAt!==null){wn(e,n.goalAt),Wn(e,t);return}if(n.out){Tn(e,n.out),Wn(e,t);return}if(n.frameHit){if(e.pendingShot&&!e.pendingShot.resolved){let t=e.pendingShot;e.woodworkShot={shooterId:t.shooterId,team:t.team,fromX:t.fromX,fromY:t.fromY,header:t.header,freeKick:t.freeKick,time:e.time},e.deflectedShot={shooterId:t.shooterId,team:t.team,time:e.time,kind:`woodwork`},e.pendingShot=null,e.pendingPass=null;let n=t.keeperId;if(n){let t=e.byId.get(n);t&&(t.overrideUntil=0,t.vx=0,t.vy=0)}}else e.pendingPass&&=null}In(e)}if(e.mode===`play`&&e.ball.ownerId){let n=bt(e);if(n){Dn(e,n),Wn(e,t);return}if(e.mode!==`play`)return}Wn(e,t),e.time>=e.nextSubCheckAt&&(e.nextSubCheckAt=e.time+1,Yt(e)),e.endPending&&e.time>=n+zn&&Ke(e)}}function Kn(e){let t=Be(e);cn(t,t.kickoffTeamFirstHalf,!0),t.possessionTeam=t.kickoffTeamFirstHalf;let n={config:e,step(e){if(Bn(t))return;let n;if(e===void 0)n=ae;else if(!Number.isFinite(e)||e<=0)return;else n=e;for(n>120&&(n=120);n>1e-9&&!Bn(t);){let e=n>.011111111111111112?ae:n;Gn(t,e),n-=e}},getSnapshot(){return We(t)},getResult(){return Ge(t)},makeSubstitution(e,n,r){if(t.phase===`fulltime`)return!1;t.phase;let i=Ct(t,e,n,r);return i&&(t.aiDirty=!0),i},updateTactics(e,n){if(e!==`home`&&e!==`away`||!n||typeof n!=`object`)return;let r=W(t,e),i={...r.tactics};n.mentality!==void 0&&n.mentality in ce&&(i.mentality=n.mentality),n.pressing!==void 0&&n.pressing in le&&(i.pressing=n.pressing),n.tempo!==void 0&&n.tempo in ue&&(i.tempo=n.tempo),n.width!==void 0&&n.width in de&&(i.width=n.width),n.line!==void 0&&n.line in fe&&(i.line=n.line),n.passing!==void 0&&n.passing in pe&&(i.passing=n.passing),r.tactics=i,t.aiDirty=!0},startSecondHalf(){if(t.phase!==`halftime`)return;t.phase=`second_half`,t.half=2,t.time=Rn,t.endedAt=0,t.endPending=!1,t.endAfterPenalty=!1,t.home.attackDir=-1,t.away.attackDir=1,t.pendingPass=null,t.pendingShot=null,t.deflectedShot=null,t.lastPass=null,t.restart=null,t.mode=`play`,t.ball.ownerId=null,t.ball.x=0,t.ball.y=0,t.ball.z=Ln,t.ball.vx=0,t.ball.vy=0,t.ball.vz=0;for(let e of t.onPitch)e.vx=0,e.vy=0,e.speed=0,e.overrideUntil=0,e.tackleCooldown=.25,e.slideCooldown=0,e.controlCooldown=0,e.actionCooldown=.2,e.holdUntil=0,e.anim=null,e.animUntil=0,e.runTimer=0,e.runSide=0,e.runSlack=0,e.restartX=e.x,e.restartY=e.y;for(let e of[`home`,`away`]){let n=W(t,e);n.pressUntil=0,n.ownHalfSince=0,n.wonBallAt=-10}let e=`away`;cn(t,e,!0),t.possessionTeam=e,t.aiDirty=!0}};return n.__state=t,n}var qn=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;function Jn(e){if(!e)return null;let t=qn.exec(e.trim());if(!t)return null;let n=t[1];n.length===3&&(n=n.split(``).map(e=>e+e).join(``));let r=Number.parseInt(n,16);return Number.isFinite(r)?{r:r>>16&255,g:r>>8&255,b:r&255}:null}function Yn(e){return Math.max(0,Math.min(255,Math.round(e)))}function Xn({r:e,g:t,b:n}){return`#${[e,t,n].map(e=>Yn(e).toString(16).padStart(2,`0`)).join(``)}`}function Zn(e,t){let n=Jn(e);return n?`rgba(${n.r}, ${n.g}, ${n.b}, ${Math.max(0,Math.min(1,t))})`:e}function Qn(e,t,n){let r=Jn(e)??{r:0,g:0,b:0},i=Jn(t)??{r:255,g:255,b:255},a=Math.max(0,Math.min(1,n));return Xn({r:r.r+(i.r-r.r)*a,g:r.g+(i.g-r.g)*a,b:r.b+(i.b-r.b)*a})}function $n(e,t){return Qn(e,`#ffffff`,t)}function er(e,t){return Qn(e,`#000000`,t)}function tr(e){let t=Jn(e);if(!t)return 0;let n=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*n(t.r)+.7152*n(t.g)+.0722*n(t.b)}function nr(e,t){let n=tr(e),r=tr(t),i=Math.max(n,r),a=Math.min(n,r);return(i+.05)/(a+.05)}function rr(e,t=`#0b1607`,n=`#ffffff`){return nr(e,n)>=nr(e,t)?n:t}function ir(e,t){let n=rr(e,`#0b1607`,`#ffffff`);return t&&nr(e,t)>=2.6?t:n}function ar(e,t){let n=Jn(e),r=Jn(t);return!n||!r?441:Math.hypot(n.r-r.r,n.g-r.g,n.b-r.b)}function or(e){if(!Jn(e))return`#d2ff5c`;let t=tr(e);return t<.045?$n(e,.34):t<.1?$n(e,.2):e}var sr=`#d2ff5c`,cr=`#82d4ff`,lr=`#f2efe4`;function ur(e,t,n){let r=e.colors?.primary||`#2b6f4f`,i=e.colors?.secondary||`#f2efe4`,a=e.colors?.accent||`#d2ff5c`,o=e.colors?.gk||`#ffb347`,s=or(r);return{side:t,isUser:n,primary:r,secondary:i,accent:a,gk:o,fill:r,ink:ir(r,e.colors?.text),alternate:!1,ring:n?sr:lr,ringSoft:Zn(n?sr:lr,n?.42:.22),bar:s,barSoft:Zn(s,.18),gkFill:o,gkInk:ir(o,e.colors?.text),name:e.name||e.shortName||e.code||`球队`,shortName:e.shortName||e.name||e.code||`球队`,code:e.code||`TCH`,stadium:e.stadium||``}}function dr(e,t,n){let r=ur(e,`home`,n===`home`),i=ur(t,`away`,n===`away`),a=ar(r.primary,i.primary)<78;if(a){let e=n===`home`?r:i,t=n===`home`?i:r,a=t.secondary,o=a;ar(a,e.primary)<84&&(o=tr(t.primary)>.36?er(t.primary,.36):$n(t.primary,.34),ar(o,e.primary)<84&&(o=tr(e.primary)>.4?`#1b2b55`:`#f2efe4`)),t.fill=o,t.ink=ir(o),t.alternate=!0,t.ring=cr,t.ringSoft=Zn(cr,.38)}return{home:r,away:i,similar:a}}function fr(e){let t=Jn(e)??{r:210,g:255,b:92};return`${t.r}, ${t.g}, ${t.b}`}var G=e(),pr=1.66,mr=`"Barlow Condensed", "Arial Narrow", "Microsoft YaHei", sans-serif`,hr=`"Manrope", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`,gr=`#f2efe4`,_r=`#d2ff5c`;function vr(e,t,n){return Math.min(n,Math.max(t,e))}function yr(e,t,n,r,i,a){let o=Math.min(a,Math.abs(r)/2,Math.abs(i)/2);e.beginPath(),e.moveTo(t+o,n),e.lineTo(t+r-o,n),e.arcTo(t+r,n,t+r,n+o,o),e.lineTo(t+r,n+i-o),e.arcTo(t+r,n+i,t+r-o,n+i,o),e.lineTo(t+o,n+i),e.arcTo(t,n+i,t,n+i-o,o),e.lineTo(t,n+o),e.arcTo(t,n,t+o,n,o),e.closePath()}function br(e,t,n,r,i,a=`left`){let o=Array.from(t),s=0;for(let t of o)s+=e.measureText(t).width+i;s-=i;let c=a===`right`?n-s:n,l=e.textAlign;e.textAlign=`left`;for(let t of o)e.fillText(t,c,r),c+=e.measureText(t).width+i;return e.textAlign=l,s}function xr(e,t,n,r,i={}){let a=i.font??`600 10px ${hr}`,o=i.padX??7,s=i.padY??4,c=i.dot?11:0;e.save(),e.font=a,e.textBaseline=`middle`;let l=e.measureText(r).width+o*2+c,u=20+(s-4)*2,d=t;i.align===`right`?d=t-l:i.align===`center`&&(d=t-l/2);let f=n-u/2;return e.fillStyle=i.bg??`rgba(5, 11, 8, 0.72)`,yr(e,d,f,l,u,i.radius??7),e.fill(),i.border&&(e.strokeStyle=i.border,e.lineWidth=1,e.stroke()),i.dot&&(e.beginPath(),e.arc(d+o+3,n,3,0,Math.PI*2),e.fillStyle=i.dot,e.fill()),e.fillStyle=i.fg??gr,e.textAlign=`left`,e.fillText(r,d+o+c,n+.5),e.restore(),{x:d,y:f,w:l,h:u}}function Sr(e){let t=e.ball,n=e.players??[];if(!t||n.length<2)return null;let r=e.attackDir?.home===-1?-1:1,i;if(t.ownerId&&(i=n.find(e=>e.id===t.ownerId)?.team),i||=t.lastTouchTeam,!i)return null;let a=e.restart?.type;if(a===`throw_in`||a===`corner`||a===`goal_kick`)return null;let o=i===`home`?r:r===1?-1:1,s=t.x??0;if(o===1?s<-1.5:s>1.5)return null;let c=i===`home`?`away`:`home`,l=n.filter(e=>e.team===c);if(l.length<2)return null;let u=[...l].sort((e,t)=>o===1?t.x-e.x:e.x-t.x)[1]?.x??(o===1?b.halfLength:-b.halfLength);return{x:o===1?vr(u,0,b.halfLength):vr(u,-b.halfLength,0),dir:o}}function Cr(e){let{ctx:t,W:n,H:r}=e,i=t.createLinearGradient(0,0,n,r);i.addColorStop(0,`#0a1a14`),i.addColorStop(.45,`#07130f`),i.addColorStop(1,`#040b08`),t.fillStyle=i,t.fillRect(0,0,n,r);let a=t.createRadialGradient(n*.5,r*.42,10,n*.5,r*.42,Math.max(n,r)*.68);a.addColorStop(0,`rgba(74, 148, 108, 0.16)`),a.addColorStop(.55,`rgba(28, 76, 54, 0.07)`),a.addColorStop(1,`rgba(0, 0, 0, 0)`),t.fillStyle=a,t.fillRect(0,0,n,r),t.save(),t.globalAlpha=.028,t.strokeStyle=gr,t.lineWidth=1;for(let e=-r;e<n+r;e+=26)t.beginPath(),t.moveTo(e,0),t.lineTo(e+r,r),t.stroke();t.restore();let o=t.createRadialGradient(n/2,r/2,Math.min(n,r)*.35,n/2,r/2,Math.max(n,r)*.78);o.addColorStop(0,`rgba(0,0,0,0)`),o.addColorStop(1,`rgba(0,0,0,0.5)`),t.fillStyle=o,t.fillRect(0,0,n,r)}function wr(e,t){let{ctx:n}=e,r=e.p,i=e.s,[a,o]=r(-b.halfLength,-b.halfWidth),[s,c]=r(b.halfLength,b.halfWidth),l=s-a,u=c-o;n.save(),n.shadowColor=`rgba(0, 0, 0, 0.62)`,n.shadowBlur=30,n.shadowOffsetY=10,n.fillStyle=`#0b241b`,n.fillRect(a,o,l,u),n.restore();let d=b.length/14;for(let e=0;e<14;e++){let t=-b.halfLength+e*d,[i,a]=r(t,-b.halfWidth),[o,s]=r(t+d+.02,b.halfWidth);n.fillStyle=e%2==0?`#123a2b`:`#0e3124`,n.fillRect(i,a,o-i,s-a)}let f=n.createLinearGradient(a,o,s,c);f.addColorStop(0,`rgba(255, 255, 255, 0.075)`),f.addColorStop(.42,`rgba(255, 255, 255, 0.0)`),f.addColorStop(1,`rgba(0, 0, 0, 0.28)`),n.fillStyle=f,n.fillRect(a,o,l,u);let p=n.createRadialGradient(a+l*.5,o+u*.45,Math.min(l,u)*.1,a+l*.5,o+u*.5,Math.max(l,u)*.68);p.addColorStop(0,`rgba(210, 255, 92, 0.055)`),p.addColorStop(.55,`rgba(210, 255, 92, 0.012)`),p.addColorStop(1,`rgba(0, 0, 0, 0.16)`),n.fillStyle=p,n.fillRect(a,o,l,u),n.save(),n.strokeStyle=`rgba(255, 255, 255, 0.022)`,n.lineWidth=1;for(let e=-b.halfWidth+2;e<b.halfWidth;e+=2.4){let[t,i]=r(-b.halfLength,e),[a]=r(b.halfLength,e);n.beginPath(),n.moveTo(t,i),n.lineTo(a,i),n.stroke()}n.restore(),n.save(),n.beginPath(),n.rect(a,o,l,u),n.clip(),n.strokeStyle=`rgba(242, 239, 228, 0.04)`,n.lineWidth=1;for(let e=-50;e<=50;e+=5){let[t,i]=r(e,-b.halfWidth),[a,o]=r(e,b.halfWidth);n.beginPath(),n.moveTo(t,i),n.lineTo(a,o),n.stroke()}for(let e=-30;e<=30;e+=5){let[t,i]=r(-b.halfLength,e),[a,o]=r(b.halfLength,e);n.beginPath(),n.moveTo(t,i),n.lineTo(a,o),n.stroke()}n.strokeStyle=`rgba(210, 255, 92, 0.14)`,n.setLineDash([3,8]);for(let e of[-17.5,17.5]){let[t,i]=r(e,-b.halfWidth),[a,o]=r(e,b.halfWidth);n.beginPath(),n.moveTo(t,i),n.lineTo(a,o),n.stroke()}n.setLineDash([]);let m=e.offside;if(m){let[e,t]=r(m.dir===1?m.x:-b.halfLength,-b.halfWidth),[i,a]=r(m.dir===1?b.halfLength:m.x,b.halfWidth),o=n.createLinearGradient(e,0,i,0);o.addColorStop(0,`rgba(210, 255, 92, 0.075)`),o.addColorStop(1,`rgba(210, 255, 92, 0.018)`),n.fillStyle=o,n.fillRect(e,t,Math.max(0,i-e),a-t)}n.restore();let h=`rgba(244, 241, 231, 0.86)`,g=vr(i*.24,1.4,2.2),_=(e,t,i,a)=>{let[o,s]=r(e,t),[c,l]=r(i,a);n.beginPath(),n.moveTo(o,s),n.lineTo(c,l),n.stroke()},v=(e,t,i,a)=>{let[o,s]=r(e,t),[c,l]=r(i,a);n.strokeRect(o,s,c-o,l-s)},y=(e,t,a)=>{let[o,s]=r(e,t);n.beginPath(),n.arc(o,s,a*i,0,Math.PI*2),n.stroke()},x=(e,t,a,o,s)=>{let[c,l]=r(e,t);n.beginPath(),n.arc(c,l,a*i,o,s),n.stroke()},S=(e,t,i=2.4)=>{let[a,o]=r(e,t);n.beginPath(),n.arc(a,o,i,0,Math.PI*2),n.fill()};n.save(),n.strokeStyle=h,n.lineWidth=g,n.lineJoin=`round`,n.lineCap=`round`,v(-b.halfLength,-b.halfWidth,b.halfLength,b.halfWidth),_(0,-b.halfWidth,0,b.halfWidth),y(0,0,b.centreCircle),n.fillStyle=h,S(0,0,vr(i*.3,2.2,3.2));let C=b.penaltyAreaWidth/2,w=b.sixYardWidth/2,T=Math.acos((b.penaltyAreaDepth-b.penaltySpot)/b.centreCircle);for(let e of[-1,1]){let t=e*b.halfLength,r=t-e*b.penaltyAreaDepth,a=t-e*b.sixYardDepth;v(Math.min(t,r),-C,Math.max(t,r),C),v(Math.min(t,a),-w,Math.max(t,a),w);let o=t-e*b.penaltySpot;n.fillStyle=h,S(o,0,vr(i*.28,2.2,3)),e===1?x(o,0,b.centreCircle,Math.PI-T,Math.PI+T):x(o,0,b.centreCircle,-T,T)}let E=b.cornerArc;x(-b.halfLength,-b.halfWidth,E,0,Math.PI/2),x(b.halfLength,-b.halfWidth,E,Math.PI/2,Math.PI),x(b.halfLength,b.halfWidth,E,Math.PI,Math.PI*1.5),x(-b.halfLength,b.halfWidth,E,Math.PI*1.5,Math.PI*2),n.restore();let D=b.goalWidth/2,O=b.goalDepth;for(let e of[-1,1]){let t=e*b.halfLength,a=e*(b.halfLength+O),[o,s]=r(Math.min(t,a),-D),[c,l]=r(Math.max(t,a),D),u=c-o,d=l-s;n.fillStyle=`rgba(242, 239, 228, 0.07)`,n.fillRect(o,s,u,d),n.save(),n.beginPath(),n.rect(o,s,u,d),n.clip(),n.strokeStyle=`rgba(242, 239, 228, 0.2)`,n.lineWidth=.8;let f=.42;for(let e=-D;e<=D+.01;e+=f){let[,i]=r(t,e);n.beginPath(),n.moveTo(o,i),n.lineTo(c,i),n.stroke()}for(let i=0;i<=O+.01;i+=f){let[a]=r(t+e*i,0);n.beginPath(),n.moveTo(a,s),n.lineTo(a,l),n.stroke()}n.restore(),n.save(),n.strokeStyle=`rgba(242, 239, 228, 0.62)`,n.lineWidth=1.4,n.beginPath();let[p,m]=r(Math.min(t,a),-D),[h,_]=r(Math.max(t,a),D);n.moveTo(e===1?o:c,m),n.lineTo(e===1?h:p,m),n.lineTo(e===1?h:p,_),n.lineTo(e===1?o:c,_),n.stroke(),n.restore();let[v,y]=r(t,-D),[x,S]=r(t,D);n.save(),n.strokeStyle=`rgba(246, 243, 232, 0.98)`,n.lineWidth=Math.max(2.2,g*1.35),n.lineCap=`round`,n.beginPath(),n.moveTo(v,y),n.lineTo(x,S),n.stroke(),n.fillStyle=`#fbf8ee`;for(let e of[-D,D]){let[a,o]=r(t,e);n.beginPath(),n.arc(a,o,vr(i*.3,2.3,3.3),0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(7, 14, 11, 0.7)`,n.lineWidth=1,n.stroke()}let C=n.createRadialGradient((v+x)/2,(y+S)/2,2,(v+x)/2,(y+S)/2,34);C.addColorStop(0,`rgba(210, 255, 92, 0.16)`),C.addColorStop(1,`rgba(210, 255, 92, 0)`),n.fillStyle=C,n.beginPath(),n.arc((v+x)/2,(y+S)/2,34,0,Math.PI*2),n.fill(),n.restore();for(let t of[-1,1]){let[i,a]=r(e*(b.halfLength+.6),t*(b.halfWidth+.6));n.save(),n.strokeStyle=`rgba(242, 239, 228, 0.8)`,n.lineWidth=1.4,n.beginPath(),n.moveTo(i,a+4),n.lineTo(i,a-6),n.stroke(),n.fillStyle=_r,n.beginPath(),n.moveTo(i,a-6),n.lineTo(i+7,a-3.5),n.lineTo(i,a-1),n.closePath(),n.fill(),n.restore()}}if(m){let[i,a]=r(m.x,-b.halfWidth),[,o]=r(m.x,b.halfWidth);n.save(),n.strokeStyle=`rgba(210, 255, 92, 0.8)`,n.lineWidth=1.7,n.setLineDash([7,6]),n.lineDashOffset=-(t*14%13),n.shadowColor=`rgba(210, 255, 92, 0.35)`,n.shadowBlur=8,n.beginPath(),n.moveTo(i,a),n.lineTo(i,o),n.stroke(),n.restore(),xr(n,vr(i,52,e.W-52),vr(a-10,16,e.H-16),`越位线`,{align:`center`,bg:`rgba(7, 16, 12, 0.82)`,fg:_r,font:`700 9px ${hr}`,padX:6,padY:3,border:`rgba(210, 255, 92, 0.3)`,radius:5})}}function Tr(e,t,n,r,i,a){if(a!==`solid`){if(e.save(),e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.clip(),e.fillStyle=Zn(t.secondary,.72),a===`stripes`)for(let t of[-.52,0,.52])e.fillRect(n+t*i-i*.16,r-i,i*.32,i*2);else if(a===`hoops`)for(let t of[-.55,.45])e.fillRect(n-i,r+t*i-i*.15,i*2,i*.3);else if(a===`sash`)e.save(),e.translate(n,r),e.rotate(-Math.PI/4),e.fillRect(-i*1.5,-i*.42,i*3,i*.34),e.restore();else if(a===`halves`)e.fillRect(n,r-i,i,i*2);else if(a===`check`){let t=i*.55;for(let a=0;a<2;a++)for(let o=0;o<2;o++)(a+o)%2==0&&e.fillRect(n-i+a*t,r-i+o*t,t,t)}e.restore()}}function Er(e,t,n,r,i,a,o,s,c){let{ctx:l}=e,u=l.createRadialGradient(n+1.5,r+o*.62,1,n+1.5,r+o*.62,o*1.25);if(u.addColorStop(0,`rgba(0, 0, 0, 0.45)`),u.addColorStop(1,`rgba(0, 0, 0, 0)`),l.fillStyle=u,l.beginPath(),l.ellipse(n+1.5,r+o*.72,o*1.25,o*.72,0,0,Math.PI*2),l.fill(),s){let e=.5+.5*Math.sin(c*4.2),a=o+13+e*3,s=l.createRadialGradient(n,r,o*.6,n,r,a),u=i.isUser?`210, 255, 92`:`246, 243, 232`;s.addColorStop(0,`rgba(${u}, ${.34+e*.12})`),s.addColorStop(.55,`rgba(${u}, 0.14)`),s.addColorStop(1,`rgba(${u}, 0)`),l.fillStyle=s,l.beginPath(),l.arc(n,r,a,0,Math.PI*2),l.fill(),l.save(),l.strokeStyle=i.isUser?_r:`#f6f3e8`,l.globalAlpha=.62+e*.3,l.lineWidth=1.8,l.beginPath(),l.arc(n,r,o+5.5+e*1.6,0,Math.PI*2),l.stroke(),l.restore();let d=Math.atan2(Math.sin(t.facing),Math.cos(t.facing)),f=n+Math.cos(d)*(o+12),p=r+Math.sin(d)*(o+12);l.save(),l.translate(f,p),l.rotate(d),l.fillStyle=i.isUser?_r:`#f6f3e8`,l.beginPath(),l.moveTo(4.4,0),l.lineTo(-2.6,-3.4),l.lineTo(-1.2,0),l.lineTo(-2.6,3.4),l.closePath(),l.fill(),l.restore()}l.beginPath(),l.arc(n,r,o+2.8,0,Math.PI*2),l.fillStyle=`rgba(4, 9, 7, 0.55)`,l.fill(),l.beginPath(),l.arc(n,r,o+2.4,0,Math.PI*2),l.strokeStyle=i.ring,l.lineWidth=i.isUser?2.3:1.8,l.stroke();let d=t.isGK,f=d?i.gkFill:i.fill,p=d?i.gkInk:i.ink,m=l.createRadialGradient(n-o*.35,r-o*.45,o*.15,n,r,o*1.15);m.addColorStop(0,Zn(`#ffffff`,.28)),m.addColorStop(.35,Zn(f,1)),m.addColorStop(1,Zn(f,1)),l.beginPath(),l.arc(n,r,o,0,Math.PI*2),l.fillStyle=f,l.fill(),d||(l.save(),l.globalAlpha=.9,Tr(l,i,n,r,o,a),l.restore()),l.beginPath(),l.arc(n,r,o,0,Math.PI*2),l.fillStyle=m,l.fill(),l.beginPath(),l.arc(n,r,o,0,Math.PI*2),l.strokeStyle=`rgba(4, 9, 7, 0.62)`,l.lineWidth=1.4,l.stroke(),l.beginPath(),l.arc(n,r,o-1.6,0,Math.PI*2),l.strokeStyle=`rgba(255, 255, 255, 0.14)`,l.lineWidth=1,l.stroke(),l.save(),l.font=`700 ${Math.round(o*1.16)}px ${mr}`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillStyle=p,l.shadowColor=`rgba(0, 0, 0, 0.35)`,l.shadowBlur=2,l.shadowOffsetY=.6,l.fillText(String(t.number),n,r+.8),l.restore()}function Dr(e,t,n,r){let i=[],a=(e,t,n,r)=>{for(let a of i)if(e<a.x+a.w+2&&e+n+2>a.x&&t<a.y+a.h+1&&t+r+1>a.y)return!0;return!1},o=(e,t)=>vr(e,6,Math.max(6,n-t-6)),s=(e,t)=>vr(e,6,Math.max(6,r-t-6));for(let n of t){let t=n.r+6,r=[{x:n.sx-n.w/2,y:n.sy+t},{x:n.sx-n.w/2,y:n.sy-t-n.h},{x:n.sx-n.w/2,y:n.sy+t+n.h+1},{x:n.sx-n.w/2,y:n.sy-t-n.h*2-2},{x:n.sx+n.r+4,y:n.sy-n.h/2},{x:n.sx-n.r-4-n.w,y:n.sy-n.h/2},{x:n.sx+n.r+4,y:n.sy-n.h-2},{x:n.sx-n.r-4-n.w,y:n.sy-n.h-2}],c=null;for(let e of r){let t=o(e.x,n.w),r=s(e.y,n.h);if(!a(t,r,n.w,n.h)){c={x:t,y:r};break}}if(!c){let e=r[0];c={x:o(e.x,n.w),y:s(e.y,n.h)}}i.push({x:c.x,y:c.y,w:n.w,h:n.h});let l=c.x+n.w/2,u=c.y+n.h/2;e.save(),e.font=`${n.carrier?800:n.isUser?700:600} 10px ${hr}`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=3.4,e.strokeStyle=`rgba(4, 10, 7, 0.86)`,e.strokeText(n.text,l,u),e.fillStyle=n.carrier?n.isUser?`#e7ff9e`:`#ffffff`:n.isUser?`rgba(244, 247, 233, 0.97)`:`rgba(232, 234, 224, 0.88)`,e.fillText(n.text,l,u),e.restore()}}function Or(e,t,n){let{ctx:r,s:i}=e,a=t.ball;if(!a)return;let o=e.p,[s,c]=o(a.x,a.y);if(n.length>1)for(let e=0;e<n.length;e++){let t=n[e],[a,s]=o(t.x,t.y),c=s-vr(t.z,0,8)*.72*i,l=e/(n.length-1);r.beginPath(),r.arc(a,c,1.2+l*3.2,0,Math.PI*2),r.fillStyle=`rgba(235, 255, 180, ${.03+l*.22})`,r.fill()}let l=vr(a.z,0,10),u=s+2+l*.85,d=c+2.6+l*1.05,f=6.4+l*1.35,p=.46/(1+l*.42),m=r.createRadialGradient(u,d,.5,u,d,f);m.addColorStop(0,`rgba(0, 0, 0, ${p})`),m.addColorStop(.6,`rgba(0, 0, 0, ${p*.55})`),m.addColorStop(1,`rgba(0, 0, 0, 0)`),r.fillStyle=m,r.beginPath(),r.ellipse(u,d,f,f*.72,0,0,Math.PI*2),r.fill()}function kr(e,t,n){let{ctx:r,s:i}=e,a=t.ball;if(!a)return;let[o,s]=e.p(a.x,a.y),c=vr(a.z,0,8)*.72*i,l=o,u=s-c,d=Math.hypot(a.vx??0,a.vy??0,a.vz??0);if(d>14){let e=Math.min(22,9+d*.35),t=r.createRadialGradient(l,u,1,l,u,e);t.addColorStop(0,`rgba(246, 243, 232, 0.34)`),t.addColorStop(1,`rgba(246, 243, 232, 0)`),r.fillStyle=t,r.beginPath(),r.arc(l,u,e,0,Math.PI*2),r.fill()}let f=5.5+(d>20?.8:.35)*(.5+.5*Math.sin(n*9)),p=r.createRadialGradient(l-f*.35,u-f*.4,f*.2,l,u,f*1.1);p.addColorStop(0,`#ffffff`),p.addColorStop(.6,`#f4f1e6`),p.addColorStop(1,`#c9c4b2`),r.beginPath(),r.arc(l,u,f,0,Math.PI*2),r.fillStyle=p,r.fill(),r.strokeStyle=`rgba(6, 12, 9, 0.82)`,r.lineWidth=1.3,r.stroke(),r.fillStyle=`#1c2b23`,r.beginPath(),r.arc(l,u,f*.25,0,Math.PI*2),r.fill();for(let e=0;e<5;e++){let t=-Math.PI/2+e*Math.PI*2/5;r.beginPath(),r.arc(l+Math.cos(t)*f*.62,u+Math.sin(t)*f*.62,f*.16,0,Math.PI*2),r.fill()}r.beginPath(),r.arc(l-f*.34,u-f*.36,f*.24,0,Math.PI*2),r.fillStyle=`rgba(255, 255, 255, 0.8)`,r.fill()}function Ar(e,t,n){let{ctx:r,W:i,H:a}=e,o=t=>t===`home`?e.palette.home:e.palette.away;r.save(),r.textBaseline=`middle`,r.fillStyle=_r,r.beginPath(),r.arc(18,15,3,0,Math.PI*2),r.fill(),r.font=`600 10.5px ${mr}`,r.fillStyle=`rgba(242, 239, 228, 0.82)`;let s=br(r,`TACTICAL BOARD`,28,15.5,1.7);r.font=`600 9.5px ${hr}`,r.fillStyle=`rgba(148, 164, 154, 0.95)`,r.fillText(`· 2D 战术板`,28+s+8,15.5),r.restore();let c=n===`follow`?`CAM · FOLLOW 跟随`:`CAM · FULL 全场`;xr(r,i-16,15,c,{align:`right`,bg:`rgba(5, 11, 8, 0.66)`,fg:`rgba(242, 239, 228, 0.86)`,font:`600 9.5px ${hr}`,padX:8,padY:4,border:`rgba(235, 241, 225, 0.12)`,dot:_r,radius:999});let l=t.attackDir?.home===-1?-1:1,u=l===1?`away`:`home`,d=l===1?`home`:`away`,f=o(u),p=o(d),m=(e,t,n,i)=>{r.save(),r.translate(e,t),r.scale(n,1),r.fillStyle=i,r.beginPath(),r.moveTo(0,0),r.lineTo(-8,-4),r.lineTo(-8,4),r.closePath(),r.fill(),r.restore()};r.save(),r.font=`700 10px ${hr}`,r.textBaseline=`middle`;let h=a-16;m(17,h,-1,`rgba(242, 239, 228, 0.85)`),xr(r,26,h,`${f.shortName} 进攻`,{bg:`rgba(5, 11, 8, 0.7)`,fg:`rgba(242, 239, 228, 0.9)`,font:`700 10px ${hr}`,padX:7,padY:4,border:`rgba(235, 241, 225, 0.1)`,dot:f.bar,radius:999}),xr(r,i-26,h,`进攻 ${p.shortName}`,{align:`right`,bg:`rgba(5, 11, 8, 0.7)`,fg:`rgba(242, 239, 228, 0.9)`,font:`700 10px ${hr}`,padX:7,padY:4,border:`rgba(235, 241, 225, 0.1)`,dot:p.bar,radius:999}),m(i-17,h,1,`rgba(242, 239, 228, 0.85)`),r.restore()}function jr({getSnapshot:e,homeClub:t,awayClub:n,userSide:r,camera:i,className:a}){let o=(0,F.useRef)(null),s=(0,F.useRef)(null),c=(0,F.useRef)({w:0,h:0,dpr:1}),l=(0,F.useRef)({x:0,y:0,zoom:1}),u=(0,F.useRef)(!1),d=(0,F.useRef)([]),f=(0,F.useRef)(null),p=(0,F.useRef)(0),m=(0,F.useRef)(0),h=(0,F.useMemo)(()=>dr(t,n,r),[t,n,r]),g=(0,F.useRef)(i);g.current=i;let _=(0,F.useRef)(h);_.current=h;let v=(0,F.useRef)(r);v.current=r;let y=(0,F.useRef)(e);y.current=e;let b=(0,F.useRef)({home:t.pattern,away:n.pattern});return b.current={home:t.pattern,away:n.pattern},(0,F.useEffect)(()=>{let e=o.current,t=s.current;if(!e||!t)return;let n=t.getContext(`2d`);if(!n)return;let r=()=>{let n=e.getBoundingClientRect(),r=Math.min(2,Math.max(1,window.devicePixelRatio||1)),i=Math.max(1,Math.round(n.width)),a=Math.max(1,Math.round(n.height));(c.current.w!==i||c.current.h!==a||c.current.dpr!==r)&&(c.current={w:i,h:a,dpr:r},t.width=Math.round(i*r),t.height=Math.round(a*r))};r();let i=new ResizeObserver(r);i.observe(e);let a=0,h=e=>{a=requestAnimationFrame(h);let{w:t,h:r,dpr:i}=c.current;if(t<2||r<2)return;let o=y.current();if(!o)return;let s=Math.min(.1,Math.max(.001,(e-p.current)/1e3||.016));p.current=e;let x=e/1e3,S=_.current,C=g.current,w=o.ball??{x:0,y:0,z:0,vx:0,vy:0,vz:0},T=Math.min(t/116,r/74),E=C===`follow`?pr:1,D=0,O=0;if(C===`follow`){let e=vr((w.vx??0)*.34,-7,7),t=vr((w.vy??0)*.34,-5,5);D=vr((w.x??0)+e,-23.06024096385542,23.06024096385542),O=vr((w.y??0)+t,-14.710843373493976,14.710843373493976)}let k=l.current;if(!u.current)k.x=D,k.y=O,k.zoom=E,u.current=!0;else{let e=1-Math.exp(-s*(C===`follow`?4.6:7)),t=1-Math.exp(-s*6.5);k.x+=(D-k.x)*e,k.y+=(O-k.y)*e,k.zoom+=(E-k.zoom)*t}let A=t/2,j=r/2+2,M=T*k.zoom,N=(e,t)=>[A+(e-k.x)*M,j+(t-k.y)*M],P={ctx:n,W:t,H:r,cam:k,s:M,p:N,palette:S,userSide:v.current,offside:Sr(o),t:x},ee=d.current,te=f.current,ne=Math.hypot(w.vx??0,w.vy??0,w.vz??0);(!te||Math.hypot(w.x-te.x,w.y-te.y,w.z-te.z)>.12)&&(ne>5||ee.length>0)?(e-m.current>12||ee.length===0)&&(ee.push({x:w.x,y:w.y,z:w.z}),m.current=e,ee.length>15&&ee.shift()):ee.length>0&&ne<3&&ee.shift(),f.current={x:w.x,y:w.y,z:w.z},n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,t,r),Cr(P),wr(P,x);let re=o.players??[],ie=v.current,F=o.ball?.ownerId??null,ae=[];for(let e of re){let[n,i]=N(e.x,e.y);if(n<-40||n>t+40||i<-40||i>r+40)continue;let a=e.team===`home`?S.home:S.away,o=e.team===`home`?b.current.home:b.current.away;ae.push({p:e,sx:n,sy:i,kit:a,pattern:o})}ae.sort((e,t)=>Number(e.p.id===F)-Number(t.p.id===F));let I=vr(M*1.42,9.4,14.2);Or(P,o,ee);for(let e of ae)Er(P,e.p,e.sx,e.sy,e.kit,e.pattern,I,e.p.id===F,x);let L=[...ae].sort((e,t)=>{let n=e.p.id===F?0:1,r=t.p.id===F?0:1;return n===r?(e.p.team===ie?0:1)-(t.p.team===ie?0:1):n-r}),R=[],oe=vr(I*.86,9.2,11);n.save();for(let e of L){let t=(e.p.shortName||e.p.name||``).trim()||`#${e.p.number}`,r=t.length>5?t.slice(0,5):t;n.font=`${e.p.id===F?800:e.p.team===ie?700:600} ${oe}px ${hr}`;let i=n.measureText(r).width;R.push({sx:e.sx,sy:e.sy,text:r,w:i+6,h:oe+6,r:I,isUser:e.p.team===ie,carrier:e.p.id===F})}n.restore(),Dr(n,R,t,r),kr(P,o,x),Ar(P,o,C)};return a=requestAnimationFrame(h),()=>{cancelAnimationFrame(a),i.disconnect()}},[]),(0,G.jsx)(`div`,{ref:o,className:`m2d ${a??``}`.trim(),"data-camera":i,children:(0,G.jsx)(`canvas`,{ref:s,className:`m2d__canvas`,role:`img`,"aria-label":`2D 战术板：实时球员与皮球位置`})})}var Mr=1e3,Nr=1001,Pr=1002,Fr=1003,Ir=1004,Lr=1005,Rr=1006,zr=1007,Br=1008,Vr=1009,Hr=1010,Ur=1011,Wr=1012,Gr=1013,Kr=1014,qr=1015,Jr=1016,Yr=1017,Xr=1018,Zr=1020,Qr=35902,$r=35899,ei=1021,ti=1022,ni=1023,ri=1026,ii=1027,ai=1028,oi=1029,si=1030,ci=1031,li=1033,ui=33776,di=33777,fi=33778,pi=33779,mi=35840,hi=35841,gi=35842,_i=35843,vi=36196,yi=37492,bi=37496,xi=37488,Si=37489,Ci=37490,wi=37491,Ti=37808,Ei=37809,Di=37810,Oi=37811,ki=37812,Ai=37813,ji=37814,Mi=37815,Ni=37816,Pi=37817,Fi=37818,Ii=37819,Li=37820,Ri=37821,zi=36492,Bi=36494,Vi=36495,Hi=36283,Ui=36284,Wi=36285,Gi=36286,Ki=2300,qi=2301,Ji=2302,Yi=2303,Xi=2400,Zi=2401,Qi=2402,$i=3200,ea=`srgb`,ta=`srgb-linear`,na=`linear`,ra=`srgb`,ia=7680,aa=35044,oa=2e3;function sa(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ca(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function la(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ua(){let e=la(`canvas`);return e.style.display=`block`,e}var da={};function fa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pa(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=pa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function q(...e){e=pa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ma(...e){let t=e.join(` `);t in da||(da[t]=!0,K(...e))}function ha(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ga={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_a=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},va=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ya=1234567,ba=Math.PI/180,xa=180/Math.PI;function Sa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(va[e&255]+va[e>>8&255]+va[e>>16&255]+va[e>>24&255]+`-`+va[t&255]+va[t>>8&255]+`-`+va[t>>16&15|64]+va[t>>24&255]+`-`+va[n&63|128]+va[n>>8&255]+`-`+va[n>>16&255]+va[n>>24&255]+va[r&255]+va[r>>8&255]+va[r>>16&255]+va[r>>24&255]).toLowerCase()}function Ca(e,t,n){return Math.max(t,Math.min(n,e))}function wa(e,t){return(e%t+t)%t}function Ta(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Ea(e,t,n){return e===t?0:(n-e)/(t-e)}function Da(e,t,n){return(1-n)*e+n*t}function Oa(e,t,n,r){return Da(e,t,1-Math.exp(-n*r))}function ka(e,t=1){return t-Math.abs(wa(e,t*2)-t)}function Aa(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ja(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ma(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Na(e,t){return e+Math.random()*(t-e)}function Pa(e){return e*(.5-Math.random())}function Fa(e){e!==void 0&&(ya=e);let t=ya+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ia(e){return e*ba}function La(e){return e*xa}function Ra(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function za(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ba(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Va(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:K(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ha(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ua(e,t){if(t.constructor===Float32Array)return e;let n=Ha(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Wa(e,t){if(t.constructor===Float32Array)return e;let n=Ha(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ga={DEG2RAD:ba,RAD2DEG:xa,generateUUID:Sa,clamp:Ca,euclideanModulo:wa,mapLinear:Ta,inverseLerp:Ea,lerp:Da,damp:Oa,pingpong:ka,smoothstep:Aa,smootherstep:ja,randInt:Ma,randFloat:Na,randFloatSpread:Pa,seededRandom:Fa,degToRad:Ia,radToDeg:La,isPowerOfTwo:Ra,ceilPowerOfTwo:za,floorPowerOfTwo:Ba,setQuaternionFromProperEuler:Va,normalize:Wa,denormalize:Ua},Ka=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ca(this.x,e.x,t.x),this.y=Ca(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ca(this.x,e,t),this.y=Ca(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ca(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qa=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ca(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ya.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ya.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ca(this.x,e.x,t.x),this.y=Ca(this.y,e.y,t.y),this.z=Ca(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ca(this.x,e,t),this.y=Ca(this.y,e,t),this.z=Ca(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ca(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new J,Ya=new qa,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ma(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return ma(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return ma(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new Y,Za=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qa=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $a(){let e={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=to(e.r),e.g=to(e.g),e.b=to(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=no(e.r),e.g=no(e.g),e.b=no(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?na:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ta]:{primaries:t,whitePoint:r,transfer:na,toXYZ:Za,fromXYZ:Qa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ea},outputColorSpaceConfig:{drawingBufferColorSpace:ea}},[ea]:{primaries:t,whitePoint:r,transfer:ra,toXYZ:Za,fromXYZ:Qa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ea}}}),e}var eo=$a();function to(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function no(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ro,io=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ro===void 0&&(ro=la(`canvas`)),ro.width=e.width,ro.height=e.height;let t=ro.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ro}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=la(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=to(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(to(t[e]/255)*255):t[e]=to(t[e]);return{data:t,width:e.width,height:e.height}}return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ao=0,oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=Sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(so(r[t].image)):e.push(so(r[t]))}else e=so(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function so(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?io.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var co=0,lo=new J,uo=class e extends _a{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Nr,i=Nr,a=Rr,o=Br,s=ni,c=Vr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=Sa(),this.name=``,this.source=new oo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Ka(0,0),this.repeat=new Ka(1,1),this.center=new Ka(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lo).x}get height(){return this.source.getSize(lo).y}get depth(){return this.source.getSize(lo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x-=Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y-=Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};uo.DEFAULT_IMAGE=null,uo.DEFAULT_MAPPING=300,uo.DEFAULT_ANISOTROPY=1;var fo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ca(this.x,e.x,t.x),this.y=Ca(this.y,e.y,t.y),this.z=Ca(this.z,e.z,t.z),this.w=Ca(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ca(this.x,e,t),this.y=Ca(this.y,e,t),this.z=Ca(this.z,e,t),this.w=Ca(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ca(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends _a{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fo(0,0,e,t),this.scissorTest=!1,this.viewport=new fo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new uo({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=class extends po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ho=class extends uo{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Fr,this.minFilter=Fr,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},go=class extends uo{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Fr,this.minFilter=Fr,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_o=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vo.setFromMatrixColumn(e,0).length(),i=1/vo.setFromMatrixColumn(e,1).length(),a=1/vo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bo,e,xo)}lookAt(e,t,n){let r=this.elements;return wo.subVectors(e,t),wo.lengthSq()===0&&(wo.z=1),wo.normalize(),So.crossVectors(n,wo),So.lengthSq()===0&&(Math.abs(n.z)===1?wo.x+=1e-4:wo.z+=1e-4,wo.normalize(),So.crossVectors(n,wo)),So.normalize(),Co.crossVectors(wo,So),r[0]=So.x,r[4]=Co.x,r[8]=wo.x,r[1]=So.y,r[5]=Co.y,r[9]=wo.y,r[2]=So.z,r[6]=Co.z,r[10]=wo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vo.set(r[0],r[1],r[2]).length(),o=vo.set(r[4],r[5],r[6]).length(),s=vo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yo.copy(this);let c=1/a,l=1/o,u=1/s;return yo.elements[0]*=c,yo.elements[1]*=c,yo.elements[2]*=c,yo.elements[4]*=l,yo.elements[5]*=l,yo.elements[6]*=l,yo.elements[8]*=u,yo.elements[9]*=u,yo.elements[10]*=u,t.setFromRotationMatrix(yo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=oa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=oa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vo=new J,yo=new _o,bo=new J(0,0,0),xo=new J(1,1,1),So=new J,Co=new J,wo=new J,To=new _o,Eo=new qa,Do=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ca(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ca(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ca(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ca(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ca(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ca(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return To.makeRotationFromQuaternion(e),this.setFromRotationMatrix(To,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eo.setFromEuler(this),this.setFromQuaternion(Eo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Do.DEFAULT_ORDER=`XYZ`;var Oo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ko=0,Ao=new J,jo=new qa,Mo=new _o,No=new J,Po=new J,Fo=new J,Io=new qa,Lo=new J(1,0,0),Ro=new J(0,1,0),zo=new J(0,0,1),Bo={type:`added`},Vo={type:`removed`},Ho={type:`childadded`,child:null},Uo={type:`childremoved`,child:null},Wo=class e extends _a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ko++}),this.uuid=Sa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new Do,r=new qa,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _o},normalMatrix:{value:new Y}}),this.matrix=new _o,this.matrixWorld=new _o,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jo.setFromAxisAngle(e,t),this.quaternion.multiply(jo),this}rotateOnWorldAxis(e,t){return jo.setFromAxisAngle(e,t),this.quaternion.premultiply(jo),this}rotateX(e){return this.rotateOnAxis(Lo,e)}rotateY(e){return this.rotateOnAxis(Ro,e)}rotateZ(e){return this.rotateOnAxis(zo,e)}translateOnAxis(e,t){return Ao.copy(e).applyQuaternion(this.quaternion),this.position.add(Ao.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lo,e)}translateY(e){return this.translateOnAxis(Ro,e)}translateZ(e){return this.translateOnAxis(zo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mo.lookAt(Po,No,this.up):Mo.lookAt(No,Po,this.up),this.quaternion.setFromRotationMatrix(Mo),r&&(Mo.extractRotation(r.matrixWorld),jo.setFromRotationMatrix(Mo),this.quaternion.premultiply(jo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(q(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bo),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null):q(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vo),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mo.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bo),Ho.child=e,this.dispatchEvent(Ho),Ho.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,Fo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,Io,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Wo.DEFAULT_UP=new J(0,1,0),Wo.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Go=class extends Wo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ko={type:`move`},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Go,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Go,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Go,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ko)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Go;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Yo={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Zo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Qo=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ea){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,eo.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=eo.workingColorSpace){return this.r=e,this.g=t,this.b=n,eo.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=eo.workingColorSpace){if(e=wa(e,1),t=Ca(t,0,1),n=Ca(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Zo(i,r,e+1/3),this.g=Zo(i,r,e),this.b=Zo(i,r,e-1/3)}return eo.colorSpaceToWorking(this,r),this}setStyle(e,t=ea){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ea){let n=Jo[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ea){return eo.workingToColorSpace($o.copy(this),e),Math.round(Ca($o.r*255,0,255))*65536+Math.round(Ca($o.g*255,0,255))*256+Math.round(Ca($o.b*255,0,255))}getHexString(e=ea){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=eo.workingColorSpace){eo.workingToColorSpace($o.copy(this),t);let n=$o.r,r=$o.g,i=$o.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=eo.workingColorSpace){return eo.workingToColorSpace($o.copy(this),t),e.r=$o.r,e.g=$o.g,e.b=$o.b,e}getStyle(e=ea){eo.workingToColorSpace($o.copy(this),e);let t=$o.r,n=$o.g,r=$o.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Yo),this.setHSL(Yo.h+e,Yo.s+t,Yo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yo),e.getHSL(Xo);let n=Da(Yo.h,Xo.h,t),r=Da(Yo.s,Xo.s,t),i=Da(Yo.l,Xo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$o=new Qo;Qo.NAMES=Jo;var es=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Qo(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ts=class extends Wo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Do,this.environmentIntensity=1,this.environmentRotation=new Do,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ns=new J,rs=new J,is=new J,as=new J,os=new J,ss=new J,cs=new J,ls=new J,us=new J,ds=new J,fs=new fo,ps=new fo,ms=new fo,hs=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ns.subVectors(e,t),r.cross(ns);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ns.subVectors(r,t),rs.subVectors(n,t),is.subVectors(e,t);let a=ns.dot(ns),o=ns.dot(rs),s=ns.dot(is),c=rs.dot(rs),l=rs.dot(is),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,as)!==null&&as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,as)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,as.x),s.addScaledVector(a,as.y),s.addScaledVector(o,as.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fs.setScalar(0),ps.setScalar(0),ms.setScalar(0),fs.fromBufferAttribute(e,t),ps.fromBufferAttribute(e,n),ms.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fs,i.x),a.addScaledVector(ps,i.y),a.addScaledVector(ms,i.z),a}static isFrontFacing(e,t,n,r){return ns.subVectors(n,t),rs.subVectors(e,t),ns.cross(rs).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ns.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),ns.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;os.subVectors(r,n),ss.subVectors(i,n),ls.subVectors(e,n);let s=os.dot(ls),c=ss.dot(ls);if(s<=0&&c<=0)return t.copy(n);us.subVectors(e,r);let l=os.dot(us),u=ss.dot(us);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(os,a);ds.subVectors(e,i);let f=os.dot(ds),p=ss.dot(ds);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ss,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return cs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(cs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(os,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gs=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vs):vs.fromBufferAttribute(r,t),vs.applyMatrix4(e.matrixWorld),this.expandByPoint(vs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vs),vs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Ds.subVectors(this.max,Es),bs.subVectors(e.a,Es),xs.subVectors(e.b,Es),Ss.subVectors(e.c,Es),Cs.subVectors(xs,bs),ws.subVectors(Ss,xs),Ts.subVectors(bs,Ss);let t=[0,-Cs.z,Cs.y,0,-ws.z,ws.y,0,-Ts.z,Ts.y,Cs.z,0,-Cs.x,ws.z,0,-ws.x,Ts.z,0,-Ts.x,-Cs.y,Cs.x,0,-ws.y,ws.x,0,-Ts.y,Ts.x,0];return!As(t,bs,xs,Ss,Ds)||(t=[1,0,0,0,1,0,0,0,1],!As(t,bs,xs,Ss,Ds))?!1:(Os.crossVectors(Cs,ws),t=[Os.x,Os.y,Os.z],As(t,bs,xs,Ss,Ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new J,new J,new J,new J,new J,new J,new J,new J],vs=new J,ys=new gs,bs=new J,xs=new J,Ss=new J,Cs=new J,ws=new J,Ts=new J,Es=new J,Ds=new J,Os=new J,ks=new J;function As(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ks.fromArray(e,a);let o=i.x*Math.abs(ks.x)+i.y*Math.abs(ks.y)+i.z*Math.abs(ks.z),s=t.dot(ks),c=n.dot(ks),l=r.dot(ks);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var js=new J,Ms=new Ka,Ns=0,Ps=class extends _a{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ns++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=aa,this.updateRanges=[],this.gpuType=qr,this.version=0,this._normalizationScale=e===void 0?void 0:Ha(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ms.fromBufferAttribute(this,t),Ms.applyMatrix3(e),this.setXY(t,Ms.x,Ms.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.applyMatrix3(e),this.setXYZ(t,js.x,js.y,js.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.applyMatrix4(e),this.setXYZ(t,js.x,js.y,js.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.applyNormalMatrix(e),this.setXYZ(t,js.x,js.y,js.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)js.fromBufferAttribute(this,t),js.transformDirection(e),this.setXYZ(t,js.x,js.y,js.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ua(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Wa(e,this.array):Math.round(e*t)}},Fs=class extends Ps{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Is=class extends Ps{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ls=class extends Ps{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rs=new gs,zs=new J,Bs=new J,Vs=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Rs.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(zs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Bs)),this.expandByPoint(zs.copy(e.center).sub(Bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hs=0,Us=new _o,Ws=new Wo,Gs=new J,Ks=new gs,qs=new gs,Js=new J,Ys=class e extends _a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hs++}),this.uuid=Sa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(sa(e)?Is:Fs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Us.makeRotationFromQuaternion(e),this.applyMatrix4(Us),this}rotateX(e){return Us.makeRotationX(e),this.applyMatrix4(Us),this}rotateY(e){return Us.makeRotationY(e),this.applyMatrix4(Us),this}rotateZ(e){return Us.makeRotationZ(e),this.applyMatrix4(Us),this}translate(e,t,n){return Us.makeTranslation(e,t,n),this.applyMatrix4(Us),this}scale(e,t,n){return Us.makeScale(e,t,n),this.applyMatrix4(Us),this}lookAt(e){return Ws.lookAt(e),Ws.updateMatrix(),this.applyMatrix4(Ws.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ls(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ks.setFromBufferAttribute(n),this.morphTargetsRelative?(Js.addVectors(this.boundingBox.min,Ks.min),this.boundingBox.expandByPoint(Js),Js.addVectors(this.boundingBox.max,Ks.max),this.boundingBox.expandByPoint(Js)):(this.boundingBox.expandByPoint(Ks.min),this.boundingBox.expandByPoint(Ks.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(Ks.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qs.setFromBufferAttribute(n),this.morphTargetsRelative?(Js.addVectors(Ks.min,qs.min),Ks.expandByPoint(Js),Js.addVectors(Ks.max,qs.max),Ks.expandByPoint(Js)):(Ks.expandByPoint(qs.min),Ks.expandByPoint(qs.max))}Ks.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Js.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Js));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Js.fromBufferAttribute(a,t),o&&(Gs.fromBufferAttribute(e,t),Js.add(Gs)),r=Math.max(r,n.distanceToSquared(Js))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&q(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ps(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new Ka,p=new Ka,m=new Ka,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ps(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Js.fromBufferAttribute(e,t),Js.normalize(),e.setXYZ(t,Js.x,Js.y,Js.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ps(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=aa,this.updateRanges=[],this.version=0,this.uuid=Sa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Sa()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Qs=new J,$s=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ha(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qs.fromBufferAttribute(this,t),Qs.applyMatrix4(e),this.setXYZ(t,Qs.x,Qs.y,Qs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qs.fromBufferAttribute(this,t),Qs.applyNormalMatrix(e),this.setXYZ(t,Qs.x,Qs.y,Qs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qs.fromBufferAttribute(this,t),Qs.transformDirection(e),this.setXYZ(t,Qs.x,Qs.y,Qs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){fa(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ps(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fa(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ua(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Wa(e,this.data.array):Math.round(e*t)}},ec=new J,tc=new J,nc=new Y,rc=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ec.subVectors(n,t).cross(tc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ec),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nc.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ic=0,ac=class extends _a{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=Sa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qo(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qo().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Ka().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ka().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},oc=class extends ac{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Qo(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sc,cc=new J,lc=new J,uc=new J,dc=new Ka,fc=new Ka,pc=new _o,mc=new J,hc=new J,gc=new J,_c=new Ka,vc=new Ka,yc=new Ka,bc=class extends Wo{constructor(e=new oc){if(super(),this.isSprite=!0,this.type=`Sprite`,sc===void 0){sc=new Ys;let e=new Xs(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);sc.setIndex([0,1,2,0,2,3]),sc.setAttribute(`position`,new $s(e,3,0,!1)),sc.setAttribute(`uv`,new $s(e,2,3,!1))}this.geometry=sc,this.material=e,this.center=new Ka(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&q(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),lc.setFromMatrixScale(this.matrixWorld),pc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),uc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lc.multiplyScalar(-uc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;xc(mc.set(-.5,-.5,0),uc,a,lc,r,i),xc(hc.set(.5,-.5,0),uc,a,lc,r,i),xc(gc.set(.5,.5,0),uc,a,lc,r,i),_c.set(0,0),vc.set(1,0),yc.set(1,1);let o=e.ray.intersectTriangle(mc,hc,gc,!1,cc);if(o===null&&(xc(hc.set(-.5,.5,0),uc,a,lc,r,i),vc.set(0,1),o=e.ray.intersectTriangle(mc,gc,hc,!1,cc),o===null))return;let s=e.ray.origin.distanceTo(cc);s<e.near||s>e.far||t.push({distance:s,point:cc.clone(),uv:hs.getInterpolation(cc,mc,hc,gc,_c,vc,yc,new Ka),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xc(e,t,n,r,i,a){dc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?fc.copy(dc):(fc.x=a*dc.x-i*dc.y,fc.y=i*dc.x+a*dc.y),e.copy(t),e.x+=fc.x,e.y+=fc.y,e.applyMatrix4(pc)}var Sc=new J,Cc=new J,wc=new J,Tc=new J,Ec=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sc.copy(this.origin).addScaledVector(this.direction,t),Sc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cc.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),Tc.copy(this.origin).sub(Cc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wc),o=Tc.dot(this.direction),s=-Tc.dot(wc),c=Tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cc).addScaledVector(wc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Sc.subVectors(e.center,this.origin);let n=Sc.dot(this.direction),r=Sc.dot(Sc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,F=k-ee*A,ae=j-P*N,I=M-ee*N,L=ae*F-I*ie,R=ne*I-re*ae,oe=ie*re-F*ne;if(r){if(L<0||R<0||oe<0)return null}else if((L<0||R<0||oe<0)&&(L>0||R>0||oe>0))return null;let se=L+R+oe;if(se===0)return null;let ce=te*(L*D+R*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dc=class extends ac{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Qo(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Do,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oc=new _o,kc=new Ec,Ac=new Vs,jc=new J,Mc=new J,Nc=new J,Pc=new J,Fc=new J,Ic=new J,Lc=new J,Rc=new J,X=class extends Wo{constructor(e=new Ys,t=new Dc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ic.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Fc.fromBufferAttribute(s,e),a?Ic.addScaledVector(Fc,r):Ic.addScaledVector(Fc.sub(t),r))}t.add(Ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(i),kc.copy(e.ray).recast(e.near),Ac.containsPoint(kc.origin)===!1&&(kc.intersectSphere(Ac,jc)===null||kc.origin.distanceToSquared(jc)>(e.far-e.near)**2)||(Oc.copy(i).invert(),kc.copy(e.ray).applyMatrix4(Oc),(n.boundingBox===null||kc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,kc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Bc(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Bc(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Bc(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Bc(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function zc(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Rc.copy(s),Rc.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Rc);return l<n.near||l>n.far?null:{distance:l,point:Rc.clone(),object:e}}function Bc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Mc),e.getVertexPosition(c,Nc),e.getVertexPosition(l,Pc);let u=zc(e,t,n,r,Mc,Nc,Pc,Lc);if(u){let e=new J;hs.getBarycoord(Lc,Mc,Nc,Pc,e),i&&(u.uv=hs.getInterpolatedAttribute(i,s,c,l,e,new Ka)),a&&(u.uv1=hs.getInterpolatedAttribute(a,s,c,l,e,new Ka)),o&&(u.normal=hs.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};hs.getNormal(Mc,Nc,Pc,t.normal),u.face=t,u.barycoord=e}return u}var Vc=class extends uo{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Fr,l=Fr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hc=new Vs,Uc=new Ka(.5,.5),Wc=new J,Gc=class{constructor(e=new rc,t=new rc,n=new rc,r=new rc,i=new rc,a=new rc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hc)}intersectsSprite(e){return Hc.center.set(0,0,0),Hc.radius=.7071067811865476+Uc.distanceTo(e.center),Hc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wc.x=r.normal.x>0?e.max.x:e.min.x,Wc.y=r.normal.y>0?e.max.y:e.min.y,Wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kc=new _o,qc=class e{constructor(){this.coordinateSystem=oa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Gc),n[e].setFromProjectionMatrix(Kc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Gc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Jc=class extends uo{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yc=class extends uo{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xc=class extends uo{constructor(e,t,n=Kr,r,i,a,o=Fr,s=Fr,c,l=ri,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zc=class extends Xc{constructor(e,t=Kr,n=301,r,i,a=Fr,o=Fr,s,c=ri){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qc=class extends uo{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$c=class e extends Ys{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ls(c,3)),this.setAttribute(`normal`,new Ls(l,3)),this.setAttribute(`uv`,new Ls(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},el=class e extends Ys{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new J,g=new J;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Ls(o,3)),this.setAttribute(`normal`,new Ls(s,3)),this.setAttribute(`uv`,new Ls(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},tl=class e extends Ys{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ls(u,3)),this.setAttribute(`normal`,new Ls(d,3)),this.setAttribute(`uv`,new Ls(f,2));function _(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Ka,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nl=class e extends Ys{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ls(p,3)),this.setAttribute(`normal`,new Ls(m,3)),this.setAttribute(`uv`,new Ls(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},rl=class e extends Ys{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ls(p,3)),this.setAttribute(`normal`,new Ls(m,3)),this.setAttribute(`uv`,new Ls(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function il(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ol(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ol(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function al(e){let t={};for(let n=0;n<e.length;n++){let r=il(e[n]);for(let e in r)t[e]=r[e]}return t}function ol(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sl(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:eo.workingColorSpace}var ll={clone:il,merge:al},ul=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fl=class extends ac{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ul,this.fragmentShader=dl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=il(e.uniforms),this.uniformsGroups=sl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Qo().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Ka().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _o().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends fl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ml=class extends ac{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Qo(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qo(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ka(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Do,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends ac{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=$i,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends ac{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _l(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bl=class extends yl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xi,endingEnd:Xi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zi:i=e,o=2*t-n;break;case Qi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Zi:a=e,s=2*n-t;break;case Qi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends yl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=El(n,t,g,y,r);i[p]=wl(x,o,_,b,m)}return i}};function wl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function El(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Dl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vl(e.settings)&&(n.settings={inTangents:_l(e.settings.inTangents,Array),outTangents:_l(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ki:t=this.InterpolantFactoryMethodDiscrete;break;case qi:t=this.InterpolantFactoryMethodLinear;break;case Ji:t=this.InterpolantFactoryMethodSmooth;break;case Yi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ki;case this.InterpolantFactoryMethodLinear:return qi;case this.InterpolantFactoryMethodSmooth:return Ji;case this.InterpolantFactoryMethodBezier:return Yi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vl(this.settings)&&(Ol(this.settings.inTangents,e),Ol(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vl(this.settings)&&(kl(this.settings.inTangents,e),kl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(q(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(q(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){q(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){q(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ca(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){q(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ji,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ol(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function kl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Dl.prototype.ValueTypeName=``,Dl.prototype.TimeBufferType=Float32Array,Dl.prototype.ValueBufferType=Float32Array,Dl.prototype.DefaultInterpolation=qi;var Al=class extends Dl{constructor(e,t,n){super(e,t,n)}};Al.prototype.ValueTypeName=`bool`,Al.prototype.ValueBufferType=Array,Al.prototype.DefaultInterpolation=Ki,Al.prototype.InterpolantFactoryMethodLinear=void 0,Al.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}};jl.prototype.ValueTypeName=`color`;var Ml=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}};Ml.prototype.ValueTypeName=`number`;var Nl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)qa.slerpFlat(i,0,a,c-o,a,c,s);return i}},Pl=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Pl.prototype.ValueTypeName=`quaternion`,Pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Dl{constructor(e,t,n){super(e,t,n)}};Fl.prototype.ValueTypeName=`string`,Fl.prototype.ValueBufferType=Array,Fl.prototype.DefaultInterpolation=Ki,Fl.prototype.InterpolantFactoryMethodLinear=void 0,Fl.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}};Il.prototype.ValueTypeName=`vector`;var Ll=class extends Wo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Qo(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rl=class extends Ll{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Wo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qo(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zl=new _o,Bl=new J,Vl=new J,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ka(512,512),this.mapType=Vr,this.map=null,this.mapPass=null,this.matrix=new _o,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gc,this._frameExtents=new Ka(1,1),this._viewportCount=1,this._viewports=[new fo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bl),Vl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ul=new J,Wl=new qa,Gl=new J,Kl=class extends Wo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _o,this.projectionMatrix=new _o,this.projectionMatrixInverse=new _o,this.coordinateSystem=oa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Wl,Gl),Gl.x===1&&Gl.y===1&&Gl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Wl,Gl.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ul,Wl,Gl),Gl.x===1&&Gl.y===1&&Gl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Wl,Gl.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ql=new J,Jl=new Ka,Yl=new Ka,Xl=class extends Kl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ql.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ql.x,ql.y).multiplyScalar(-e/ql.z),ql.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ql.x,ql.y).multiplyScalar(-e/ql.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,Yl),t.subVectors(Yl,Jl)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ba*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zl=class extends Kl{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ql=class extends Hl{constructor(){super(new Zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$l=class extends Ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Wo.DEFAULT_UP),this.updateMatrix(),this.target=new Wo,this.shadow=new Ql}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},eu=class extends Ll{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},tu=-90,nu=1,ru=class extends Wo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xl(tu,nu,e,t);r.layers=this.layers,this.add(r);let i=new Xl(tu,nu,e,t);i.layers=this.layers,this.add(i);let a=new Xl(tu,nu,e,t);a.layers=this.layers,this.add(a);let o=new Xl(tu,nu,e,t);o.layers=this.layers,this.add(o);let s=new Xl(tu,nu,e,t);s.layers=this.layers,this.add(s);let c=new Xl(tu,nu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},iu=class extends Xl{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},au=`\\[\\]\\.:\\/`,ou=RegExp(`[\\[\\]\\.:\\/]`,`g`),su=`[^\\[\\]\\.:\\/]`,cu=`[^`+au.replace(`\\.`,``)+`]`,lu=`((?:WC+[\\/:])*)`.replace(`WC`,su),uu=`(WCOD+)?`.replace(`WCOD`,cu),du=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,su),fu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,su),pu=RegExp(`^`+lu+uu+du+fu+`$`),mu=[`material`,`materials`,`bones`,`map`],hu=class{constructor(e,t,n){let r=n||gu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ou,``)}static parseTrackName(e){let t=pu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){q(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){q(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){q(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){q(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){q(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){q(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gu.Composite=hu,gu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gu.prototype.GetterByBindingType=[gu.prototype._getValue_direct,gu.prototype._getValue_array,gu.prototype._getValue_arrayElement,gu.prototype._getValue_toArray],gu.prototype.SetterByBindingTypeAndVersioning=[[gu.prototype._setValue_direct,gu.prototype._setValue_direct_setNeedsUpdate,gu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_array,gu.prototype._setValue_array_setNeedsUpdate,gu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_arrayElement,gu.prototype._setValue_arrayElement_setNeedsUpdate,gu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gu.prototype._setValue_fromArray,gu.prototype._setValue_fromArray_setNeedsUpdate,gu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function _u(e,t,n,r){let i=vu(r);switch(n){case ei:return e*t;case ai:case oi:return e*t/i.components*i.byteLength;case si:case ci:return e*t*2/i.components*i.byteLength;case ti:return e*t*3/i.components*i.byteLength;case ni:case li:return e*t*4/i.components*i.byteLength;case ui:case di:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fi:case pi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hi:case _i:return Math.max(e,16)*Math.max(t,8)/4;case mi:case gi:return Math.max(e,8)*Math.max(t,8)/2;case vi:case yi:case xi:case Si:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bi:case Ci:case wi:case Ti:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ei:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Di:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Oi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ki:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ai:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ji:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Mi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ni:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Pi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Fi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ii:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Li:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ri:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case zi:case Bi:case Vi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Hi:case Ui:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Wi:case Gi:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vu(e){switch(e){case Vr:case Hr:return{byteLength:1,components:1};case Wr:case Ur:case Jr:return{byteLength:2,components:1};case Yr:case Xr:return{byteLength:2,components:4};case Kr:case Gr:case qr:return{byteLength:4,components:1};case Qr:case $r:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function yu(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var xu={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new Qo(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new Ka(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qo(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qo(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new Qo(0xffffff)},opacity:{value:1},center:{value:new Ka(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},Su={basic:{uniforms:al([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:xu.meshbasic_vert,fragmentShader:xu.meshbasic_frag},lambert:{uniforms:al([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Qo(0)},envMapIntensity:{value:1}}]),vertexShader:xu.meshlambert_vert,fragmentShader:xu.meshlambert_frag},phong:{uniforms:al([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Qo(0)},specular:{value:new Qo(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xu.meshphong_vert,fragmentShader:xu.meshphong_frag},standard:{uniforms:al([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Qo(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xu.meshphysical_vert,fragmentShader:xu.meshphysical_frag},toon:{uniforms:al([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Qo(0)}}]),vertexShader:xu.meshtoon_vert,fragmentShader:xu.meshtoon_frag},matcap:{uniforms:al([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:xu.meshmatcap_vert,fragmentShader:xu.meshmatcap_frag},points:{uniforms:al([Z.points,Z.fog]),vertexShader:xu.points_vert,fragmentShader:xu.points_frag},dashed:{uniforms:al([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xu.linedashed_vert,fragmentShader:xu.linedashed_frag},depth:{uniforms:al([Z.common,Z.displacementmap]),vertexShader:xu.depth_vert,fragmentShader:xu.depth_frag},normal:{uniforms:al([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:xu.meshnormal_vert,fragmentShader:xu.meshnormal_frag},sprite:{uniforms:al([Z.sprite,Z.fog]),vertexShader:xu.sprite_vert,fragmentShader:xu.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xu.background_vert,fragmentShader:xu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:xu.backgroundCube_vert,fragmentShader:xu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xu.cube_vert,fragmentShader:xu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xu.equirect_vert,fragmentShader:xu.equirect_frag},distance:{uniforms:al([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xu.distance_vert,fragmentShader:xu.distance_frag},shadow:{uniforms:al([Z.lights,Z.fog,{color:{value:new Qo(0)},opacity:{value:1}}]),vertexShader:xu.shadow_vert,fragmentShader:xu.shadow_frag}};Su.physical={uniforms:al([Su.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new Ka(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new Qo(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new Ka},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new Qo(0)},specularColor:{value:new Qo(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new Ka},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:xu.meshphysical_vert,fragmentShader:xu.meshphysical_frag};var Cu={r:0,b:0,g:0},wu=new _o,Tu=new Y;Tu.set(-1,0,0,0,1,0,0,0,1);function Eu(e,t,n,r,i,a){let o=new Qo(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new $c(1,1,1),new fl({name:`BackgroundCubeMaterial`,uniforms:il(Su.backgroundCube.uniforms),vertexShader:Su.backgroundCube.vertexShader,fragmentShader:Su.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wu.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tu),l.material.toneMapped=eo.getTransfer(i.colorSpace)!==ra,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new nl(2,2),new fl({name:`BackgroundMaterial`,uniforms:il(Su.background.uniforms),vertexShader:Su.background.vertexShader,fragmentShader:Su.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=eo.getTransfer(i.colorSpace)!==ra,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Cu,cl(e)),n.buffers.color.setClear(Cu.r,Cu.g,Cu.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Du(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ou(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ku(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(K(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Au(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rc,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ju=class extends mo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Jc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new $c(5,5,5),i=new fl({name:`CubemapFromEquirect`,uniforms:il(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Rr),new ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Mu=256,Nu=3,Pu=20,Fu=256,Iu=16,Lu=3,Ru=new J,zu=new Qo,Bu=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ru(1,10,null),this._boxMesh=new X(new $c(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ru}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(zu));let h=new ru(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mu,Ba(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Mu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vu(e,!1,!1),n=Math.log2(e)-Nu;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ku()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uu(),this._integrationMaterial=Wu());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Iu);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Lu)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Fu*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gu());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Vu(e,t,n){return new ju(e,{minFilter:Br,generateMipmaps:t,type:Jr,colorSpace:ta,depthBuffer:n})}function Hu(e,t,n){return new fl({name:e,uniforms:t,vertexShader:xu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Uu(){return Hu(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wu(){return Hu(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Iu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gu(){return Hu(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pu}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ku(){return Hu(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qu(){return Hu(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ju(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ju(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Bu(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Bu(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Yu(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ma(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Xu(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Is:Fs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Zu(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Qu(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:q(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function $u(e,t,n){let r=new WeakMap,i=new fo;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ho(h,p,m,u);g.type=qr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Ka(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ed(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var td={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function nd(e,t,n,r,i,a){let o=new mo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ys;u.setAttribute(`position`,new Ls([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ls([0,2,0,0,2,0],2));let d=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new Zl(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new mo(t,n,{type:Jr,depthBuffer:!1,stencilBuffer:!1}),c=new mo(t,n,{type:Jr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Xc(t,n),a===!0&&(l.format=ii,l.type=Zr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},eo.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=td[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var rd=new uo,id=new Xc(1,1),ad=new Zc(1),od=new ho,sd=new go,cd=new Jc,ld=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function md(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ld[i];if(a===void 0&&(a=new Float32Array(i),ld[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hd(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gd(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _d(e,t){let n=ud[t];n===void 0&&(n=new Int32Array(t),ud[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hd(n,t))return;e.uniform2fv(this.addr,t),gd(n,t)}}function bd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hd(n,t))return;e.uniform3fv(this.addr,t),gd(n,t)}}function xd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hd(n,t))return;e.uniform4fv(this.addr,t),gd(n,t)}}function Sd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hd(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gd(n,t)}else{if(hd(n,r))return;pd.set(r),e.uniformMatrix2fv(this.addr,!1,pd),gd(n,r)}}function Cd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hd(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gd(n,t)}else{if(hd(n,r))return;fd.set(r),e.uniformMatrix3fv(this.addr,!1,fd),gd(n,r)}}function wd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hd(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gd(n,t)}else{if(hd(n,r))return;dd.set(r),e.uniformMatrix4fv(this.addr,!1,dd),gd(n,r)}}function Td(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ed(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hd(n,t))return;e.uniform2iv(this.addr,t),gd(n,t)}}function Dd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hd(n,t))return;e.uniform3iv(this.addr,t),gd(n,t)}}function Od(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hd(n,t))return;e.uniform4iv(this.addr,t),gd(n,t)}}function kd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ad(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hd(n,t))return;e.uniform2uiv(this.addr,t),gd(n,t)}}function jd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hd(n,t))return;e.uniform3uiv(this.addr,t),gd(n,t)}}function Md(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hd(n,t))return;e.uniform4uiv(this.addr,t),gd(n,t)}}function Nd(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Pd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Nd(id):rd,n.setTexture2D(t||a,i)}function Fd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sd,i)}function Id(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Nd(ad):cd,n.setTextureCube(t||a,i)}function Ld(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||od,i)}function Rd(e){switch(e){case 5126:return vd;case 35664:return yd;case 35665:return bd;case 35666:return xd;case 35674:return Sd;case 35675:return Cd;case 35676:return wd;case 5124:case 35670:return Td;case 35667:case 35671:return Ed;case 35668:case 35672:return Dd;case 35669:case 35673:return Od;case 5125:return kd;case 36294:return Ad;case 36295:return jd;case 36296:return Md;case 35678:case 36198:case 36298:case 36306:case 35682:return Pd;case 35679:case 36299:case 36307:return Fd;case 35680:case 36300:case 36308:case 36293:return Id;case 36289:case 36303:case 36311:case 36292:return Ld}}function zd(e,t){e.uniform1fv(this.addr,t)}function Bd(e,t){let n=md(t,this.size,2);e.uniform2fv(this.addr,n)}function Vd(e,t){let n=md(t,this.size,3);e.uniform3fv(this.addr,n)}function Hd(e,t){let n=md(t,this.size,4);e.uniform4fv(this.addr,n)}function Ud(e,t){let n=md(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Wd(e,t){let n=md(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Gd(e,t){let n=md(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Kd(e,t){e.uniform1iv(this.addr,t)}function qd(e,t){e.uniform2iv(this.addr,t)}function Jd(e,t){e.uniform3iv(this.addr,t)}function Yd(e,t){e.uniform4iv(this.addr,t)}function Xd(e,t){e.uniform1uiv(this.addr,t)}function Zd(e,t){e.uniform2uiv(this.addr,t)}function Qd(e,t){e.uniform3uiv(this.addr,t)}function $d(e,t){e.uniform4uiv(this.addr,t)}function ef(e,t,n){let r=this.cache,i=t.length,a=_d(n,i);hd(r,a)||(e.uniform1iv(this.addr,a),gd(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Nd(id):rd;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function tf(e,t,n){let r=this.cache,i=t.length,a=_d(n,i);hd(r,a)||(e.uniform1iv(this.addr,a),gd(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sd,a[e])}function nf(e,t,n){let r=this.cache,i=t.length,a=_d(n,i);hd(r,a)||(e.uniform1iv(this.addr,a),gd(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Nd(ad):cd;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rf(e,t,n){let r=this.cache,i=t.length,a=_d(n,i);hd(r,a)||(e.uniform1iv(this.addr,a),gd(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||od,a[e])}function af(e){switch(e){case 5126:return zd;case 35664:return Bd;case 35665:return Vd;case 35666:return Hd;case 35674:return Ud;case 35675:return Wd;case 35676:return Gd;case 5124:case 35670:return Kd;case 35667:case 35671:return qd;case 35668:case 35672:return Jd;case 35669:case 35673:return Yd;case 5125:return Xd;case 36294:return Zd;case 36295:return Qd;case 36296:return $d;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return rf}}var of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rd(t.type)}},sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=af(t.type)}},cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function uf(e,t){e.seq.push(t),e.map[t.id]=t}function df(e,t,n){let r=e.name,i=r.length;for(lf.lastIndex=0;;){let a=lf.exec(r),o=lf.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){uf(n,l===void 0?new of(s,e,t):new sf(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cf(s),uf(n,e)),n=e}}}var ff=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);df(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pf(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var mf=37297,hf=0;function gf(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _f=new Y;function vf(e){eo._getMatrix(_f,eo.workingColorSpace,e);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(eo.getTransfer(e)){case na:return[t,`LinearTransferOETF`];case ra:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function yf(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+gf(e.getShaderSource(t),r)}return i}function bf(e,t){let n=vf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var xf={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Sf(e,t){let n=xf[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Cf=new J;function wf(){return eo.getLuminanceCoefficients(Cf),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Cf.x.toFixed(4)}, ${Cf.y.toFixed(4)}, ${Cf.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Tf(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Of).join(`
`)}function Ef(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Df(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Of(e){return e!==``}function kf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(e){return e.replace(jf,Nf)}function Nf(e,t){let n=xu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Mf(n)}var Pf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(e){return e.replace(Pf,If)}function If(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Lf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Rf={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function zf(e){return Rf[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Bf={302:`ENVMAP_MODE_REFRACTION`};function Vf(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Bf[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Hf={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Uf(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Hf[e.combine]||`ENVMAP_BLENDING_NONE`}function Wf(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=zf(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Vf(n),d=Uf(n),f=Tf(n),p=Ef(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Of).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Of).join(`
`),g.length>0&&(g+=`
`)):(h=[Lf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Of).join(`
`),g=[Lf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xu.tonemapping_pars_fragment,n.toneMapping===0?``:Sf(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xu.colorspace_pars_fragment,bf(`linearToOutputTexel`,n.outputColorSpace),wf(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Of).join(`
`)),o=Mf(o),o=kf(o,n),o=Af(o,n),s=Mf(s),s=kf(s,n),s=Af(s,n),o=Ff(o),s=Ff(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pf(i,i.VERTEX_SHADER,v),x=pf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=yf(i,b,`vertex`),n=yf(i,x,`fragment`);q(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ff(i,m),w=Df(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,mf)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hf++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Gf=0,Kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qf(e),t.set(e,n)),n}},qf=class{constructor(e){this.id=Gf++,this.code=e,this.usedTimes=0}};function Jf(e){return e===1030||e===37490||e===36285}function Yf(e,t,n,r,i,a){let o=new Oo,s=new Kf,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Su[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,I=!!i.displacementMap,L=!!i.emissiveMap,R=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,z=se&&!!i.anisotropyMap,he=ce&&!!i.clearcoatMap,ge=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,ve=le&&!!i.diffuseRoughnessMap,B=fe&&!!i.iridescenceMap,ye=fe&&!!i.iridescenceThicknessMap,be=pe&&!!i.sheenColorMap,V=pe&&!!i.sheenRoughnessMap,H=!!i.specularMap,xe=!!i.specularColorMap,U=!!i.specularIntensityMap,Se=me&&!!i.transmissionMap,Ce=me&&!!i.thicknessMap,W=!!i.gradientMap,we=!!i.alphaMap,Te=i.alphaTest>0,Ee=!!i.alphaHash,De=!!i.extensions,Oe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let ke=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ae={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:eo.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?ke.length-1:null,envMapSize:ne?ke[0].width:null,aoMap:re,lightMap:ie,bumpMap:F,normalMap:ae,displacementMap:I,emissiveMap:L,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Jf(i.normalMap.format),metalnessMap:R,roughnessMap:oe,anisotropy:se,anisotropyMap:z,clearcoat:ce,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:le,diffuseRoughnessMap:ve,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:B,iridescenceThicknessMap:ye,sheen:pe,sheenColorMap:be,sheenRoughnessMap:V,specularMap:H,specularColorMap:xe,specularIntensityMap:U,transmission:me,transmissionMap:Se,thicknessMap:Ce,gradientMap:W,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:Ee,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:z&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:B&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(i.sheenRoughnessMap.channel),specularMapUv:H&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:U&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:we&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||we),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&eo.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&eo.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:De&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(De&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Su[t];n=ll.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Wf(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Xf(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Zf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $f(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Zf),r.length>1&&r.sort(t||Qf),i.length>1&&i.sort(t||Qf)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ep(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new $f,e.set(t,[i])):n>=r.length?(i=new $f,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function tp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new Qo};break;case`SpotLight`:n={position:new J,direction:new J,color:new Qo,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new Qo,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new Qo,groundColor:new Qo};break;case`RectAreaLight`:n={color:new Qo,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function np(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ka};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ka,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var rp=0;function ip(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ap(e){let t=new tp,n=np(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new _o,o=new _o;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ip);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=rp++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function op(e){let t=new ap(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function sp(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new op(e),t.set(n,[a])):r>=i.length?(a=new op(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var cp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,up=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],dp=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],fp=new _o,pp=new J,mp=new J;function hp(e,t,n){let r=new Gc,i=new Ka,a=new Ka,o=new fo,s=new hl,c=new gl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ka},radius:{value:4}},vertexShader:cp,fragmentShader:lp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ys;m.setAttribute(`position`,new Ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new X(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new mo(i.x,i.y,{format:si,type:Jr,minFilter:Rr,magFilter:Rr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Xc(i.x,i.y,qr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ri,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Fr,d.map.depthTexture.magFilter=Fr}else l.isPointLight?(d.map=new ju(i.x),d.map.depthTexture=new Zc(i.x,Kr)):(d.map=new mo(i.x,i.y),d.map.depthTexture=new Xc(i.x,i.y,Kr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ri,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Rr,d.map.depthTexture.magFilter=Rr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Fr,d.map.depthTexture.magFilter=Fr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),pp.setFromMatrixPosition(l.matrixWorld),e.position.copy(pp),mp.copy(e.position),mp.add(up[t]),e.up.copy(dp[t]),e.lookAt(mp),e.updateMatrixWorld(),n.makeTranslation(-pp.x,-pp.y,-pp.z),fp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(fp,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new mo(i.x,i.y,{format:si,type:Jr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gp(e,t){function n(){let t=!1,n=new fo,r=null,i=new fo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ga[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Qo(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),F=new fo().fromArray(re),ae=new fo().fromArray(ie);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),me(!1),z(1),R(e.CULL_FACE),fe(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:q(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:q(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:q(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:q(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function z(t){t===0?oe(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function _e(t){t?R(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function B(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)}function ye(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function V(){try{e.compressedTexImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function H(){try{e.texSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function U(){try{e.compressedTexSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Ce(){try{e.texStorage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function W(){try{e.texStorage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Te(){try{e.texImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}}function Ee(t){return d[t]===void 0?e.getParameter(t):d[t]}function De(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function ke(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function je(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Qo(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,F.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:z,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:B,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:V,texImage2D:we,texImage3D:Te,pixelStorei:De,getParameter:Ee,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:Ce,texStorage3D:W,texSubImage2D:H,texSubImage3D:xe,compressedTexSubImage2D:U,compressedTexSubImage3D:Se,scissor:Oe,viewport:ke,reset:Me}}function _p(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ka,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):la(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?na:eo.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&z(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[Mr]:e.REPEAT,[Nr]:e.CLAMP_TO_EDGE,[Pr]:e.MIRRORED_REPEAT},ie={[Fr]:e.NEAREST,[Ir]:e.NEAREST_MIPMAP_NEAREST,[Lr]:e.NEAREST_MIPMAP_LINEAR,[Rr]:e.LINEAR,[zr]:e.LINEAR_MIPMAP_NEAREST,[Br]:e.LINEAR_MIPMAP_LINEAR},F={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&K(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,F[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function I(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function R(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=I(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=eo.getPrimaries(eo.workingColorSpace),r=o.colorSpace===``?null:eo.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=he(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ii,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&R(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=_u(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=_u(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ge(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ge(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=I(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=eo.getPrimaries(eo.workingColorSpace),r=o.colorSpace===``?null:eo.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ae(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===ii,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function z(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(eo.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):q(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function vp(e,t){function n(n,r=``){let i,a=eo.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var yp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fl({vertexShader:yp,fragmentShader:bp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new nl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sp=class extends _a{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new xp,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Ka,C=null,w=null,T=new Xl;T.viewport=new fo;let E=new Xl;E.viewport=new fo;let D=[T,E],O=new iu,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new qo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new qo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new qo,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ii:ri,a=_.stencil?Zr:Kr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new mo(d.textureWidth,d.textureHeight,{format:ni,type:Vr,depthTexture:new Xc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new mo(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Vr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Xl,o.layers.enable(n),o.viewport=new fo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Qc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new yu;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},Cp=new _o,wp=new Y;wp.set(-1,0,0,0,1,0,0,0,1);function Tp(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,cl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ep(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Dp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Op=null;function kp(){return Op===null&&(Op=new Vc(Dp,16,16,si,Jr),Op.name=`DFG_LUT`,Op.minFilter=Rr,Op.magFilter=Rr,Op.wrapS=Nr,Op.wrapT=Nr,Op.generateMipmaps=!1,Op.needsUpdate=!0),Op}var Ap=class{constructor(e={}){let{canvas:t=ua(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([li,ci,oi]),g=new Set([Vr,Kr,Wr,Zr,Yr,Xr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ea;let j=0,M=0,N=null,P=-1,ee=null,te=new fo,ne=new fo,re=null,ie=new Qo(0),F=0,ae=t.width,I=t.height,L=1,R=null,oe=null,se=new fo(0,0,ae,I),ce=new fo(0,0,ae,I),le=!1,ue=new Gc,de=new qc,fe=!1,pe=!1,me=new _o,z=new J,he=new fo,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return N===null?L:1}let B=n;function ye(e,n){return t.getContext(e,n)}let be,V,H,xe,U,Se,Ce,W,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ve,!1),t.addEventListener(`webglcontextrestored`,He,!1),t.addEventListener(`webglcontextcreationerror`,Ue,!1),B===null){let t=`webgl2`;if(B=ye(t,e),B===null)throw ye(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ze()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ve,!1),t.removeEventListener(`webglcontextrestored`,He,!1),t.removeEventListener(`webglcontextcreationerror`,Ue,!1),q(`WebGLRenderer: `+e.message),e}function ze(){be=new Yu(B),be.init(),Ie=new vp(B,be),V=new ku(B,be,e,Ie),H=new gp(B,be),V.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),xe=new Qu(B),U=new Xf,Se=new _p(B,be,H,U,V,Ie,xe),Ce=new Ju(T),W=new bu(B),Le=new Du(B,W),we=new Xu(B,W,xe,Le),Te=new ed(B,we,W,Le,xe),Ne=new $u(B,V,Se),Ae=new Au(U),Ee=new Yf(T,Ce,be,V,Le,Ae),De=new Tp(T,U),Oe=new ep,ke=new sp(be),Me=new Eu(T,Ce,H,Te,p,s),je=new hp(T,Te,V),Re=new Ep(B,xe,V,H),Pe=new Ou(B,be,xe),Fe=new Zu(B,be,xe),xe.programs=Ee.programs,T.capabilities=V,T.extensions=be,T.properties=U,T.renderLists=Oe,T.shadowMap=je,T.state=H,T.info=xe}m!==1009&&(w=new nd(m,t.width,t.height,o,r,i));let Be=new Sp(T,B);this.xr=Be,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){Be.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)q(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),H.viewport(te.copy(se).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),H.scissor(ne.copy(ce).multiplyScalar(ve()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){H.setScissorTest(le=e)},this.setOpaqueSort=function(e){R=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Me.getClearColor(),r=Me.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ve,!1),t.removeEventListener(`webglcontextrestored`,He,!1),t.removeEventListener(`webglcontextcreationerror`,Ue,!1),Me.dispose(),Oe.dispose(),ke.dispose(),Se.dispose(),U.dispose(),Ce.dispose(),Te.dispose(),we.dispose(),Le.dispose(),Re.dispose(),Ee.dispose(),Be.dispose(),Be.removeEventListener(`sessionstart`,Xe),Be.removeEventListener(`sessionend`,Ze),Qe.stop()};function Ve(e){e.preventDefault(),fa(`WebGLRenderer: Context Lost.`),E=!0}function He(){fa(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=je.enabled,n=je.autoUpdate,r=je.needsUpdate,i=je.type;ze(),xe.autoReset=e,je.enabled=t,je.autoUpdate=n,je.needsUpdate=r,je.type=i}function Ue(e){q(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function We(e){let t=e.target;t.removeEventListener(`dispose`,We),Ge(t)}function Ge(e){Ke(e),U.remove(e)}function Ke(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial&&Ee.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=lt(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=we.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Le.setup(i,r,s,n,c);let h,g=Pe;if(c!==null&&(h=W.get(c),g=Fe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*ve()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?W.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function qe(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&Ae.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,at(e,t,r),e.side=0,e.needsUpdate=!0,at(e,t,r),e.side=2):at(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ke.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,fe=Ae.init(this.clippingPlanes,pe),fe===!0&&Ae.setGlobalState(this.clippingPlanes,t),D!==null&&je.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];qe(o,n,t,e),r.add(o)}else qe(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Je=null;function Ye(e){Je&&Je(e)}function Xe(){Qe.stop()}function Ze(){Qe.start()}let Qe=new yu;Qe.setAnimationLoop(Ye),typeof self<`u`&&Qe.setContext(self),this.setAnimationLoop=function(e){Je=e,Be.setAnimationLoop(e),e===null?Qe.stop():Qe.start()},Be.addEventListener(`sessionstart`,Xe),Be.addEventListener(`sessionend`,Ze),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){q(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Be.enabled===!0&&Be.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(t),t=Be.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ke.get(e,C.length),x.init(t),x.state.textureUnits=Se.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,oa,t.reversedDepth),pe=this.localClippingEnabled,fe=Ae.init(this.clippingPlanes,pe),b=Oe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Be.enabled===!0&&Be.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&$e(e,t,-1/0,T.sortObjects)}$e(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(R,oe),_e=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,_e&&Me.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Ae.beginShadows();let i=x.state.shadowsArray;if(je.render(i,e,t),fe===!0&&Ae.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tt(n,r,e,i[t]);_e&&Me.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];et(b,e,n,n.viewport)}}else r.length>0&&tt(n,r,e,t),_e&&Me.render(e),et(b,e,t)}N!==null&&M===0&&(Se.updateMultisampleRenderTarget(N),Se.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Le.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],Se.setTextureUnits(x.state.textureUnits),fe===!0&&Ae.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function $e(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)$e(i[e],t,n,r)}function et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&Ae.setGlobalState(T.clippingPlanes,n),r&&H.viewport(te.copy(r)),i.length>0&&nt(i,t,n),a.length>0&&nt(a,t,n),o.length>0&&nt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new mo(1,1,{generateMipmaps:!0,type:e?Jr:Vr,minFilter:Br,samples:Math.max(4,V.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:eo.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),F=T.getClearAlpha(),F<1&&T.setClearColor(0xffffff,.5),T.clear(),_e&&Me.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&Ae.setGlobalState(T.clippingPlanes,r),nt(e,n,r),Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,F),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rt(o,t,n,s,l,c)}}function rt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function it(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function at(e,t,n){t.isScene!==!0&&(t=ge);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,We),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ct(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ae.uniform),ct(e,s),r.needsLights=dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=it(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ot(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=at(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function st(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ff.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ct(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function lt(e,t,n,r,i){t.isScene!==!0&&(t=ge),Se.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:eo.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==ee)){let t=e===ee&&r.id===P;Ae.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ae.numPlanes||v.numIntersection!==Ae.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===it(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ot(r,t,i,s,h):at(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,z.setFromMatrixPosition(e.matrixWorld)),V.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,Se),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,Se),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,Se),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,Se)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,Se))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,Se),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,Se),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,Se));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ne.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=kp()),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ut(j,k),a&&r.fog===!0&&De.refreshFogUniforms(j,a),De.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}ff.upload(B,st(v),j,Se)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ff.upload(B,st(v),j,Se),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Re.update(n,w),Re.bind(n,w)}}return w}function ut(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,H.viewport(te),H.scissor(ne),H.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)Se.setupRenderTarget(e);else if(o.__hasExternalTextures)Se.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Se.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Se.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(se).multiplyScalar(L).floor(),ne.copy(ce).multiplyScalar(L).floor(),re=le;if(n!==0&&(r=O),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(te),H.scissor(ne),H.setScissorTest(re),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ft(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=V.textureFormatReadable(e.format),t.__typeReadable=V.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=ft(o);if(u.__formatReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Ie.convert(c),Ie.convert(l),a)}finally{let e=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Ie.convert(l),Ie.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ha(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Se.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ie.convert(t.format),_=Ie.convert(t.type),v;t.isData3DTexture?(Se.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Se.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Se.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,k),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&Se.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Se.setTextureCube(e,0):e.isData3DTexture?Se.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Se.setTexture2DArray(e,0):Se.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=eo._getDrawingBufferColorSpace(e),t.unpackColorSpace=eo._getUnpackColorSpace()}},jp=Math.PI*2,Mp=(e,t,n)=>e<t?t:e>n?n:e,Np=e=>Mp(e,0,1),Pp=(e,t,n)=>e+(t-e)*n,Fp=e=>{let t=Np(e);return t*t*(3-2*t)},Ip=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),Lp=e=>{let t=e%jp;return t>Math.PI&&(t-=jp),t<-Math.PI&&(t+=jp),t},Rp=(e,t,n,r)=>e+Lp(t-e)*(1-Math.exp(-n*r));function zp(e,t=0){let n=0x811c9dc5^Math.imul(t|0,374761393);for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return n^=n>>>15,n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16,(n>>>0)/4294967296}function Bp(e){let t=e>>>0||0x9e3779b9;return()=>{t=t+0x6d2b79f5|0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Vp(e){let t=e.trim().replace(`#`,``);t.length===3&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]);let n=Number.parseInt(t||`000000`,16);return Number.isFinite(n)?{r:n>>16&255,g:n>>8&255,b:n&255}:{r:0,g:0,b:0}}function Hp({r:e,g:t,b:n}){let r=e=>Mp(Math.round(e),0,255).toString(16).padStart(2,`0`);return`#${r(e)}${r(t)}${r(n)}`}function Up(e,t,n){let r=Vp(e),i=Vp(t);return Hp({r:Pp(r.r,i.r,n),g:Pp(r.g,i.g,n),b:Pp(r.b,i.b,n)})}function Wp(e,t){return t>=0?Up(e,`#ffffff`,t):Up(e,`#020504`,-t)}function Gp(e){let{r:t,g:n,b:r}=Vp(e);return(.2126*t+.7152*n+.0722*r)/255}function Kp(e,t){let n=Vp(e),r=Vp(t),i=n.r-r.r,a=n.g-r.g,o=n.b-r.b;return Math.sqrt(i*i*.9+a*a*1.15+o*o*.75)}function qp(e,t){let n=e[0],r=-1;for(let i of e){let e=1/0;for(let n of t)e=Math.min(e,Kp(i,n));e>r&&(r=e,n=i)}return n}var Jp=.11,Yp=class{group;mesh;shadow;halo;trailSprites=[];trail=[];trailEnabled;shadowMat;omega=new J;axis=new J;disposables=[];materials=[];spinBoost=0;lastX=0;lastZ=0;lastY=0;constructor(e){this.group=new Go,this.group.name=`ball`,this.trailEnabled=e.trail!==!1;let t=new rl(Jp,28,20);this.disposables.push(t);let n=new ml({map:e.texture,roughness:.34,metalness:.02,emissive:1381391,emissiveIntensity:.7});this.materials.push(n),this.mesh=new X(t,n),this.mesh.castShadow=!0,this.mesh.name=`ball`,this.group.add(this.mesh);let r=new nl(1,1);this.disposables.push(r),this.shadowMat=new Dc({map:e.blobTex,transparent:!0,opacity:.5,depthWrite:!1,color:0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3}),this.materials.push(this.shadowMat),this.shadow=new X(r,this.shadowMat),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.022,this.shadow.renderOrder=2,this.group.add(this.shadow);let i=new oc({map:e.glowTex,color:0xfff4d8,transparent:!0,opacity:.2,blending:2,depthWrite:!1,toneMapped:!1,fog:!1});if(this.materials.push(i),this.halo=new bc(i),this.halo.scale.set(.9,.9,1),this.halo.renderOrder=6,this.group.add(this.halo),this.trailEnabled)for(let t=0;t<14;t++){let n=new oc({map:e.glowTex,color:t<4?0xfff6dc:0xd2ff5c,transparent:!0,opacity:0,blending:2,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1});this.materials.push(n);let r=new bc(n);r.visible=!1,r.renderOrder=5,r.scale.setScalar(.22),this.trailSprites.push(r),this.group.add(r)}}update(e,t,n){let r=Mp(t,1e-4,.05),i=Math.max(0,e.z),a=e.x,o=e.y,s=Jp+i;this.mesh.position.set(a,s,o),this.mesh.position.y=s;let c=e.vx,l=e.vy,u=Jp,d=i<.26,f=d?1:.55;this.omega.set(-l/u*f+e.spinX*(d?.2:.55),e.spinZ*(d?.2:.6),c/u*f+e.spinY*(d?.2:.55));let p=this.omega.length();p>.001&&(p>42&&this.omega.multiplyScalar(42/p),this.axis.copy(this.omega).normalize(),this.mesh.rotateOnWorldAxis(this.axis,this.omega.length()*r*.85)),this.mesh.position.set(a,s,o),this.shadow.position.set(a,.022,o);let m=.5+i*.15;this.shadow.scale.set(m,m,1),this.shadowMat.opacity=Mp(.56-i*.05,.12,.56),this.halo.position.set(a,s,o);let h=Math.hypot(e.vx,e.vy,e.vz),g=.17+.06*Math.sin(n*6.2)+Mp(h/40,0,.14);if(this.halo.material.opacity=g,this.trailEnabled){let e=h>11;e&&r<.045?Math.hypot(a-this.lastX,o-this.lastZ,s-this.lastY)>.02&&(this.trail.unshift({x:a,y:s,z:o}),this.trail.length>this.trailSprites.length&&this.trail.pop()):this.trail.length&&(this.trail.pop(),this.trail.length&&this.trail.pop()),this.lastX=a,this.lastZ=o,this.lastY=s;let t=e?Mp((h-10)/14,0,1):0;for(let e=0;e<this.trailSprites.length;e++){let n=this.trailSprites[e],r=this.trail[e];if(!r||t<=.01||e>=this.trail.length){n.visible=!1;continue}n.visible=!0,n.position.set(r.x,r.y,r.z);let i=e/this.trailSprites.length,a=n.material;a.opacity=t*(1-i)*.42;let o=.34*(1-i*.72)+.04;n.scale.set(o,o,1)}this.spinBoost*=Math.exp(-r*2)}else this.lastX=a,this.lastZ=o,this.lastY=s;this.spinBoost}dispose(){for(let e of this.disposables)e.dispose();for(let e of this.materials)e.dispose()}},Xp={y:14.8,z:36.8,fov:41,targetY:1.05,focusLeadX:-1.8,leadMax:5.5,followZ:1.22,targetZBase:-7.4,targetZMin:-33,targetZMax:32.5},Zp={x:0,y:82,z:62,fov:44,targetY:0,targetZ:-2},Qp={azimuth:-.62,elevation:.55,distance:84,fov:46},$p=class{mode=`broadcast`;camera;dom;reduced;lastBallX=0;lastBallY=0;hasBallPos=!1;curPos=new J(0,Xp.y,Xp.z);curTarget=new J(0,Xp.targetY,Xp.targetZBase);curFov=Xp.fov;desiredPos=new J(0,Xp.y,Xp.z);desiredTarget=new J(0,Xp.targetY,Xp.targetZBase);desiredFov=Xp.fov;initialized=!1;followX=0;followZ=0;followLead=0;ballX=0;ballZ=0;azimuth=Qp.azimuth;elevation=Qp.elevation;distance=Qp.distance;orbitTarget=new J(0,1.1,0);dragging=!1;dragPointer=null;lastPX=0;lastPY=0;orbitInit=!1;elapsed=0;shakeStart=-10;prevPulse=null;pulseSeen=!1;tmpPos=new J;tmpTarget=new J;tmpOffset=new J;cameraDistance=46;constructor(e){this.camera=e.camera,this.dom=e.domElement,this.reduced=!!e.reducedMotion,e.initialMode&&(this.mode=e.initialMode,this.mode===`free`&&(this.orbitInit=!0,this.orbitTarget.set(0,1.1,0))),this.dom.style.touchAction=`none`,this.dom.addEventListener(`pointerdown`,this.onPointerDown),this.dom.addEventListener(`pointermove`,this.onPointerMove),this.dom.addEventListener(`pointerup`,this.onPointerUp),this.dom.addEventListener(`pointercancel`,this.onPointerUp),this.dom.addEventListener(`wheel`,this.onWheel,{passive:!1}),this.dom.addEventListener(`dblclick`,this.onDoubleClick),this.updateCursor()}dispose(){this.dom.removeEventListener(`pointerdown`,this.onPointerDown),this.dom.removeEventListener(`pointermove`,this.onPointerMove),this.dom.removeEventListener(`pointerup`,this.onPointerUp),this.dom.removeEventListener(`pointercancel`,this.onPointerUp),this.dom.removeEventListener(`wheel`,this.onWheel),this.dom.removeEventListener(`dblclick`,this.onDoubleClick),this.dom.style.cursor=``}setMode(e){e!==this.mode&&(this.mode=e,e===`free`&&!this.orbitInit&&(this.azimuth=Qp.azimuth,this.elevation=Qp.elevation,this.distance=Qp.distance,this.orbitTarget.set(Mp(this.ballX*.38,-20,20),1.1,Mp(this.ballZ*.38,-14,14)),this.orbitInit=!0),this.updateCursor())}setGoalPulse(e){Number.isFinite(e)&&(this.pulseSeen?e!==this.prevPulse&&(this.prevPulse=e,this.shakeStart=this.elapsed,this.mode===`free`&&(this.elevation=Mp(this.elevation-.02,.14,1.1))):(this.pulseSeen=!0,this.prevPulse=e))}resetOrbit(){this.azimuth=Qp.azimuth,this.elevation=Qp.elevation,this.distance=Qp.distance}update(e,t,n){let r=Mp(t,1e-4,.05);this.elapsed+=r;let i=e.ball;this.ballX=i.x,this.ballZ=i.y;let a=this.hasBallPos&&Math.hypot(i.x-this.lastBallX,i.y-this.lastBallY)>9;this.lastBallX=i.x,this.lastBallY=i.y,this.hasBallPos=!0,this.followX=a?i.x:Ip(this.followX,i.x,6,r),this.followZ=a?i.y:Ip(this.followZ,i.y,6,r);let o=a?0:Mp(i.vx*.6,-Xp.leadMax,Xp.leadMax);this.followLead=a?0:Ip(this.followLead,o,4.6,r);let s=Math.hypot(i.vx,i.vy,i.vz),c=3.2;if(this.mode===`broadcast`){let e=Mp(this.followX+this.followLead+Xp.focusLeadX,-44,44),t=i.z-Xp.y,n=Xp.z-i.y,r=Math.max(.1,-Math.atan2(t,Math.max(1,n))-.078),a=Xp.z-(Xp.y-Xp.targetY)/Math.tan(r);a=Mp(a,Xp.targetZMin,Xp.targetZMax);let o=Math.hypot(n,Xp.y-i.z),l=Math.tan(Xp.fov*Math.PI/360)*this.camera.aspect,u=Math.max(3.6,o*l*.7);e=Mp(e,i.x-u,i.x+u),e=Mp(e,-44,44),this.desiredPos.set(e,Xp.y,Xp.z),this.desiredTarget.set(e,Xp.targetY,a),this.desiredFov=Xp.fov+Mp(s*.09,0,1),c=7.2}else if(this.mode===`tactical`){let e=Mp(i.x*.16,-8,8),t=Mp(i.y*.14,-5,5);this.desiredPos.set(Zp.x+e,Zp.y,Zp.z+t),this.desiredTarget.set(Zp.x+e*.6,Zp.targetY,Zp.targetZ+t),this.desiredFov=Zp.fov,c=2.6}else{let e=this.tmpTarget.set(Mp(i.x*.38,-20,20),1.1,Mp(i.y*.38,-14,14));this.orbitTarget.x=Ip(this.orbitTarget.x,e.x,1.6,r),this.orbitTarget.y=Ip(this.orbitTarget.y,e.y,1.6,r),this.orbitTarget.z=Ip(this.orbitTarget.z,e.z,1.6,r);let t=Math.cos(this.elevation),n=this.orbitTarget.x+Math.sin(this.azimuth)*t*this.distance,a=this.orbitTarget.y+Math.sin(this.elevation)*this.distance,o=this.orbitTarget.z+Math.cos(this.azimuth)*t*this.distance;this.desiredPos.set(Mp(n,-54,54),Mp(a,4.5,66),Mp(o,-36.6,36.6)),this.desiredTarget.copy(this.orbitTarget),this.desiredFov=Qp.fov,c=this.dragging?14:6}if(!this.initialized||a&&this.mode===`broadcast`?(this.curPos.copy(this.desiredPos),this.curTarget.copy(this.desiredTarget),this.curFov=this.desiredFov,this.initialized=!0):(this.curPos.x=Ip(this.curPos.x,this.desiredPos.x,c,r),this.curPos.y=Ip(this.curPos.y,this.desiredPos.y,c,r),this.curPos.z=Ip(this.curPos.z,this.desiredPos.z,c,r),this.curTarget.x=Ip(this.curTarget.x,this.desiredTarget.x,c*1.15,r),this.curTarget.y=Ip(this.curTarget.y,this.desiredTarget.y,c*1.15,r),this.curTarget.z=Ip(this.curTarget.z,this.desiredTarget.z,c*1.15,r),this.curFov=Ip(this.curFov,this.desiredFov,3.4,r)),this.mode===`broadcast`&&!a){let e=this.curPos.x,t=Math.max(1,this.curPos.z-i.y),n=Math.atan2(this.curPos.y-this.curTarget.y,Math.max(.5,this.curPos.z-this.curTarget.z)),r=Xp.fov*Math.PI/360,a=Math.tan(r)*this.camera.aspect,o=(i.x-e)/t/a,s=Math.atan2(i.z-this.curPos.y,t),c=Math.tan(Mp(n+s,-1.35,1.35))/Math.tan(r);(Math.abs(o)>.78||Math.abs(c)>.66)&&(this.curPos.copy(this.desiredPos),this.curTarget.copy(this.desiredTarget),this.curFov=this.desiredFov)}this.tmpPos.copy(this.curPos),this.tmpTarget.copy(this.curTarget);let l=this.curFov,u=0,d=this.reduced?.25:1;this.mode===`broadcast`?(this.tmpPos.x+=Math.sin(n*.61)*.07*d+Math.sin(n*1.71+1.2)*.025*d,this.tmpPos.y+=Math.sin(n*.87+.4)*.05*d,this.tmpTarget.x+=Math.sin(n*.43+2.1)*.06*d,this.tmpTarget.y+=Math.sin(n*.72+.8)*.035*d):this.mode===`free`&&(this.tmpPos.y+=Math.sin(n*.8)*.04*d);let f=this.elapsed-this.shakeStart;if(f>=0&&f<1.35){let e=(this.reduced?.22:1)*Math.exp(-f*4.2),t=Math.sin(f*46),n=Math.cos(f*37+.7),r=Math.sin(f*29+2.1);this.tmpPos.x+=t*.34*e,this.tmpPos.y+=n*.3*e,this.tmpPos.z+=r*.22*e,this.tmpTarget.x+=n*.26*e,this.tmpTarget.y+=t*.22*e,l+=Math.max(0,2.2*Math.exp(-f*3.4))*(this.reduced?.3:1),u+=r*.012*e}this.camera.position.copy(this.tmpPos),this.camera.lookAt(this.tmpTarget),u!==0&&this.camera.rotateZ(u),Math.abs(this.camera.fov-l)>.005&&(this.camera.fov=l,this.camera.updateProjectionMatrix()),this.cameraDistance=this.tmpPos.distanceTo(this.tmpTarget)}getCameraDistance(){return this.cameraDistance}getDebug(){return{mode:this.mode,followX:+this.followX.toFixed(2),followZ:+this.followZ.toFixed(2),followLead:+this.followLead.toFixed(2),ballX:+this.ballX.toFixed(2),ballZ:+this.ballZ.toFixed(2),curPos:this.curPos.toArray().map(e=>+e.toFixed(2)),curTarget:this.curTarget.toArray().map(e=>+e.toFixed(2)),desiredPos:this.desiredPos.toArray().map(e=>+e.toFixed(2)),desiredTarget:this.desiredTarget.toArray().map(e=>+e.toFixed(2)),elapsed:+this.elapsed.toFixed(2)}}updateCursor(){this.mode===`free`?this.dom.style.cursor=this.dragging?`grabbing`:`grab`:this.dom.style.cursor=`default`}onPointerDown=e=>{if(this.mode===`free`&&(e.button===0||e.pointerType!==`mouse`)){this.dragging=!0,this.dragPointer=e.pointerId,this.lastPX=e.clientX,this.lastPY=e.clientY;try{this.dom.setPointerCapture(e.pointerId)}catch{}this.updateCursor(),e.preventDefault()}};onPointerMove=e=>{if(!this.dragging||this.mode!==`free`||this.dragPointer!==null&&e.pointerId!==this.dragPointer)return;let t=e.clientX-this.lastPX,n=e.clientY-this.lastPY;this.lastPX=e.clientX,this.lastPY=e.clientY,this.azimuth-=t*.0052,this.elevation=Mp(this.elevation+n*.0038,.14,1.12),e.preventDefault()};onPointerUp=e=>{if(this.dragPointer===null||e.pointerId===this.dragPointer){this.dragging=!1,this.dragPointer=null;try{this.dom.releasePointerCapture(e.pointerId)}catch{}this.updateCursor()}};onWheel=e=>{if(this.mode!==`free`)return;e.preventDefault();let t=e.deltaMode===1?e.deltaY*16:e.deltaY;this.distance=Mp(this.distance*Math.exp(t*.00105),20,82)};onDoubleClick=e=>{this.mode===`free`&&(e.preventDefault(),this.resetOrbit())}},em=[`#d2ff5c`,`#ff6a48`,`#82d4ff`,`#f3c56b`,`#f2efe4`,`#b8a7ff`,`#1b1f1c`];function tm(e,t){return Gp(e)*.62+Gp(t)*.38>.56?{text:`#0b1711`,outline:`rgba(244,241,232,0.72)`}:{text:`#f7f4e9`,outline:`rgba(6,12,10,0.72)`}}function nm(e,t,n){let r=[e,...em],i=[...t,...n],a=r[0],o=-1;for(let t of r){let n=1/0;for(let e of i)n=Math.min(n,Kp(t,e));let r=n+(t===e?18:0);r>o&&(o=r,a=t)}return a}function rm(e,t){let{text:n,outline:r}=tm(t.shirt,t.shirtAlt),i=Gp(t.gkShirt),a=i>.46?Wp(t.gkShirt,-.5):Wp(t.gkShirt,.12),o=i>.62?Wp(t.gkShirt,-.32):t.gkShirt,s=i>.56?`#0b1711`:`#f7f4e9`,c=i>.56?`rgba(244,241,232,0.7)`:`rgba(6,12,10,0.72)`;return{shirt:t.shirt,shirtAlt:t.shirtAlt,pattern:t.pattern,accent:t.accent,text:n,textOutline:r,shorts:t.shorts,socks:t.socks,boots:`#101317`,gkShirt:t.gkShirt,gkShorts:a,gkSocks:o,gkText:s,gkTextOutline:c,clubName:e.name,code:e.code,emblemChar:e.emblemChar,primary:e.colors.primary,secondary:e.colors.secondary}}function im(e,t){let n=e.colors,r=t.colors,i=n.primary,a=e.pattern===`solid`?Wp(n.primary,-.14):n.secondary;(e.pattern===`stripes`||e.pattern===`hoops`)&&(a=n.secondary);let o=r.primary,s=t.pattern===`solid`?Wp(r.primary,-.14):r.secondary,c=t.pattern,l=i;Kp(l,o)<105&&(o=r.secondary,s=r.primary,c=t.pattern===`solid`?`solid`:t.pattern,Kp(l,o)<105&&(o=`#f2efe4`,s=r.accent,c=`solid`,Kp(l,o)<95&&(o=`#0d1a16`,s=`#f2efe4`))),Gp(i)<.24&&Gp(o)<.24&&(o=`#f2efe4`,s=r.accent,c=`solid`);let u=rm(e,{shirt:i,shirtAlt:a,pattern:e.pattern,shorts:n.shorts,socks:n.socks,accent:n.accent,gkShirt:nm(n.gk,[i,o],[])}),d=rm(t,{shirt:o,shirtAlt:s,pattern:c,shorts:r.shorts,socks:r.socks,accent:r.accent,gkShirt:nm(r.gk,[i,o,u.gkShirt],[u.gkShirt])});if(Kp(u.gkShirt,d.gkShirt)<80){let e=qp([`#d2ff5c`,`#ff6a48`,`#82d4ff`,`#f3c56b`,`#b8a7ff`,`#f2efe4`],[i,o,u.gkShirt]);d.gkShirt=e;let t=Gp(e);d.gkShorts=t>.46?Wp(e,-.5):Wp(e,.12),d.gkSocks=t>.62?Wp(e,-.32):e,d.gkText=t>.56?`#0b1711`:`#f7f4e9`,d.gkTextOutline=t>.56?`rgba(244,241,232,0.7)`:`rgba(6,12,10,0.72)`}return{home:u,away:d}}function am(e,t){let n=t%1;return n<.44?`#f0ede2`:n<.72?`#111417`:n<.86?e.accent:Up(e.accent,`#ffffff`,.35)}var om=`"Barlow Condensed", "Arial Narrow", "Arial", sans-serif`,sm=`"Noto Sans SC", "Microsoft YaHei", "PingFang SC", "Heiti SC", "SimHei", sans-serif`,cm=e=>e;function lm(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);if(!r)throw Error(`Canvas 2D context unavailable`);return{canvas:n,ctx:r}}function um(e,t={}){let n=new Yc(e);return n.colorSpace=ea,n.anisotropy=t.anisotropy??8,t.repeat?(n.wrapS=Mr,n.wrapT=Mr):t.clamp&&(n.wrapS=Nr,n.wrapT=Nr),n.generateMipmaps=!0,n.minFilter=Br,n.magFilter=Rr,n.needsUpdate=!0,n}function dm(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}function fm(e,t,n,r,i,a,o=8,s=0){let c=a,l=cm(e);for(let a=0;a<24&&(l.letterSpacing=s?`${s}px`:`0px`,e.font=`${i} ${c}px ${r}`,!(e.measureText(t).width<=n||c<=o));a++)c*=.92;return c}function pm(e,t,n,r,i,a,o,s,c,l={}){let u=fm(e,t,i,a,o,s,l.minSize??8,l.tracking??0);e.save(),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${o} ${u}px ${a}`,cm(e).letterSpacing=l.tracking?`${l.tracking}px`:`0px`,l.shadow&&(e.shadowColor=l.shadow,e.shadowBlur=l.shadowBlur??10),l.stroke&&(e.lineJoin=`round`,e.strokeStyle=l.stroke,e.lineWidth=l.strokeWidth??4,e.strokeText(t,n,r)),e.fillStyle=c,e.fillText(t,n,r),e.restore()}var mm={worldW:118,worldH:80,x0:-59,z0:-40,texW:4096,texH:2777};function hm(){let e=mm.texW,t=mm.texH,{canvas:n,ctx:r}=lm(e,t),i=Bp(20270417),a=t=>(t-mm.x0)/mm.worldW*e,o=e=>(e-mm.z0)/mm.worldH*t,s=e/mm.worldW,c=t/mm.worldH,l=e=>e*s,u=e=>e*c,d=r.createLinearGradient(0,0,0,t);d.addColorStop(0,`#0a1d18`),d.addColorStop(.5,`#0c241d`),d.addColorStop(1,`#091a15`),r.fillStyle=d,r.fillRect(0,0,e,t);for(let n=0;n<12;n++){let i=a(-59+118/12*n);r.fillStyle=n%2==0?`rgba(255,255,255,0.018)`:`rgba(0,0,0,0.05)`,r.fillRect(i,0,e/12+1,t)}let f=a(-52.5),p=o(-34),m=l(105),h=u(68);r.save(),r.beginPath(),r.rect(f,p,m,h),r.clip(),r.fillStyle=`#2b7444`,r.fillRect(f,p,m,h);let g=m/20;for(let e=0;e<20;e++){let t=e%2==0,n=r.createLinearGradient(0,p,0,p+h);t?(n.addColorStop(0,`#34834e`),n.addColorStop(.45,`#2f7b48`),n.addColorStop(1,`#286f41`)):(n.addColorStop(0,`#286b3f`),n.addColorStop(.45,`#23623a`),n.addColorStop(1,`#1d5734`)),r.fillStyle=n,r.fillRect(f+e*g,p,g+1,h)}for(let e=0;e<76;e++){let e=a(-52+i()*104),t=o(-34+i()*68),n=l(4+i()*14),s=i()>.44,c=r.createRadialGradient(e,t,0,e,t,n),u=.04+i()*.07;c.addColorStop(0,s?`rgba(176, 255, 158, ${u})`:`rgba(4, 22, 12, ${u*1.8})`),c.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=c,r.fillRect(e-n,t-n,n*2,n*2)}let _=r.createRadialGradient(a(0),o(0),l(4),a(0),o(0),l(68));_.addColorStop(0,`rgba(215, 255, 195, 0.1)`),_.addColorStop(.55,`rgba(190, 245, 175, 0.035)`),_.addColorStop(1,`rgba(0, 0, 0, 0.32)`),r.fillStyle=_,r.fillRect(f,p,m,h);let v=(e,t,n,i,s=`110, 96, 58`)=>{let c=a(e),u=o(t),d=l(n),f=r.createRadialGradient(c,u,0,c,u,d);f.addColorStop(0,`rgba(${s}, ${i})`),f.addColorStop(.55,`rgba(${s}, ${i*.45})`),f.addColorStop(1,`rgba(${s}, 0)`),r.fillStyle=f,r.fillRect(c-d,u-d,d*2,d*2)};v(-49,0,7.5,.22),v(49,0,7.5,.22),v(-41.5,0,5.4,.15),v(41.5,0,5.4,.15),v(0,0,7.5,.12),v(-52.5,-18,4.5,.12),v(-52.5,18,4.5,.12),v(52.5,-18,4.5,.12),v(52.5,18,4.5,.12),v(0,-33.4,8,.1,`18, 46, 28`),v(0,33.4,8,.1,`18, 46, 28`),v(-30,31.5,9,.1,`90, 78, 46`),v(28,31.5,9,.09,`90, 78, 46`),v(-20,-31.5,9,.08,`90, 78, 46`),v(22,-31.5,9,.08,`90, 78, 46`);let y=lm(256,256),b=y.ctx,x=b.createImageData(256,256),S=Bp(77);for(let e=0;e<65536;e++){let t=90+Math.floor(S()*140);x.data[e*4]=t,x.data[e*4+1]=t,x.data[e*4+2]=t,x.data[e*4+3]=255}b.putImageData(x,0,0);let C=r.createPattern(y.canvas,`repeat`);C&&(r.save(),r.globalCompositeOperation=`overlay`,r.globalAlpha=.2,r.fillStyle=C,r.fillRect(f,p,m,h),r.restore());for(let e=0;e<7200;e++){let e=f+i()*m,t=p+i()*h,n=3+i()*9,a=-.5+i()*.9;r.strokeStyle=i()>.5?`rgba(210, 255, 190, ${.018+i()*.03})`:`rgba(4, 24, 12, ${.02+i()*.035})`,r.lineWidth=.7+i()*1.1,r.beginPath(),r.moveTo(e,t),r.lineTo(e+Math.sin(a)*n,t-Math.cos(a)*n),r.stroke()}for(let e=0;e<=20;e++){let t=f+e*g;r.fillStyle=`rgba(8, 32, 18, 0.10)`,r.fillRect(t-1.2,p,2.4,h)}let w=`rgba(248, 247, 240, 0.97)`,T=l(.12);r.strokeStyle=w,r.fillStyle=w,r.lineWidth=T,r.lineJoin=`miter`,r.lineCap=`butt`;let E=(e,t,n,i)=>{r.strokeRect(a(e),o(t),a(n)-a(e),o(i)-o(t))},D=(e,t,n,i)=>{r.beginPath(),r.moveTo(a(e),o(t)),r.lineTo(a(n),o(i)),r.stroke()},O=(e,t,n,i=0,s=Math.PI*2)=>{r.beginPath(),r.arc(a(e),o(t),l(n),i,s),r.stroke()},k=(e,t,n)=>{r.beginPath(),r.arc(a(e),o(t),l(n),0,Math.PI*2),r.fill()};r.save(),r.shadowColor=`rgba(240, 255, 220, 0.32)`,r.shadowBlur=5,E(-52.5,-34,52.5,34),D(0,-34,0,34),O(0,0,9.15),k(0,0,.24),E(-52.5,-20.16,-36,20.16),E(36,-20.16,52.5,20.16),E(-52.5,-9.16,-47,9.16),E(47,-9.16,52.5,9.16),k(-41.5,0,.24),k(41.5,0,.24);let A=Math.acos(5.5/9.15);O(-41.5,0,9.15,-A,A),O(41.5,0,9.15,Math.PI-A,Math.PI+A),O(-52.5,-34,1,0,Math.PI/2),O(52.5,-34,1,Math.PI/2,Math.PI),O(52.5,34,1,Math.PI,Math.PI*1.5),O(-52.5,34,1,Math.PI*1.5,Math.PI*2),r.strokeStyle=`rgba(248, 247, 240, 0.34)`,r.lineWidth=l(.07),r.setLineDash([l(.45),l(.35)]),D(-16,-34.9,16,-34.9),r.setLineDash([]),r.restore(),r.save(),r.globalAlpha=.11,pm(r,`TOUCHLINE`,a(0),o(0)+u(.1),l(13.5),om,800,Math.round(u(2.8)),`#ffffff`,{tracking:l(.35)}),r.restore(),r.restore(),r.strokeStyle=`rgba(0, 0, 0, 0.28)`,r.lineWidth=l(.5),r.strokeRect(f-l(.5),p-l(.5),m+l(1),h+l(1)),r.save(),r.globalAlpha=.34,pm(r,`TOUCHLINE 边线`,a(-25),o(-36.4),l(34),om,800,Math.round(u(1.5)),`#f2efe4`,{tracking:l(.22)}),pm(r,`HUAXIA SUPER LEAGUE`,a(24),o(-36.4),l(32),om,700,Math.round(u(1.3)),`#d2ff5c`,{tracking:l(.3)}),pm(r,`华夏超级联赛`,a(-22),o(36.4),l(26),sm,800,Math.round(u(1.35)),`#f2efe4`,{tracking:l(.25)}),pm(r,`MATCHDAY · 比赛日`,a(23),o(36.4),l(28),om,700,Math.round(u(1.3)),`#f2efe4`,{tracking:l(.26)}),r.restore(),r.save(),r.globalAlpha=.1,r.globalCompositeOperation=`overlay`,C&&(r.fillStyle=C,r.fillRect(0,0,e,t)),r.restore();let j=r.createRadialGradient(e/2,t/2,t*.35,e/2,t/2,e*.68);j.addColorStop(0,`rgba(0,0,0,0)`),j.addColorStop(1,`rgba(0, 0, 0, 0.62)`),r.fillStyle=j,r.fillRect(0,0,e,t);let M=um(n,{anisotropy:16,clamp:!0});return M.name=`pitch`,M}var gm=[`#ecc39f`,`#dfb28a`,`#ce9a6d`,`#b98254`,`#9c6a42`,`#7d5030`,`#5f3c25`,`#f3d2b4`],_m=[`#151b1c`,`#1d2324`,`#12171a`,`#24221f`,`#1a2026`,`#2a2c2a`,`#3a3d38`,`#202b24`];function vm(e){let t=Gp(e);return Wp(e,t>.62?-.4:t>.4?-.28:t>.22?-.12:.05)}function ym(e){let{width:t,height:n,home:r,away:i}=e,a=Bp(e.seed),{canvas:o,ctx:s}=lm(t,n);s.fillStyle=`#070c0d`,s.fillRect(0,0,t,n),s.fillStyle=`#0a1113`,s.fillRect(0,0,t,n);let c=[];for(let e=0;e<21;e++){let t=e/21,r=(e+1)/21,i=n*(.055+.9*t**1.28),a=n*(.055+.9*r**1.28),o=a-i;c.push({baseY:a-1,tall:o*1.35,scale:.72+.34*r})}let l=[r.colors.primary,r.colors.primary,r.colors.primary,r.colors.primary,r.colors.primary,r.colors.secondary,r.colors.accent,r.colors.primary],u=[i.colors.primary,i.colors.primary,i.colors.primary,i.colors.primary,i.colors.secondary,i.colors.accent],d=l.map(vm),f=u.map(vm),p=_m,m=[`#9d9a8c`,`#838a84`,`#8f8c7f`,`#6f7a74`],h=n=>{for(let r of e.aisles){let e=r*t;if(Math.abs(n-e)<t*.0095)return!0}return!1},g=t=>{for(let r of e.walkways){let e=r*n;if(Math.abs(t-e)<n*.026)return!0}return!1},_=s.createLinearGradient(0,0,0,n);_.addColorStop(0,`rgba(4, 9, 10, 0.92)`),_.addColorStop(.16,`rgba(8, 15, 16, 0.35)`),_.addColorStop(1,`rgba(2, 6, 6, 0.22)`),s.fillStyle=_,s.fillRect(0,0,t,n);for(let n=0;n<21;n++){let i=c[n],o=Pp(11.4,20,(n/20)**.9),l=Math.ceil(t/o)+1;if(!g(i.baseY)){n>0&&(s.fillStyle=`rgba(2, 5, 6, 0.46)`,s.fillRect(0,i.baseY-i.tall*.5,t,i.tall*.5+2));for(let t=0;t<l;t++){if(a()<.1)continue;let c=t*o+(a()-.5)*o*.75+n%2*o*.25;if(h(c))continue;let l=i.scale*(.86+a()*.28),u=i.tall*l,g=o*.9*l,_=i.baseY+(a()-.5)*2,v=u*.52,y=u*.18,b,x=a(),S=0;if((e.tileable||e.awayShare>.2)&&(S=0),b=S===0?x<e.homeShare?d[Math.floor(a()*d.length)]:x<e.homeShare+e.awayShare?f[Math.floor(a()*f.length)]:x<e.homeShare+e.awayShare+.06?m[Math.floor(a()*m.length)]:p[Math.floor(a()*p.length)]:p[Math.floor(a()*p.length)],a()<.055){s.strokeStyle=b,s.lineWidth=Math.max(1.5,g*.22),s.lineCap=`round`;let e=g*(.28+a()*.12),t=_-v*.92;s.beginPath(),s.moveTo(c-g*.32,t+u*.12),s.lineTo(c-e,t-u*.26),s.stroke(),s.beginPath(),s.moveTo(c+g*.32,t+u*.12),s.lineTo(c+e,t-u*.26),s.stroke()}s.fillStyle=b,dm(s,c-g*.5,_-v,g,v*1.06,g*.3),s.fill(),s.fillStyle=`rgba(0,0,0,0.3)`,dm(s,c-g*.5,_-v*.4,g,v*.48,g*.22),s.fill(),a()<.4&&(s.fillStyle=a()<.5?`rgba(0,0,0,0.2)`:`rgba(255,246,225,0.07)`,dm(s,c-g*.5,_-v,g,v*1.04,g*.3),s.fill()),s.fillStyle=gm[Math.floor(a()*gm.length)],s.beginPath(),s.arc(c,_-v-y*.62,y,0,Math.PI*2),s.fill(),a()<.86&&(s.fillStyle=a()<.8?`#11100f`:`#3a2a1c`,s.beginPath(),s.arc(c,_-v-y*.82,y*1.02,Math.PI*1.02,Math.PI*1.98),s.fill());let C=a();C<.018?(s.fillStyle=r.colors.accent,s.fillRect(c-g*.42,_-v*.82,g*.84,Math.max(1.6,u*.07))):C<.028&&(s.fillStyle=`#fff3c4`,s.beginPath(),s.arc(c+(a()-.5)*g*.6,_-u*.72,Math.max(.8,g*.09),0,Math.PI*2),s.fill())}}}for(let r of e.aisles){let i=r*t,a=Math.max(9,t*.016),o=e.tileable&&r===0?t-a:i-a/2,c=e.tileable&&r===0?t:i+a/2,l=s.createLinearGradient(o,0,c,0);l.addColorStop(0,`rgba(4, 8, 9, 0.9)`),l.addColorStop(.5,`rgba(22, 30, 31, 0.92)`),l.addColorStop(1,`rgba(4, 8, 9, 0.9)`),s.fillStyle=l,s.fillRect(o,0,c-o,n),s.fillStyle=`rgba(160, 175, 165, 0.16)`;for(let e=0;e<26;e++){let t=n*(.06+.9*(e/26)**1.28);s.fillRect(o+2,t,c-o-4,1.3)}}for(let r of e.walkways){let e=r*n,i=n*.052;s.fillStyle=`rgba(5, 10, 11, 0.94)`,s.fillRect(0,e-i/2,t,i),s.fillStyle=`rgba(190, 205, 195, 0.2)`,s.fillRect(0,e-i/2+1,t,1.5),s.fillStyle=`rgba(0,0,0,0.4)`,s.fillRect(0,e+i/2-2,t,2)}if(e.banners)for(let r of e.banners){let e=r.w*t,i=r.h*n,a=r.x*t-e/2,o=r.y*n-i/2;s.save(),s.shadowColor=`rgba(0,0,0,0.6)`,s.shadowBlur=10,s.shadowOffsetY=3,s.fillStyle=r.bg,dm(s,a,o,e,i,Math.min(6,i*.16)),s.fill(),s.restore(),s.save(),s.beginPath(),dm(s,a,o,e,i,Math.min(6,i*.16)),s.clip();for(let t=0;t<6;t++){let n=a+t/6*e+7;s.fillStyle=t%2==0?`rgba(255,255,255,0.07)`:`rgba(0,0,0,0.16)`,s.fillRect(n,o,e/14,i)}let c=s.createLinearGradient(0,o,0,o+i);c.addColorStop(0,`rgba(255,255,255,0.12)`),c.addColorStop(.45,`rgba(255,255,255,0)`),c.addColorStop(1,`rgba(0,0,0,0.28)`),s.fillStyle=c,s.fillRect(a,o,e,i),s.restore();let l=r.cn?sm:om;pm(s,r.text,r.x*t,r.y*n+1,e*.86,l,r.weight??800,Math.round(i*.62),r.fg,{tracking:r.tracking??(r.cn?4:3),minSize:9}),s.strokeStyle=`rgba(0,0,0,0.35)`,s.lineWidth=2,dm(s,a+1,o+1,e-2,i-2,Math.min(5,i*.14)),s.stroke()}let v=s.createLinearGradient(0,0,0,n*.42);v.addColorStop(0,`rgba(2, 5, 6, 0.96)`),v.addColorStop(.5,`rgba(2, 5, 6, 0.5)`),v.addColorStop(1,`rgba(2, 5, 6, 0)`),s.fillStyle=v,s.fillRect(0,0,t,n*.42);let y=s.createLinearGradient(0,n*.84,0,n);y.addColorStop(0,`rgba(2, 5, 6, 0)`),y.addColorStop(1,`rgba(2, 5, 6, 0.7)`),s.fillStyle=y,s.fillRect(0,n*.84,t,n*.16);let b=s.createLinearGradient(0,0,t,n);return b.addColorStop(0,`rgba(150, 190, 255, 0.06)`),b.addColorStop(.5,`rgba(200, 225, 210, 0.02)`),b.addColorStop(1,`rgba(255, 220, 180, 0.06)`),s.fillStyle=b,s.fillRect(0,0,t,n),um(o,{anisotropy:8,repeat:e.tileable})}function bm(e,t){let n=e.colors.text,r=t.colors.text,i=ym({width:4096,height:512,seed:9101,home:e,away:t,homeShare:.62,awayShare:.11,aisles:[.128,.372,.628,.872],walkways:[.36,.72],banners:[{text:`华夏超级联赛`,x:.16,y:.52,w:.2,h:.105,bg:`#0b1712`,fg:`#d2ff5c`,cn:!0,tracking:8},{text:`TOUCHLINE 边线`,x:.44,y:.5,w:.27,h:.12,bg:e.colors.primary,fg:n,tracking:6},{text:`MATCHDAY`,x:.7,y:.64,w:.12,h:.075,bg:`#ff6a48`,fg:`#1a0c08`,tracking:5},{text:`上海远洋 · 战斗`,x:.78,y:.5,w:.13,h:.08,bg:e.colors.secondary,fg:n,cn:!0,tracking:4},{text:t.name,x:.94,y:.51,w:.1,h:.075,bg:t.colors.primary,fg:r,cn:!0,tracking:3}]}),a=ym({width:2048,height:512,seed:9202,home:e,away:t,homeShare:.74,awayShare:.04,aisles:[.2,.5,.8],walkways:[.38,.74],banners:[{text:e.name,x:.5,y:.52,w:.34,h:.13,bg:e.colors.primary,fg:n,cn:!0,tracking:6},{text:`TOUCHLINE 边线`,x:.16,y:.64,w:.2,h:.085,bg:`#0b1712`,fg:`#d2ff5c`,tracking:4},{text:`WE ARE THE 12TH`,x:.82,y:.64,w:.24,h:.08,bg:`#f2efe4`,fg:`#0b1711`,tracking:4}]}),o=ym({width:2048,height:512,seed:9303,home:e,away:t,homeShare:.07,awayShare:.7,aisles:[.2,.5,.8],walkways:[.38,.74],banners:[{text:t.name,x:.5,y:.52,w:.34,h:.13,bg:t.colors.primary,fg:r,cn:!0,tracking:6},{text:t.code,x:.16,y:.64,w:.16,h:.09,bg:t.colors.secondary,fg:r,tracking:8},{text:`HUAXIA SUPER LEAGUE`,x:.82,y:.64,w:.3,h:.08,bg:`#0b1712`,fg:`#d2ff5c`,tracking:4}]}),s=ym({width:1024,height:512,seed:9404,home:e,away:t,homeShare:.44,awayShare:.08,aisles:[0,.5],walkways:[.42],tileable:!0});return i.name=`crowd-far`,a.name=`crowd-end-home`,o.name=`crowd-end-away`,s.name=`crowd-generic`,{far:i,endHome:a,endAway:o,generic:s}}function xm(e,t){return[{text:`TOUCHLINE`,bg:`#d2ff5c`,fg:`#0b1607`,weight:2},{text:`边线`,bg:`#0b1712`,fg:`#d2ff5c`,weight:.85,cn:!0},{text:`HUAXIA SUPER LEAGUE`,bg:`#f2efe4`,fg:`#0b1712`,weight:3},{text:`华夏超级联赛`,bg:`#ff6a48`,fg:`#180b07`,weight:1.65,cn:!0},{text:`MATCHDAY`,bg:`#0d1a14`,fg:`#f2efe4`,weight:1.5},{text:e.code,bg:e.colors.primary,fg:e.colors.text,weight:.65},{text:`TOUCHLINE 边线`,bg:`#143528`,fg:`#f2efe4`,weight:2.1},{text:t.code,bg:t.colors.primary,fg:t.colors.text,weight:.65}]}function Sm(e,t=4096,n=72,r=5){let{canvas:i,ctx:a}=lm(t,n);a.fillStyle=`#050b0a`,a.fillRect(0,0,t,n);let o=e.reduce((e,t)=>e+t.weight,0),s=0;for(let r=0;r<e.length;r++){let i=e[r],c=i.weight/o*t,l=a.createLinearGradient(0,0,0,n);l.addColorStop(0,Wp(i.bg,.07)),l.addColorStop(.55,i.bg),l.addColorStop(1,Wp(i.bg,-.16)),a.fillStyle=l,a.fillRect(s,0,c,n);let u=a.createLinearGradient(s,0,s+c,0);u.addColorStop(0,`rgba(255,255,255,0.13)`),u.addColorStop(.3,`rgba(255,255,255,0)`),u.addColorStop(.75,`rgba(255,255,255,0)`),u.addColorStop(1,`rgba(255,255,255,0.07)`),a.fillStyle=u,a.fillRect(s,0,c,n),a.fillStyle=`rgba(0,0,0,0.35)`,a.fillRect(s-1,0,2,n);let d=i.cn?sm:om,f=Math.round(n*.62);a.save(),a.shadowColor=i.fg,a.shadowBlur=8,pm(a,i.text,s+c/2,n*.52,c*.86,d,800,f,i.fg,{tracking:i.cn?5:4,minSize:10}),a.restore(),s+=c}a.fillStyle=`rgba(0,0,0,0.10)`;for(let e=0;e<t;e+=4)a.fillRect(e,0,1,n);for(let e=0;e<n;e+=4)a.fillRect(0,e,t,1);let c=a.createLinearGradient(0,0,0,n);c.addColorStop(0,`rgba(0,0,0,0.5)`),c.addColorStop(.14,`rgba(0,0,0,0)`),c.addColorStop(.86,`rgba(0,0,0,0)`),c.addColorStop(1,`rgba(0,0,0,0.55)`),a.fillStyle=c,a.fillRect(0,0,t,n);let l=um(i,{anisotropy:8,clamp:!0});return l.name=`ad-${r}`,l}function Cm(e,t){let n=4096,{canvas:r,ctx:i}=lm(n,80),a=i.createLinearGradient(0,0,0,80);a.addColorStop(0,`#050c0a`),a.addColorStop(.5,`#0a1713`),a.addColorStop(1,`#040a08`),i.fillStyle=a,i.fillRect(0,0,n,80);let o=[{text:`TOUCHLINE 边线`,fg:`#d2ff5c`,family:om,weight:1.5},{text:`华夏超级联赛`,fg:`#f2efe4`,family:sm,weight:1.2},{text:`HUAXIA SUPER LEAGUE`,fg:`#f2efe4`,family:om,weight:1.5},{text:`MATCHDAY`,fg:`#ff6a48`,family:om,weight:.9},{text:`${e.code} vs ${t.code}`,fg:`#d2ff5c`,family:om,weight:.9},{text:`边线`,fg:`#f2efe4`,family:sm,weight:.5}],s=o.reduce((e,t)=>e+t.weight,0),c=0;for(let e of o){let t=e.weight/s*n;pm(i,e.text,c+t/2,41.6,t*.84,e.family,800,48,e.fg,{tracking:5,shadow:e.fg,shadowBlur:7,minSize:10}),i.save(),i.translate(c,40),i.rotate(Math.PI/4),i.fillStyle=`rgba(210,255,92,0.7)`,i.fillRect(-3,-3,6,6),i.restore(),c+=t}i.fillStyle=`rgba(0,0,0,0.12)`;for(let e=0;e<n;e+=4)i.fillRect(e,0,1,80);for(let e=0;e<80;e+=4)i.fillRect(0,e,n,1);let l=i.createLinearGradient(0,0,0,80);l.addColorStop(0,`rgba(0,0,0,0.6)`),l.addColorStop(.2,`rgba(0,0,0,0)`),l.addColorStop(.8,`rgba(0,0,0,0)`),l.addColorStop(1,`rgba(0,0,0,0.6)`),i.fillStyle=l,i.fillRect(0,0,n,80);let u=um(r,{anisotropy:8,clamp:!0});return u.name=`ribbon`,u}function wm(){let{canvas:e,ctx:t}=lm(512,256);t.fillStyle=`#0a0f12`,t.fillRect(0,0,512,256);let n=48.4,r=45.6;for(let e=0;e<5;e++)for(let i=0;i<10;i++){let a=14+i*n+4,o=14+e*r+4;t.save(),t.shadowColor=`rgba(255, 247, 226, 1)`,t.shadowBlur=26;let s=t.createLinearGradient(a,o,a+n-8,o+r-8);s.addColorStop(0,`#ffffff`),s.addColorStop(.5,`#fffaf0`),s.addColorStop(1,`#fff0cc`),t.fillStyle=s,dm(t,a+2,o+2,38.4,35.6,7),t.fill(),t.restore()}t.fillStyle=`rgba(6, 9, 10, 0.85)`,t.fillRect(0,0,512,10),t.fillRect(0,246,512,10);let i=um(e,{anisotropy:4,clamp:!0});return i.name=`floodlight`,i}function Tm(e=.5){let{canvas:t,ctx:n}=lm(256,256),r=n.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.12+e*.1,`rgba(255,255,255,0.82)`),r.addColorStop(.32+e*.12,`rgba(255,255,255,0.36)`),r.addColorStop(.62,`rgba(255,255,255,0.1)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,256,256);let i=um(t,{anisotropy:2,clamp:!0});return i.name=`glow`,i}function Em(){let{canvas:e,ctx:t}=lm(128,128),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(0,0,0,0.92)`),n.addColorStop(.42,`rgba(0,0,0,0.62)`),n.addColorStop(.75,`rgba(0,0,0,0.2)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=um(e,{anisotropy:2,clamp:!0});return r.name=`blob`,r}function Dm(){let{canvas:e,ctx:t}=lm(256,256);t.clearRect(0,0,256,256);let n=t.createRadialGradient(128,128,76.8,128,128,128);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.62,`rgba(255,255,255,0)`),n.addColorStop(.76,`rgba(255,255,255,0.6)`),n.addColorStop(.86,`rgba(255,255,255,1)`),n.addColorStop(.94,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=um(e,{anisotropy:4,clamp:!0});return r.name=`ring`,r}function Om(){let{canvas:e,ctx:t}=lm(512,256),n=Bp(311),r=t.createLinearGradient(0,0,0,256);r.addColorStop(0,`#f6f3e9`),r.addColorStop(.5,`#eeeade`),r.addColorStop(1,`#e4dfd0`),t.fillStyle=r,t.fillRect(0,0,512,256);let i=(e,t)=>({x:(e+180)/360*512,y:(90-t)/180*256}),a=[[0,86],[0,-86],[0,26],[72,26],[144,26],[216,26],[288,26],[36,-26],[108,-26],[180,-26],[252,-26],[324,-26]],o=(e,n,r,a,o=0)=>{let s=[];for(let t=0;t<5;t++){let a=o+t/5*Math.PI*2,c=r,l=e+Math.cos(a)*c*1.25,u=n+Math.sin(a)*c;for(let e of[-512,0,512]){let t=i(l,Mp(u,-88,88));s.push({x:t.x+e,y:t.y})}}t.fillStyle=a;for(let a of[-512,0,512]){t.beginPath();let s=!0;for(let c=0;c<5;c++){let l=o+c/5*Math.PI*2,u=r,d=i(e+Math.cos(l)*u*1.25,Mp(n+Math.sin(l)*u,-88,88)),f=d.x+a;s?(t.moveTo(f,d.y),s=!1):t.lineTo(f,d.y)}t.closePath(),t.fill()}};for(let[e,n]of a){let r=i(e,n);for(let e of[-512,0,512]){let n=t.createRadialGradient(r.x+e,r.y,2,r.x+e,r.y,34);n.addColorStop(0,`rgba(210, 255, 92, 0.42)`),n.addColorStop(1,`rgba(210, 255, 92, 0)`),t.fillStyle=n,t.fillRect(r.x+e-36,r.y-36,72,72)}}for(let[e,t]of a)o(e,t,17,`#0d1b24`,.3);for(let[e,t]of a)o(e,t,8.5,`#173442`,.9);t.strokeStyle=`rgba(20, 34, 40, 0.55)`,t.lineWidth=2.4,t.lineCap=`round`;for(let[e,n]of a)if(!(n<0))for(let r of a){if(r===void 0||r[1]>n)continue;let a=Math.hypot(e-r[0],n-r[1]);if(a>62||a<24)continue;let o=i(e,n),s=i(r[0],r[1]);for(let e of[-512,0,512])t.beginPath(),t.moveTo(o.x+e,o.y),t.quadraticCurveTo((o.x+s.x)/2+e,(o.y+s.y)/2-12,s.x+e,s.y),t.stroke()}for(let e=0;e<420;e++)t.fillStyle=n()>.5?`rgba(20,30,34,0.16)`:`rgba(255,255,255,0.2)`,t.beginPath(),t.arc(n()*512,n()*256,.6+n()*1.2,0,Math.PI*2),t.fill();for(let e of[256,768,-256])pm(t,`TOUCHLINE`,e,133.12,66,om,800,17,`rgba(13, 27, 36, 0.85)`,{tracking:1.5,minSize:8});let s=t.createLinearGradient(0,0,0,256);s.addColorStop(0,`rgba(10, 20, 25, 0.24)`),s.addColorStop(.2,`rgba(10, 20, 25, 0)`),s.addColorStop(.8,`rgba(10, 20, 25, 0)`),s.addColorStop(1,`rgba(10, 20, 25, 0.24)`),t.fillStyle=s,t.fillRect(0,0,512,256);let c=um(e,{anisotropy:8,clamp:!0});return c.name=`ball`,c}function km({style:e,number:t,isGK:n}){let r=1024,{canvas:i,ctx:a}=lm(r,512),o=Bp(1e3+t*37+(n?7919:0)),s=n?e.gkShirt:e.shirt,c=n?Wp(e.gkShirt,Am(n?e.gkShirt:e.shirt,.16)):e.shirtAlt,l=n?`solid`:e.pattern,u=n?Gp(e.gkShirt)>.55?`#0b1712`:`#f2efe4`:e.accent;if(a.fillStyle=s,a.fillRect(0,0,r,512),l===`stripes`){for(let e=0;e<9;e++)e%2!=0&&(a.fillStyle=c,a.fillRect(e*113.77777777777777,0,114.37777777777777,512));a.fillStyle=u,a.globalAlpha=.75,a.fillRect(0,0,5,512),a.fillRect(1019,0,5,512),a.globalAlpha=1}else if(l===`hoops`){for(let e=0;e<7;e++)e%2!=0&&(a.fillStyle=c,a.fillRect(0,e*73.14285714285714,r,73.74285714285713));a.fillStyle=u,a.globalAlpha=.7,a.fillRect(0,266.24,r,5),a.globalAlpha=1}else if(l===`sash`){let e=102.4;a.fillStyle=c;for(let t=0;t<r;t+=2){let n=(t/r*2+.08)%1*512;a.fillRect(t,n-e/2,2.4,e),n-=512,a.fillRect(t,n-e/2,2.4,e)}a.fillStyle=u,a.globalAlpha=.8;for(let t=0;t<r;t+=2){let n=((t/r*2+.08)%1*512+e*.5+5)%512;a.fillRect(t,n,2.2,5)}a.globalAlpha=1}else if(l===`halves`)a.fillStyle=c,a.fillRect(r*.5,0,r*.5,512),a.fillStyle=u,a.globalAlpha=.85,a.fillRect(r*.5-4,0,8,512),a.globalAlpha=1;else if(l===`check`)for(let e=0;e<6;e++)for(let t=0;t<8;t++)(e+t)%2!=0&&(a.fillStyle=c,a.fillRect(t*128,e*85.33333333333333,128.5,85.83333333333333));else a.fillStyle=u,a.globalAlpha=.92,a.fillRect(r*.25-7,0,14,512),a.fillRect(r*.75-7,0,14,512),a.globalAlpha=1;if(n){a.save(),a.globalAlpha=.16,a.fillStyle=`#ffffff`;for(let e=-512;e<1536;e+=110)a.beginPath(),a.moveTo(e,0),a.lineTo(e+46,0),a.lineTo(e+46+512,512),a.lineTo(e+512,512),a.closePath(),a.fill();a.restore(),a.fillStyle=u,a.globalAlpha=.9,a.fillRect(0,30.72,r,9),a.fillRect(0,460.8,r,9),a.globalAlpha=1}let d=lm(128,128),f=d.ctx,p=f.createImageData(128,128);for(let e=0;e<16384;e++){let t=60+Math.floor(o()*160);p.data[e*4]=t,p.data[e*4+1]=t,p.data[e*4+2]=t,p.data[e*4+3]=255}f.putImageData(p,0,0);let m=a.createPattern(d.canvas,`repeat`);m&&(a.save(),a.globalCompositeOperation=`overlay`,a.globalAlpha=.16,a.fillStyle=m,a.fillRect(0,0,r,512),a.restore());let h=a.createLinearGradient(0,0,0,512);h.addColorStop(0,`rgba(255,255,255,0.10)`),h.addColorStop(.32,`rgba(255,255,255,0.03)`),h.addColorStop(.7,`rgba(0,0,0,0.05)`),h.addColorStop(1,`rgba(0,0,0,0.24)`),a.fillStyle=h,a.fillRect(0,0,r,512);for(let e of[r*.25,r*.75]){let t=a.createLinearGradient(e-46,0,e+46,0);t.addColorStop(0,`rgba(0,0,0,0)`),t.addColorStop(.5,`rgba(0,0,0,0.17)`),t.addColorStop(1,`rgba(0,0,0,0)`),a.fillStyle=t,a.fillRect(e-46,0,92,512)}let g=n?e.gkText:e.text,_=n?e.gkTextOutline:e.textOutline,v=String(t);a.save(),a.textAlign=`center`,a.textBaseline=`middle`,a.lineJoin=`round`;let y=204.8;a.font=`900 ${v.length>1?196:226}px ${om}`,cm(a).letterSpacing=`-4px`,a.shadowColor=`rgba(0,0,0,0.35)`,a.shadowBlur=10,a.shadowOffsetY=4,a.strokeStyle=_,a.lineWidth=16,a.strokeText(v,512,y),a.shadowColor=`transparent`,a.shadowBlur=0,a.shadowOffsetY=0,a.fillStyle=g,a.fillText(v,512,y),a.font=`800 40px ${om}`,cm(a).letterSpacing=`8px`,a.fillStyle=g,a.globalAlpha=.92,a.shadowColor=`rgba(0,0,0,0.4)`,a.shadowBlur=6,a.fillText(n?`GK`:e.code,512,71.68),a.restore(),a.fillStyle=`rgba(8, 14, 12, 0.35)`,a.beginPath(),a.ellipse(512,6,78,24,0,0,Math.PI*2),a.fill(),a.fillStyle=u,a.globalAlpha=.9,a.beginPath(),a.ellipse(512,3,88,26,0,0,Math.PI*2),a.fill(),a.globalAlpha=1;let b=um(i,{anisotropy:8,clamp:!0});return b.name=`shirt-${t}`,b}function Am(e,t){return t}function jm(e){let{canvas:t,ctx:n}=lm(128,128);n.clearRect(0,0,128,128);let r=()=>{n.beginPath(),n.moveTo(16,12),n.lineTo(112,12),n.lineTo(112,66),n.quadraticCurveTo(108,104,64,120),n.quadraticCurveTo(20,104,16,66),n.closePath()};r(),n.fillStyle=e.colors.primary,n.fill(),n.save(),r(),n.clip(),n.fillStyle=e.colors.secondary,n.globalAlpha=.9,n.beginPath(),n.moveTo(16,12),n.lineTo(112,12),n.lineTo(112,42),n.lineTo(16,42),n.closePath(),n.fill(),n.globalAlpha=1,n.restore(),r(),n.lineWidth=6,n.strokeStyle=e.colors.accent,n.stroke(),pm(n,e.emblemChar,64,76,74,sm,900,58,e.colors.text,{minSize:22});let i=um(t,{anisotropy:8,clamp:!0});return i.name=`crest`,i}var Mm=1.8,Nm=.94,Pm=.44,Fm=.42,Im=.085,Lm=.105,Rm=.205,zm=.525,Bm=Math.PI*2,Vm=[`#f0c8a2`,`#e4b487`,`#d8a172`,`#c68a5b`,`#b17646`,`#96603a`,`#7a4c2d`,`#5f3b24`,`#3f2818`],Hm=[`#0b0b0d`,`#111012`,`#17130f`,`#241a12`,`#332316`,`#0e0d0e`,`#1b1613`,`#4a3423`],Um=[`#c9a66b`,`#8a5a34`,`#b98b4e`],Wm=[`short`,`short`,`short`,`buzz`,`buzz`,`curly`,`curly`,`long`,`bald`,`bun`],Gm=`bodyY.bodyX.bodyZ.bodyPitch.bodyRoll.torsoLean.torsoTwist.torsoRoll.headPitch.headYaw.footLZ.footLY.footRZ.footRY.legIK.thighL.thighR.kneeL.kneeR.ankleL.ankleR.hipZL.hipZR.armXL.armXR.armZL.armZR.armYL.armYR.elbowL.elbowR`.split(`.`);function Km(){return{bodyY:.935,bodyX:0,bodyZ:0,bodyPitch:0,bodyRoll:0,torsoLean:.06,torsoTwist:0,torsoRoll:0,headPitch:.02,headYaw:0,footLZ:.03,footLY:0,footRZ:-.03,footRY:0,legIK:1,thighL:0,thighR:0,kneeL:.2,kneeR:.2,ankleL:0,ankleR:0,hipZL:-.045,hipZR:.045,armXL:-.06,armXR:-.06,armZL:-.12,armZR:.12,armYL:0,armYR:0,elbowL:-.26,elbowR:-.26}}function Q(e,t){if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<=t[n][0]){let r=Fp((e-t[n-1][0])/Math.max(1e-5,t[n][0]-t[n-1][0]));return Pp(t[n-1][1],t[n][1],r)}return t[t.length-1][1]}function qm(e,t,n,r){let i=(e%Bm+Bm)%Bm,a=.37*Bm;if(i<a){let e=i/a;return{z:Pp(t,-n,e),lift:0}}let o=(i-a)/(Bm-a),s=Fp(o),c=r*Math.max(0,Math.sin(Math.PI*o))**.82;return{z:Pp(-n,t,s),lift:c}}function Jm(e,t,n){let r=Im+n,i=t,a=e-r,o=Math.hypot(i,a),s=.852,c=.08000000000000002;if(o>s){let e=s/Math.max(1e-5,o);i*=e,a*=e,o=s}else if(o<c){let e=c/Math.max(1e-5,o);i*=e,a*=e,o=c}let l=Math.atan2(i,Math.max(.02,a)),u=Mp((Pm*Pm+o*o-Fm*Fm)/(2*Pm*o),-1,1),d=Math.acos(u),f=Mp((.37-o*o)/(2*Pm*Fm),-1,1),p=Math.PI-Math.acos(f);return{thigh:-(l+d),knee:p,ankle:l+d-p+.02}}function Ym(){return{torso:new tl(.178,.142,.54,20,4,!0),pelvis:new tl(.168,.19,.25,16,1,!1),head:new rl(.108,18,14),hairCap:new rl(.115,16,10,0,Bm,0,Math.PI*.56),hairCapThin:new rl(.111,16,10,0,Bm,0,Math.PI*.5),hairBun:new rl(.048,10,8),hairLongBack:new rl(.1,12,10),hairCurl:new rl(.05,9,7),neck:new tl(.047,.052,.11,10,1),shoulder:new rl(.078,12,9),upperArm:new el(.052,.18,4,8),forearm:new el(.04,.2,4,8),shortsLeg:new tl(.092,.084,.19,10,1),thigh:new el(.066,.3,4,10),shin:new el(.054,.3,4,10),boot:new el(.048,.13,4,8),badge:new nl(.075,.085),blob:new nl(1,1),ring:new nl(1,1)}}function Xm(e,t=.72,n={}){return new ml({color:new Qo(e),roughness:t,metalness:.02,...n})}var Zm=new Set([`kick`,`tackle`,`slide`,`dive`,`celebrate`,`down`,`throw`]),Qm=class{id;group;team;number;isGK;isUser;rigRoot;bodyRoot;torsoGroup;headPivot;legL;legR;kneeL;kneeR;ankleL;ankleR;armL;armR;elbowL;elbowR;ring;ringUserMat;ringCarrierMat;ringCarrierUserMat;torsoMat;torsoTexture;badges=[];seed;scale;hairStyle;cur;target;state=`idle`;stateT=0;phase=0;facing=0;yawSpeed=0;px=0;pz=0;speed=0;stamina=80;initialized=!1;diveSide=1;diveDist=1;lastX=0;lastZ=0;frameTime=0;headYaw=0;jumpSeed=0;constructor(e,t,n,r){this.id=e.id,this.team=e.team,this.number=e.number,this.isGK=e.isGK,this.isUser=e.team===t.userSide;let i=zp(e.id,3),a=zp(e.id,17),o=zp(e.id,29),s=zp(e.id,41),c=zp(e.id,53),l=zp(e.id,67);this.seed=i*10,this.jumpSeed=a*Bm;let u=e.team===`home`?t.homeKit:t.awayKit,d=e.team===`home`?r.home:r.away,f=am(u,c),p=this.isGK?1.84+a*.07:1.72+a*.16;this.scale=p/Mm;let m=.92+o*.16,h=Vm[Math.floor(s**.9*Vm.length)],g=this.isGK&&l<.35?`buzz`:Wm[Math.floor(c*Wm.length)];this.hairStyle=g;let _=l<.055?Um[Math.floor(s*Um.length)]:Hm[Math.floor(o*Hm.length)],v=r.skin(h),y=r.hair(_),b=r.boot(f),x=this.isGK?d.gkShirt:d.shirt,S=this.isGK?d.gkShorts:d.shorts,C=this.isGK?d.gkSocks:d.socks,w=this.isGK?`gk`:`out`,T=d.torso.get(w);this.torsoTexture=km({style:u,number:e.number,isGK:this.isGK}),T=new ml({map:this.torsoTexture,roughness:.76,metalness:.02}),this.torsoMat=T,this.group=new Go,this.group.name=`player-${e.id}`,this.rigRoot=new Go,this.rigRoot.scale.setScalar(this.scale),this.group.add(this.rigRoot);let E=new X(n.blob,r.blobMat);E.rotation.x=-Math.PI/2,E.position.set(-.09,.014,-.09),E.scale.set(1.5,1.08,1),E.renderOrder=1,this.group.add(E),this.ringUserMat=r.ringUserMat,this.ringCarrierMat=r.ringCarrierMat,this.ringCarrierUserMat=r.ringCarrierUserMat,this.ring=new X(n.ring,this.ringUserMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.026,this.ring.renderOrder=2,this.ring.visible=!1,this.group.add(this.ring),this.bodyRoot=new Go,this.bodyRoot.position.set(0,Nm,0),this.rigRoot.add(this.bodyRoot),this.torsoGroup=new Go,this.bodyRoot.add(this.torsoGroup);let D=new X(n.torso,T);D.position.y=.32,D.scale.set(m,1,.66*m),D.castShadow=!0,this.torsoGroup.add(D);for(let e of[-1,1]){let t=new X(n.shoulder,x);t.position.set(e*.187*m,zm,0),t.scale.set(1.02*m,.9,.92*m),this.torsoGroup.add(t)}let O=new X(n.neck,v);O.position.set(0,.6,.008),this.torsoGroup.add(O),this.headPivot=new Go,this.headPivot.position.set(0,.635,.012),this.torsoGroup.add(this.headPivot);let k=new X(n.head,v);k.position.set(0,.095,.008),k.scale.set(.92,1.06,.96),k.castShadow=!0,this.headPivot.add(k);let A=new J(0,.095,.008);if(g===`short`){let e=new X(n.hairCap,y);e.position.set(A.x,A.y+.014,A.z-.012),e.scale.set(.97,1.03,1),e.rotation.x=-.2,e.castShadow=!0,this.headPivot.add(e)}else if(g===`buzz`){let e=new X(n.hairCapThin,y);e.position.set(A.x,A.y+.015,A.z-.008),e.scale.set(.955,1,.97),e.rotation.x=-.16,e.castShadow=!0,this.headPivot.add(e)}else if(g===`curly`)for(let[e,t,r]of[[0,.1,-.015],[.06,.075,-.03],[-.06,.075,-.03],[0,.065,-.075],[.055,.055,.045],[-.055,.055,.045],[0,.115,.02]]){let i=new X(n.hairCurl,y);i.position.set(A.x+e,A.y+t,A.z+r),i.scale.set(1,.9,1),i.castShadow=!0,this.headPivot.add(i)}else if(g===`long`){let e=new X(n.hairCap,y);e.position.set(A.x,A.y+.014,A.z-.012),e.scale.set(.98,1.03,1),e.rotation.x=-.24,e.castShadow=!0,this.headPivot.add(e);let t=new X(n.hairLongBack,y);t.position.set(A.x,A.y-.04,A.z-.062),t.scale.set(.94,1.3,.62),t.castShadow=!0,this.headPivot.add(t)}else if(g===`bun`){let e=new X(n.hairCap,y);e.position.set(A.x,A.y+.014,A.z-.012),e.scale.set(.97,1.03,1),e.rotation.x=-.2,e.castShadow=!0,this.headPivot.add(e);let t=new X(n.hairBun,y);t.position.set(A.x,A.y+.085,A.z-.085),t.castShadow=!0,this.headPivot.add(t)}if(!this.isGK||s>.35){let e=new X(n.badge,d.crest);e.position.set(-.062,.435,.103+.02*m),e.scale.setScalar(.9),e.renderOrder=1,this.torsoGroup.add(e),this.badges.push(e)}this.armL=new Go,this.armR=new Go,this.armL.position.set(-.205*m,zm,0),this.armR.position.set(Rm*m,zm,0),this.torsoGroup.add(this.armL,this.armR);let j=e=>{let t=new X(n.upperArm,x);t.position.y=-.145,t.scale.set(m,1,m),t.castShadow=!0,e.add(t);let r=new Go;r.position.y=-.285,e.add(r);let i=new X(n.forearm,v);return i.position.y=-.135,i.scale.set(m,1,m),r.add(i),r};this.elbowL=j(this.armL),this.elbowR=j(this.armR);let M=new X(n.pelvis,S);M.position.y=-.018,M.scale.set(m,1,.72*m),M.castShadow=!0,this.bodyRoot.add(M);let N=e=>{let t=new Go;t.position.set(e*Lm*m,0,0),this.bodyRoot.add(t);let r=new X(n.shortsLeg,S);r.position.y=-.075,r.scale.set(m,1,.88*m),r.castShadow=!0,t.add(r);let i=new X(n.thigh,v);i.position.y=-.225,i.scale.set(m,1,m),i.castShadow=!0,t.add(i);let a=new Go;a.position.y=-.44,t.add(a);let o=new X(n.shin,C);o.position.y=-.21,o.scale.set(m,1,m),o.castShadow=!0,a.add(o);let s=new Go;s.position.y=-.42,a.add(s);let c=new X(n.boot,b);return c.rotation.x=Math.PI/2,c.position.set(0,-.042,.062),c.scale.set(1.06*m,1.1,1.06*m),s.add(c),{leg:t,knee:a,ankle:s}},P=N(-1),ee=N(1);this.legL=P.leg,this.kneeL=P.knee,this.ankleL=P.ankle,this.legR=ee.leg,this.kneeR=ee.knee,this.ankleR=ee.ankle,this.cur=Km(),this.target=Km(),this.facing=e.facing,this.px=e.x,this.pz=e.y,this.lastX=e.x,this.lastZ=e.y,this.stamina=e.stamina,this.speed=e.speed,this.group.position.set(e.x,0,e.y),this.group.rotation.y=Math.PI/2-this.facing,this.applyPose()}dispose(){this.torsoTexture.dispose(),this.torsoMat.dispose(),this.badges,this.hairStyle,this.seed}resolveState(e,t){let n=e.state,r=e.speed;return Zm.has(n)?n:t?r>6.8?`sprint`:r>.6?`dribble`:n===`idle`?`idle`:`dribble`:r>6.7?`sprint`:r>1.15?`run`:`idle`}update(e,t,n,r,i,a){let o=Math.min(.05,Math.max(1e-4,n));this.frameTime=r;let s=this.resolveState(e,i);if(s!==this.state){let n=this.state;if(this.state=s,this.stateT=0,s===`dive`){let n=t.x-e.x,r=t.y-e.y,i=n*Math.sin(this.facing)-r*Math.cos(this.facing);this.diveSide=i>=0?1:-1,this.diveDist=Mp(Math.abs(i)/2.2,.45,1)}s===`celebrate`&&n!==`celebrate`&&(this.jumpSeed=(this.jumpSeed+1.7)%Bm)}else this.stateT+=o;let c=this.stateT,l=e.x,u=e.y;this.initialized?Math.hypot(l-this.px,u-this.pz)>9?(this.px=l,this.pz=u):(this.px=Ip(this.px,l,28,o),this.pz=Ip(this.pz,u,28,o)):(this.px=l,this.pz=u,this.lastX=l,this.lastZ=u,this.speed=e.speed,this.facing=e.facing,this.initialized=!0);let d=Math.hypot(l-this.lastX,u-this.lastZ)/o;this.lastX=l,this.lastZ=u;let f=Mp(Math.max(e.speed,Math.min(d*.86,9.6)),0,10);this.speed=Ip(this.speed,f,12,o),this.stamina=Ip(this.stamina,e.stamina,2,o);let p=e.facing,m=this.state===`run`||this.state===`sprint`||this.state===`dribble`;if(m&&e.speed>.9){let t=Math.atan2(e.vy,e.vx);p=Math.abs(Lp(t-e.facing))<1.9?t:e.facing}this.facing=Rp(this.facing,p,11,o),this.group.position.set(this.px,0,this.pz);let h=Math.PI/2-this.facing;this.group.rotation.y=h,this.yawSpeed;let g=this.speed,_=0;m||this.state===`celebrate`&&g>1.4?(_=Mp((.92+.132*g)*(this.state===`dribble`?1.09:this.state===`sprint`?1.04:1),.95,2.35),this.phase=(this.phase+_*Bm*o)%Bm):this.state;let v=0;if(this.state===`idle`||m||this.state===`tackle`||this.state===`throw`?(v=Mp(-Lp(Math.atan2(t.y-this.pz,t.x-this.px)-this.facing)*.6,-.62,.62),m&&(v*=.55)):this.state===`dive`?v=.22*this.diveSide:this.state===`down`&&(v=.18),this.headYaw=Rp(this.headYaw,v,7,o),this.target=this.computePose(c,r,g,this.stamina,i),this.poseReady)for(let e of Gm){let t=e===`footLZ`||e===`footLY`||e===`footRZ`||e===`footRY`?26:e===`legIK`?20:19;this.cur[e]=Ip(this.cur[e],this.target[e],t,o)}else{for(let e of Gm)this.cur[e]=this.target[e];this.poseReady=!0}this.cur.headYaw=this.headYaw,this.applyPose();let y=this.isUser||i;if(this.ring.visible=y,y){this.ring.material=i?this.isUser?this.ringCarrierUserMat:this.ringCarrierMat:this.ringUserMat;let e=i?1.72+.09*Math.sin(r*5.5+this.seed):1.38;this.ring.scale.setScalar(e),this.ring.position.y=.026}}poseReady=!1;computePose(e,t,n,r,i){let a=Km(),o=this.seed,s=this.state,c=Mp(n,0,9.4),l=Np((62-r)/62),u=this.phase;if(s===`idle`){let e=Math.sin(t*1.3+o*1.7),n=Math.sin(t*1.75+o*2.3);return a.bodyY=.925+.008*n-.012*l,a.torsoLean=.055+.02*n+.05*l,a.torsoRoll=.026*e,a.torsoTwist=.035*Math.sin(t*.55+o*3),a.footLZ=.05+.01*e,a.footRZ=-.045,a.hipZL=-.055,a.hipZR=.055,a.armXL=-.06+.045*Math.sin(t*1.05+o*5),a.armXR=-.06-.045*Math.sin(t*1.05+o*5),a.armZL=-.14,a.armZR=.14,a.elbowL=-.32-.08*l,a.elbowR=-.32-.08*l,a.headPitch=.03+.02*n,a}if(s===`run`||s===`sprint`||s===`dribble`){let e=s===`dribble`,t=s===`sprint`,n=e?.86:t?1.06:1,r=(.155+c*.02)*(e?.86:1),i=(.185+c*.018)*(e?.88:1),o=Mp(.11+c*.03,.1,.4)*(1-.16*l)*(e?.82:t?1.08:1),d=qm(u,r,i,o),f=qm(u+Math.PI,r,i,o);a.footLZ=d.z,a.footLY=d.lift,a.footRZ=f.z,a.footRY=f.lift,a.hipZL=-.03,a.hipZR=.03,a.bodyY=.876-c/9*.014-.012*l+.018*Math.cos(2*u+.35),a.torsoLean=.09+c*.023+(e?.05:t?.03:0)+.07*l,a.torsoTwist=.12*Math.sin(u)*(.8+c*.03)+(e?.05:0),a.torsoRoll=.042*Math.sin(u+.5),a.headPitch=-a.torsoLean*.52+(e?.12:.03);let p=(e?.68:t?1.12:1)*(.3+.058*c)*(1-.16*l)*n;return a.armXL=p*Math.cos(u)-.06,a.armXR=-p*Math.cos(u)-.06,a.armZL=-(e?.27:.16),a.armZR=e?.27:.16,a.elbowL=-1.02-c*.045-(e?.08:0),a.elbowR=a.elbowL,a}if(s===`kick`)return a.footLZ=Q(e,[[0,.04],[.17,.21],[.32,.19],[.55,.17]]),a.footLY=0,a.footRZ=Q(e,[[0,.02],[.17,-.33],[.3,.36],[.5,.43]]),a.footRY=Q(e,[[0,0],[.17,.23],[.3,.035],[.5,.46],[.8,.44]]),a.bodyY=Q(e,[[0,.92],[.16,.865],[.3,.85],[.5,.9]]),a.torsoLean=Q(e,[[0,.07],[.17,.15],[.3,.34],[.5,.2],[.8,.16]]),a.torsoTwist=Q(e,[[0,.02],[.17,.3],[.3,-.32],[.5,-.15],[.8,-.1]]),a.torsoRoll=Q(e,[[0,0],[.17,-.09],[.3,.11],[.5,.06]]),a.headPitch=.08,a.armXL=Q(e,[[0,-.06],[.17,-.68],[.3,.38],[.5,.12],[.8,.06]]),a.armZL=Q(e,[[0,-.12],[.17,-.58],[.3,-.74],[.5,-.56]]),a.armXR=Q(e,[[0,-.06],[.17,.52],[.3,-.62],[.5,-.68]]),a.armZR=Q(e,[[0,.12],[.17,.42],[.3,.3],[.5,.36]]),a.elbowL=-.82,a.elbowR=-.86,a.hipZL=-.07,a.hipZR=.02,a;if(s===`tackle`)return a.bodyY=Q(e,[[0,.9],[.12,.75],[.3,.7],[.55,.74]]),a.torsoLean=Q(e,[[0,.1],[.12,.52],[.3,.44],[.55,.46]]),a.torsoTwist=Q(e,[[0,0],[.12,.26],[.3,.1]]),a.torsoRoll=Q(e,[[0,0],[.12,-.07],[.3,.05]]),a.footLZ=Q(e,[[0,.02],[.12,-.31],[.3,-.29]]),a.footRZ=Q(e,[[0,.02],[.12,.37],[.3,.42],[.55,.4]]),a.footLY=0,a.footRY=0,a.armXL=Q(e,[[0,-.06],[.12,-.55],[.3,-.22]]),a.armZL=Q(e,[[0,-.12],[.12,-.92],[.3,-.78]]),a.armXR=Q(e,[[0,-.06],[.12,.46],[.3,.16]]),a.armZR=Q(e,[[0,.12],[.12,.78],[.3,.62]]),a.elbowL=-.62,a.elbowR=-.62,a.headPitch=-.12,a.hipZL=-.06,a.hipZR=.06,a;if(s===`slide`)return a.legIK=0,a.bodyY=Q(e,[[0,.8],[.1,.54],[.26,.34],[.7,.32]]),a.bodyPitch=Q(e,[[0,-.3],[.1,-.86],[.26,-1.27],[.7,-1.31]]),a.bodyRoll=Q(e,[[0,0],[.16,.18],[.5,.24]]),a.bodyZ=Q(e,[[0,0],[.2,-.06],[.7,-.08]]),a.torsoLean=.16,a.torsoTwist=.22,a.torsoRoll=.12,a.thighL=Q(e,[[0,-.25],[.2,-.42]]),a.kneeL=Q(e,[[0,.45],[.2,.78]]),a.thighR=Q(e,[[0,-.1],[.2,-.04]]),a.kneeR=Q(e,[[0,.25],[.2,.16]]),a.ankleL=1.22,a.ankleR=1.32,a.hipZL=-.16,a.hipZR=.18,a.armXL=Q(e,[[0,-.1],[.2,.4]]),a.armZL=Q(e,[[0,-.12],[.2,-.58]]),a.armXR=Q(e,[[0,-.1],[.2,-.42]]),a.armZR=Q(e,[[0,.12],[.2,.9]]),a.elbowL=-.5,a.elbowR=-.75,a.headPitch=.46,a;if(s===`dive`){a.legIK=0;let t=this.diveSide,n=Mp(this.diveDist,.5,1);return a.bodyY=Q(e,[[0,.88],[.14,.79],[.32,.87],[.55,.68],[.82,.43],[1,.4]]),a.bodyRoll=Q(e,[[0,.05*t],[.14,.28*t],[.34,+t*(.7+.3*n)],[.72,1.44*t],[1,1.47*t]]),a.bodyPitch=Q(e,[[0,.06],[.3,-.12],[.7,-.06]]),a.bodyX=Q(e,[[0,0],[.35,.12*t],[1,.26*t]]),a.bodyZ=.02,a.torsoLean=.08,a.torsoRoll=.16*t,a.torsoTwist=.06*t,a.thighL=Q(e,[[0,-.1],[.3,-.34],[.8,-.2]]),a.kneeL=Q(e,[[0,.5],[.3,.74],[.8,.62]]),a.thighR=Q(e,[[0,-.1],[.3,.12],[.8,.2]]),a.kneeR=Q(e,[[0,.5],[.3,.36],[.8,.42]]),a.ankleL=.35,a.ankleR=.35,a.hipZL=-.14,a.hipZR=.14,a.armXL=Q(e,[[0,-.12],[.26,-.48],[.7,-.3]]),a.armXR=Q(e,[[0,-.12],[.26,-.42],[.7,-.26]]),a.armZL=Q(e,[[0,-.12],[.26,1.72*t],[.7,1.92*t]]),a.armZR=Q(e,[[0,.12],[.26,1.6*t],[.7,1.8*t]]),a.armYL=0,a.armYR=0,a.elbowL=Q(e,[[0,-.42],[.3,-.18]]),a.elbowR=Q(e,[[0,-.42],[.3,-.22]]),a.headPitch=-.18,a}if(s===`celebrate`){if(n>1.6){let t=.17+c*.012,n=.2+c*.012,r=qm(u,t,n,.24),i=qm(u+Math.PI,t,n,.24);a.footLZ=r.z,a.footLY=r.lift,a.footRZ=i.z,a.footRY=i.lift,a.bodyY=.89+.02*Math.cos(2*u),a.torsoLean=.04,a.torsoTwist=.08*Math.sin(u),a.armXL=-2.55+.16*Math.sin(e*8+this.jumpSeed),a.armXR=-2.55-.16*Math.sin(e*8+this.jumpSeed),a.armZL=-.42,a.armZR=.42,a.elbowL=-.36,a.elbowR=-.36,a.headPitch=-.2,a.torsoRoll=.05*Math.sin(u)}else{let t=Math.max(0,Math.sin(e*5.4+this.jumpSeed*.2));a.bodyY=.9+.09*t,a.torsoLean=-.05+.06*t,a.torsoTwist=.14*Math.sin(e*4.2+this.jumpSeed),a.torsoRoll=.06*Math.sin(e*3.1+this.jumpSeed),a.footLZ=.07,a.footRZ=-.07,a.footLY=.03*t,a.footRY=.03*t,a.hipZL=-.12,a.hipZR=.12,a.armXL=-2.62+.18*Math.sin(e*8.5+this.jumpSeed),a.armXR=-2.62-.18*Math.sin(e*8.5+this.jumpSeed),a.armZL=-(.34+.14*Math.sin(e*7+this.jumpSeed)),a.armZR=.34+.14*Math.sin(e*7+this.jumpSeed),a.armYL=.1*Math.sin(e*6),a.armYR=-.1*Math.sin(e*6),a.elbowL=-.32,a.elbowR=-.32,a.headPitch=-.24}return a}if(s===`down`){a.legIK=0;let e=Math.sin(t*1.9+o*2.1);return a.bodyY=.175+.008*e,a.bodyPitch=-1.46,a.bodyRoll=.13+.02*e,a.bodyZ=0,a.bodyX=.02,a.torsoLean=.08,a.torsoTwist=.2,a.torsoRoll=.1,a.thighL=-.36,a.kneeL=.56,a.thighR=.08,a.kneeR=.3,a.ankleL=1.06,a.ankleR=.94,a.hipZL=-.26,a.hipZR=.3,a.armXL=-.12+.04*e,a.armZL=-.98,a.armXR=-.08-.04*e,a.armZR=.88,a.elbowL=-.34,a.elbowR=-.42,a.headPitch=.24,a}return s===`throw`&&(a.footLZ=.15,a.footRZ=-.19,a.footLY=0,a.footRY=0,a.bodyY=Q(e,[[0,.93],[.18,.9],[.38,.88],[.7,.91]]),a.torsoLean=Q(e,[[0,.04],[.16,-.14],[.34,.3],[.6,.16]]),a.torsoTwist=Q(e,[[0,.02],[.16,.12],[.34,-.18],[.6,-.06]]),a.armXL=Q(e,[[0,-.1],[.16,-2.7],[.32,-1.05],[.58,-.75]]),a.armXR=Q(e,[[0,-.1],[.16,-2.7],[.32,-1.05],[.58,-.75]]),a.armZL=Q(e,[[0,-.12],[.16,-.28],[.32,-.16]]),a.armZR=Q(e,[[0,.12],[.16,.28],[.32,.16]]),a.elbowL=Q(e,[[0,-.3],[.16,-1.15],[.32,-.22],[.6,-.3]]),a.elbowR=a.elbowL,a.headPitch=Q(e,[[0,.02],[.16,-.2],[.34,.08]]),a.hipZL=-.06,a.hipZR=.06),a}applyPose(){let e=this.cur;this.bodyRoot.position.set(e.bodyX,e.bodyY,e.bodyZ),this.bodyRoot.rotation.set(e.bodyPitch,0,e.bodyRoll),this.torsoGroup.rotation.set(e.torsoLean,e.torsoTwist,e.torsoRoll),this.headPivot.rotation.set(e.headPitch,e.headYaw,0);let t=Np(e.legIK),n=Jm(e.bodyY,e.footLZ,e.footLY),r=Jm(e.bodyY,e.footRZ,e.footRY),i=Pp(e.thighL,n.thigh,t),a=Pp(e.thighR,r.thigh,t),o=Pp(e.kneeL,n.knee,t),s=Pp(e.kneeR,r.knee,t),c=Pp(e.ankleL,n.ankle,t),l=Pp(e.ankleR,r.ankle,t);this.legL.rotation.set(i,0,e.hipZL),this.legR.rotation.set(a,0,e.hipZR),this.kneeL.rotation.x=o,this.kneeR.rotation.x=s,this.ankleL.rotation.x=c,this.ankleR.rotation.x=l,this.armL.rotation.set(e.armXL,e.armYL,e.armZL),this.armR.rotation.set(e.armXR,e.armYR,e.armZR),this.elbowL.rotation.x=e.elbowL,this.elbowR.rotation.x=e.elbowR}};function $m(e,t,n){let r=new Dc({map:n,transparent:!0,alphaTest:.25,toneMapped:!0,color:0xffffff,side:2,depthWrite:!1});return{shirt:Xm(e.shirt,.76),gkShirt:Xm(e.gkShirt,.74),shorts:Xm(e.shorts,.78),socks:Xm(e.socks,.82),gkShorts:Xm(e.gkShorts,.78),gkSocks:Xm(e.gkSocks,.82),crest:r,torso:new Map}}var eh=class{group;geo;mats;opts;rigs=new Map;disposed=!1;userSide;constructor(e){this.opts=e,this.userSide=e.userSide,this.group=new Go,this.group.name=`players`,this.geo=Ym();let t=new Map,n=new Map,r=new Map,i=e=>{let n=t.get(e);return n||(n=Xm(e,.62,{metalness:0}),t.set(e,n)),n},a=e=>{let t=n.get(e);return t||(t=Xm(e,.86,{metalness:0}),n.set(e,t)),t},o=e=>{let t=r.get(e);return t||(t=Xm(e,.42,{metalness:.08}),r.set(e,t)),t},s=new Dc({map:e.blobTex,transparent:!0,opacity:.46,depthWrite:!1,color:0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}),c=(t,n)=>new Dc({map:e.ringTex,color:t,transparent:!0,opacity:n,blending:2,depthWrite:!1,toneMapped:!1,side:2}),l=jm(e.homeClub),u=jm(e.awayClub),d=$m(e.homeKit,this.geo,l),f=$m(e.awayKit,this.geo,u),p=c(0xd2ff5c,.6),m=c(0xfff6dd,.95),h=c(0xd2ff5c,1);this.mats={skin:i,hair:a,boot:o,blobMat:s,ringUserMat:p,ringCarrierMat:m,ringCarrierUserMat:h,home:d,away:f,dispose:()=>{for(let e of t.values())e.dispose();for(let e of n.values())e.dispose();for(let e of r.values())e.dispose();s.dispose(),p.dispose(),m.dispose(),h.dispose();for(let e of[d,f]){e.shirt.dispose(),e.gkShirt.dispose(),e.shorts.dispose(),e.socks.dispose(),e.gkShorts.dispose(),e.gkSocks.dispose(),e.crest.dispose();for(let t of e.torso.values())t.dispose()}l.dispose(),u.dispose()}}}setTeams(e,t,n,r,i){this.userSide=i}update(e,t,n,r){if(this.disposed)return;let i=new Set,a=e.ball.ownerId;for(let o of e.players){i.add(o.id);let s=this.rigs.get(o.id);s||(s=new Qm(o,this.opts,this.geo,this.mats),this.rigs.set(o.id,s),this.group.add(s.group)),s.update(o,e.ball,t,n,a===o.id,r)}if(this.rigs.size!==i.size)for(let[e,t]of[...this.rigs])i.has(e)||(this.group.remove(t.group),t.dispose(),this.rigs.delete(e))}dispose(){for(let e of this.rigs.values())this.group.remove(e.group),e.dispose();this.rigs.clear();for(let e of Object.values(this.geo))e.dispose();this.mats.dispose()}},th=[[-60,-41],[60,-41],[61.5,-37],[61.5,37],[60,47],[-60,47],[-61.5,37],[-61.5,-37]],nh=[[-74,-55],[74,-55],[78,-46],[78,46],[74,63],[-74,63],[-78,46],[-78,-46]],rh=th.map((e,t)=>({a:e,b:th[(t+1)%8],a2:nh[t],b2:nh[(t+1)%8]})),ih=12.2,ah=13.6,oh=2,sh=11.6,ch=13.6,lh=16.4;function uh(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(!t)throw Error(`2D canvas unavailable`);t.clearRect(0,0,64,64),t.strokeStyle=`rgba(246, 248, 242, 0.95)`,t.lineWidth=2.2,t.beginPath(),t.moveTo(1,0),t.lineTo(1,64),t.moveTo(0,1),t.lineTo(64,1),t.stroke(),t.fillStyle=`rgba(246, 248, 242, 0.9)`,t.fillRect(0,0,3,3);let n=new Yc(e);return n.colorSpace=ea,n.wrapS=Mr,n.wrapT=Mr,n.anisotropy=4,n.needsUpdate=!0,n}function dh(){let e=1024,t=document.createElement(`canvas`);t.width=e,t.height=512;let n=t.getContext(`2d`);if(!n)throw Error(`2D canvas unavailable`);let r=Bp(4411),i=n.createLinearGradient(0,0,0,512);i.addColorStop(0,`#02050a`),i.addColorStop(.3,`#050c14`),i.addColorStop(.52,`#0a1722`),i.addColorStop(.66,`#122733`),i.addColorStop(.74,`#1b3540`),i.addColorStop(.8,`#1d3338`),i.addColorStop(1,`#060c0c`),n.fillStyle=i,n.fillRect(0,0,e,512);let a=n.createLinearGradient(0,296.96,0,419.84);a.addColorStop(0,`rgba(255, 190, 120, 0)`),a.addColorStop(.55,`rgba(255, 186, 112, 0.11)`),a.addColorStop(1,`rgba(255, 170, 100, 0)`),n.fillStyle=a,n.fillRect(0,281.6,e,163.84);for(let t=0;t<16;t++){let t=512*(.18+r()*.36),i=160+r()*420,a=r()*e,o=n.createLinearGradient(a,t,a+i,t);o.addColorStop(0,`rgba(70, 100, 120, 0)`),o.addColorStop(.5,`rgba(80, 110, 128, ${.04+r()*.05})`),o.addColorStop(1,`rgba(70, 100, 120, 0)`),n.fillStyle=o,n.fillRect(a,t,i,6+r()*20)}for(let t=0;t<160;t++){let t=r()*e,i=r()*512*.46;n.fillStyle=`rgba(220, 235, 255, ${.15+r()*.5})`,n.beginPath(),n.arc(t,i,.5+r()*.9,0,Math.PI*2),n.fill()}let o=n.createLinearGradient(0,419.84,0,512);o.addColorStop(0,`rgba(3, 7, 7, 0)`),o.addColorStop(1,`rgba(3, 7, 7, 0.9)`),n.fillStyle=o,n.fillRect(0,409.6,e,102.4);let s=new Yc(t);return s.colorSpace=ea,s.wrapS=Mr,s.anisotropy=4,s.needsUpdate=!0,s}function fh(e,t,n,r,i,a,o,s=0,c=1,l=24){let u=[],d=[],f=[],p=Math.max(1,l);for(let l=0;l<=r;l++){let f=l/r,m=f**+i,h=t+(n-t)*m,g=e.a[0]+(e.a2[0]-e.a[0])*f,_=e.a[1]+(e.a2[1]-e.a[1])*f,v=e.b[0]+(e.b2[0]-e.b[0])*f,y=e.b[1]+(e.b2[1]-e.b[1])*f;for(let e=0;e<=p;e++){let t=e/p;u.push(g+(v-g)*t,h,_+(y-_)*t),d.push(a+(o-a)*t,s+(c-s)*f)}}for(let e=0;e<r;e++)for(let t=0;t<p;t++){let n=e*(p+1)+t,r=n+1,i=n+(p+1),a=i+1;f.push(n,r,i,r,a,i)}let m=new Ys;return m.setAttribute(`position`,new Ls(u,3)),m.setAttribute(`uv`,new Ls(d,2)),m.setIndex(f),m.computeVertexNormals(),m}function ph(e,t,n,r,i=0,a=12){let o=(e[0]+t[0])/2,s=(e[1]+t[1])/2,c=-o,l=-s,u=Math.hypot(c,l)||1;c/=u,l/=u;let d=e[0]+c*i,f=e[1]+l*i,p=t[0]+c*i,m=t[1]+l*i,h=Math.max(1,a),g=[],_=[],v=[];for(let e=0;e<=h;e++){let t=e/h,i=d+(p-d)*t,a=f+(m-f)*t;if(g.push(i,n,a,i,r,a),_.push(t,0,t,1),e<h){let t=e*2;v.push(t,t+2,t+1,t+1,t+2,t+3)}}let y=new Ys;return y.setAttribute(`position`,new Ls(g,3)),y.setAttribute(`uv`,new Ls(_,2)),y.setIndex(v),y.computeVertexNormals(),y}function mh(e,t,n=2.6){let r=new nl(e,t),i=r.getAttribute(`uv`);for(let r=0;r<i.count;r++)i.setXY(r,i.getX(r)*e*n,i.getY(r)*t*n);return i.needsUpdate=!0,r}function hh(e){let{homeClub:t,awayClub:n}=e,r=new Go;r.name=`stadium`;let i=[],a=[],o=e=>(i.push(e),e),s=e=>(a.push(e),e),c=e=>(a.push(e),e),l=o(dh()),u=new X(s(new rl(330,40,24)),c(new Dc({map:l,side:1,fog:!1,depthWrite:!1,toneMapped:!1})));u.name=`sky`,u.renderOrder=-20,r.add(u);let d=c(new ml({map:o(hm()),roughness:.9,metalness:0,envMapIntensity:.3})),f=new X(s(new nl(118,80)),d);f.rotation.x=-Math.PI/2,f.position.y=0,f.receiveShadow=!0,f.name=`pitch`,r.add(f);let p=new X(s(new nl(380,320)),c(new ml({color:330505,roughness:1})));p.rotation.x=-Math.PI/2,p.position.y=-.06,r.add(p);let m=bm(t,n);i.push(m.far,m.endHome,m.endAway,m.generic);let h=e=>c(new ml({map:e,emissiveMap:e,emissive:0xffffff,emissiveIntensity:.14,roughness:1,metalness:0,side:2})),g=h(m.far),_=h(m.endHome),v=h(m.endAway),y=h(m.generic),b=c(new ml({color:857367,roughness:.92,metalness:.05,side:2})),x=c(new ml({color:791576,roughness:.72,metalness:.35,side:2})),S=c(new ml({color:1713451,roughness:.6,metalness:.5})),C=c(new ml({color:659732,roughness:.55,metalness:.65})),w=c(new Dc({map:o(Cm(t,n)),toneMapped:!1,side:2,color:0xffffff}));for(let e=0;e<rh.length;e++){let t=rh[e],n=e===0,i=e===2,a=e===6,o,c=1;n?o=g:i?o=v:a?o=_:(o=y,c=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1])/12);let l=new X(s(fh(t,oh,sh,6,.92,0,c,0,1,28)),o);l.name=`crowd-${e}`,r.add(l);let u=new X(s(ph(t.a,t.b,0,2.02,0,24)),b);r.add(u);let d=new X(s(ph(t.a2,t.b2,0,16.599999999999998,0,24)),b);r.add(d);let f=new X(s(fh(t,ch,lh,2,1,0,1,0,1,28)),x);r.add(f);let p=n||i||a?w:C,m=new X(s(ph(t.a,t.b,ih,ah,.36,28)),p);r.add(m);let h=new X(s(ph(t.a,t.b,ah,13.76,.32,28)),S);r.add(h)}for(let e of rh){let t=new X(s(ph(e.a2,e.b2,lh,16.9,-.1,20)),S);r.add(t);let n=new X(s(ph(e.a2,e.b2,0,lh,-.25,20)),b);r.add(n)}let T=o(Tm(.5)),E=o(Tm(.8)),D=xm(t,n),O=o(Sm(D,4096,72,11)),k=o(Sm(D,2048,72,13)),A=c(new Dc({map:O,toneMapped:!1,color:0xffffff})),j=c(new Dc({map:k,toneMapped:!1,color:0xffffff})),M=c(new ml({color:527630,roughness:.6,metalness:.4})),N=(e,t,n,i,a,o)=>{let l=new X(s(new $c(e+.9,1.76,.22)),M);l.position.set(t,.83,n),l.rotation.y=i,r.add(l);let u=new X(s(new nl(e,1.5,24,1)),a),d=Math.sin(i),f=Math.cos(i);if(u.position.set(t+d*.125,.83,n+f*.125),u.rotation.y=i,r.add(u),o){let i=new bc(c(new oc({map:T,color:0xbfe6ff,transparent:!0,opacity:.16,blending:2,depthWrite:!1,fog:!1})));i.position.set(t+d*.3,.95,n+f*.3),i.scale.set(e*1.05,4.2,1),r.add(i)}};N(112,0,-38.55,0,A,!0),N(112,0,38.55,Math.PI,A,!1),N(74,56.75,0,-Math.PI/2,j,!1),N(74,-56.75,0,Math.PI/2,j,!1);for(let e of rh){let t=new X(s(ph(e.a,e.b,0,.5,-.6,16)),C);r.add(t)}let P=c(new Dc({map:o(uh()),transparent:!0,opacity:.52,side:2,depthWrite:!1,color:0xe9f0ea,toneMapped:!1})),ee=c(new ml({color:0xf2f1e8,roughness:.34,metalness:.15,emissive:2894886,emissiveIntensity:.5})),te=s(new tl(.06,.06,2.44,12)),ne=c(new ml({color:0xcfd6d2,roughness:.5,metalness:.3,emissive:1315860,emissiveIntensity:.3})),re=e=>{let t=52.5*e,n=new Go;n.name=`goal-${e>0?`right`:`left`}`;let i=3.66,a=2.44,o=1.8,c=t+e*o;for(let e of[-3.66,i]){let r=new X(te,ee);r.position.set(t,a/2,e),r.castShadow=!0,n.add(r);let i=new X(s(new rl(.062,10,8)),ee);i.position.set(t,a,e),n.add(i)}let l=new X(s(new tl(.06,.06,i*2,12)),ee);l.rotation.x=Math.PI/2,l.position.set(t,a,0),l.castShadow=!0,n.add(l);for(let r of[-3.66,i]){let i=new X(s(new tl(.028,.028,a,8)),ne);i.position.set(c,a/2,r),n.add(i);let l=new X(s(new tl(.026,.026,o,8)),ne);l.rotation.z=Math.PI/2,l.position.set(t+e*o/2,.05,r),n.add(l)}let u=new X(s(new tl(.028,.028,i*2,8)),ne);u.rotation.x=Math.PI/2,u.position.set(c,a,0),n.add(u);let d=new X(s(mh(i*2,a,2.7)),P);d.position.set(c,a/2,0),d.rotation.y=Math.PI/2,n.add(d);let f=new X(s(mh(o,i*2,2.7)),P);f.rotation.x=-Math.PI/2,f.position.set(t+e*o/2,a,0),n.add(f);for(let r of[-3.66,i]){let i=new X(s(mh(o,a,2.7)),P);i.position.set(t+e*o/2,a/2,r),n.add(i)}r.add(n)};re(1),re(-1);let ie=c(new ml({color:0xd2ff5c,roughness:.7,emissive:4939548,emissiveIntensity:.35,side:2})),F=c(new ml({color:0xd9ded8,roughness:.4,metalness:.4})),ae=[];for(let e of[-1,1])for(let t of[-1,1]){let n=new X(s(new tl(.018,.024,1.55,6)),F);n.position.set(e*53.1,.775,t*34.7),r.add(n);let i=new X(s(new nl(.46,.3)),ie);i.position.set(e*53.1+.25,1.38,t*34.7),i.rotation.y=e*.5,ae.push(i),r.add(i)}let I=c(new Dc({map:o(wm()),toneMapped:!1,color:0xffffff})),L=(e,t,n,i,a,o,s,l=!1)=>{let u=new bc(c(new oc({map:l?E:T,color:o,transparent:!0,opacity:s,blending:2,depthWrite:!1,depthTest:!0,fog:!1,toneMapped:!1})));return u.position.set(e,t,n),u.scale.set(i,a,1),u.renderOrder=6,r.add(u),u},R=s(new $c(5,1.45,.5));for(let e of[-46,-23,23,46]){let t=16.9,n=new X(R,C);n.position.set(e,t,-44.6),r.add(n);let i=new X(s(new nl(4.6,1.15)),I);i.position.set(e,t,-44.33),r.add(i);let a=new X(s(new $c(.32,2.5,.32)),C);a.position.set(e,15.35,-44.7),r.add(a),L(e,17,-43.800000000000004,7,4.8,0xfff3d8,.95),L(e,17.4,-43.4,24,15,0xffd9a6,.4,!0)}for(let e of[-1,1])for(let t of[-19,19]){let n=e*65,i=16.9,a=new X(s(new $c(.5,1.7,5.6)),C);a.position.set(n,i,t),r.add(a);let o=new X(s(new nl(5.2,1.42)),I);o.position.set(n-e*.27,i,t),o.rotation.y=-e*(Math.PI/2),r.add(o);let c=new X(s(new $c(.36,2.6,.36)),C);c.position.set(n+e*.1,15.3,t),r.add(c),L(n-e*.8,17,t,7,4.8,0xfff3d8,.95),L(n-e*1.2,17.4,t,22,14,0xffd9a6,.36,!0)}let oe=c(new Dc({color:0xff5b4a,toneMapped:!1}));for(let e of[-1,1])for(let t of[-1,1]){let n=e*82,i=t*54,a=new Go;a.position.set(n,0,i),a.lookAt(0,18,0);let o=new X(s(new $c(.95,32,.95)),C);o.position.y=16,a.add(o);for(let e=0;e<4;e++){let t=new X(s(new $c(1.5,.16,.16)),C);t.position.set(0,7+e*7,0),a.add(t)}let c=new X(s(new $c(7.4,3.6,.55)),C);c.position.set(0,32.2,.15),a.add(c);let l=new X(s(new nl(6.9,3.1)),I);l.position.set(0,32.2,.45),a.add(l);let u=new X(s(new rl(.16,8,6)),oe);u.position.set(0,34.4,0),a.add(u),r.add(a),L(n,32.2,i,8,5.2,0xfff3d6,.9),L(n,32.4,i,22,15,0xffe9c4,.3,!0),L(n,34.4,i,2.2,2.2,0xff5b4a,.8)}L(-23,18.2,-48,62,24,0xffe6bf,.17,!0),L(23,18.2,-48,62,24,0xffe6bf,.17,!0),L(0,19.6,-50,76,28,0xd8e6ff,.09,!0);let se=new Rl(0x9fbbe8,1451548,.62);r.add(se);let ce=new eu(2767432,.42);r.add(ce);let le=new $l(0xfff2dd,2.5);le.position.set(26,62,36),le.castShadow=!0;let ue=e.quality===`low`?1024:2048;le.shadow.mapSize.set(ue,ue),le.shadow.camera.left=-38,le.shadow.camera.right=38,le.shadow.camera.top=32,le.shadow.camera.bottom=-32,le.shadow.camera.near=12,le.shadow.camera.far=170,le.shadow.bias=-6e-4,le.shadow.normalBias=.035,le.shadow.radius=2.2,le.target.position.set(0,0,0),r.add(le),r.add(le.target);let de=new $l(0xbdd6ff,.95);de.position.set(-40,38,-26),de.target.position.set(0,0,0),r.add(de),r.add(de.target);let fe=new $l(0xffe6c4,.55);fe.position.set(-18,28,48),fe.target.position.set(0,0,0),r.add(fe),r.add(fe.target);let pe=new J(26,62,36),me=0,z=0,he=(e,t)=>{me=Ga.clamp(e,-44,44),z=Ga.clamp(t*.55,-20,20),le.target.position.set(me,0,z),le.position.set(me+pe.x,pe.y,z+pe.z),le.target.updateMatrixWorld()};he(0,0);let ge=0;return{group:r,keyLight:le,updateShadowFocus:he,update:(e,t)=>{ge=e;let n=.93+.07*Math.sin(ge*2.1);A.color.setScalar(n),j.color.setScalar(n*.98),w.color.setScalar(.9+.1*Math.sin(ge*1.4+.7));for(let e=0;e<ae.length;e++)ae[e].rotation.z=Math.sin(ge*3.2+e*1.7)*.16,ae[e].rotation.y=(e<2?-1:1)*.5+Math.sin(ge*2.4+e)*.22},dispose:()=>{for(let e of a)e.dispose();for(let e of i)e.dispose()}}}function gh(){try{let e=document.createElement(`canvas`).getContext(`webgl2`,{failIfMajorPerformanceCaveat:!1});return e?(e.getExtension(`WEBGL_lose_context`)?.loseContext(),!0):!1}catch{return!1}}var _h=class extends Error{constructor(e=`WebGL2 is not available in this environment`){super(e),this.name=`WebGLUnavailableError`}};function vh(e){let{container:t}=e,n=typeof performance<`u`?performance.now():0;if(!gh())throw new _h;let r;try{r=new Ap({antialias:!0,alpha:!1,stencil:!1,depth:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!1})}catch(e){throw new _h(e instanceof Error?e.message:`WebGL renderer creation failed`)}r.setClearColor(330764,1),r.outputColorSpace=ea,r.toneMapping=4,r.toneMappingExposure=1.12,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.shadowMap.autoUpdate=!0;let i=r.domElement;i.classList.add(`match3d-canvas`),i.setAttribute(`aria-hidden`,`true`),t.appendChild(i);let a=null,o={x:0,y:0,z:0,vx:0,vy:0,vz:0},s=-1,c=-1,l=0,u=new ts;u.background=new Qo(264715),u.fog=new es(727072,.0024);let d=new Xl(41,16/9,.25,620);d.position.set(0,14.8,36.8),d.lookAt(0,1.05,-7.4);let f=Tm(.5),p=Em(),m=Dm(),h=Om(),g=im(e.homeClub,e.awayClub),_=hh({homeClub:e.homeClub,awayClub:e.awayClub,quality:e.quality??`high`});u.add(_.group);let v=new eh({homeClub:e.homeClub,awayClub:e.awayClub,homeKit:g.home,awayKit:g.away,blobTex:p,ringTex:m,userSide:e.userSide});u.add(v.group);let y=new Yp({texture:h,glowTex:f,blobTex:p,trail:!0});u.add(y.group);let b=new $p({camera:d,domElement:i,reducedMotion:e.reducedMotion,initialMode:e.cameraMode});b.setGoalPulse(e.goalPulse);let x=1,S=1,C=1,w=()=>{let e=t.getBoundingClientRect(),n=Math.max(1,Math.round(e.width||t.clientWidth||window.innerWidth||1280)),i=Math.max(1,Math.round(e.height||t.clientHeight||window.innerHeight||720));C=Math.min(2,Math.max(1,window.devicePixelRatio||1)),(n!==x||i!==S||C!==r.getPixelRatio())&&(x=n,S=i,r.setPixelRatio(C),r.setSize(n,i,!1),d.aspect=n/i,d.updateProjectionMatrix())};w();let T=null;typeof ResizeObserver<`u`&&(T=new ResizeObserver(()=>w()),T.observe(t)),window.addEventListener(`resize`,w);let E=0,D=!1,O=!1,k=performance.now(),A=0,j=0,M=0,N=60,P={fps:60,drawCalls:0,triangles:0,dpr:C},ee=t=>{if(!D||O)return;E=requestAnimationFrame(ee),s<0&&typeof performance<`u`&&(s=Math.round(performance.now()-n)),l++;let i=Math.min(.05,Math.max(5e-4,(t-k)/1e3));k=t,A+=i;let a;try{a=e.getSnapshot()}catch{return}a&&a.ball&&Array.isArray(a.players)&&(o={x:a.ball.x,y:a.ball.y,z:a.ball.z,vx:a.ball.vx,vy:a.ball.vy,vz:a.ball.vz},v.update(a,i,A,b.getCameraDistance()),y.update(a.ball,i,A),_.updateShadowFocus(a.ball.x,a.ball.y),_.update(A,i),b.update(a,i,A),r.render(u,d),j++,M+=i,M>=.5&&(N=j/M,j=0,M=0,P={fps:Math.round(N*10)/10,drawCalls:r.info.render.calls,triangles:r.info.render.triangles,dpr:r.getPixelRatio()},e.onStats?.(P)))},te=()=>{D||O||(D=!0,k=performance.now(),E=requestAnimationFrame(ee))};c=Math.round(performance.now()-n),te();let ne=t=>{t.preventDefault(),D=!1,cancelAnimationFrame(E),e.onContextLost?.()},re=()=>{O||(te(),e.onContextRestored?.())};return i.addEventListener(`webglcontextlost`,ne,!1),i.addEventListener(`webglcontextrestored`,re,!1),a={scene:u,camera:d,renderer:r,cam:()=>b.getDebug(),lastBall:()=>o,perf:()=>({setupMs:c,firstFrameMs:s,frames:l,fps:P.fps,calls:r.info.render.calls,tris:r.info.render.triangles,now:typeof performance<`u`?Math.round(performance.now()):0})},i.__tl3d=a,{renderer:r,setCameraMode:e=>b.setMode(e),setGoalPulse:e=>b.setGoalPulse(e),setUserSide:e=>{},resize:w,dispose:()=>{if(!O){O=!0,D=!1,cancelAnimationFrame(E);try{delete i.__tl3d}catch{}i.removeEventListener(`webglcontextlost`,ne),i.removeEventListener(`webglcontextrestored`,re),window.removeEventListener(`resize`,w),T?.disconnect(),T=null,b.dispose(),v.dispose(),y.dispose(),_.dispose(),f.dispose(),p.dispose(),m.dispose(),h.dispose(),r.dispose();try{r.forceContextLoss()}catch{}i.parentElement===t&&t.removeChild(i)}},getStats:()=>P}}function yh(){try{return typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}catch{return!1}}function bh({getSnapshot:e,homeClub:t,awayClub:n,userSide:r,cameraMode:i,goalPulse:a}){let o=(0,F.useRef)(null),s=(0,F.useRef)(null),c=(0,F.useRef)(e);c.current=e;let l=(0,F.useRef)(i);l.current=i;let u=(0,F.useRef)(a);u.current=a;let[d,f]=(0,F.useState)(null),[p,m]=(0,F.useState)(0);(0,F.useEffect)(()=>{let e=o.current;if(!e)return;let i=null,a=!1;f(null);try{i=vh({container:e,getSnapshot:()=>c.current(),homeClub:t,awayClub:n,userSide:r,cameraMode:l.current,goalPulse:u.current,reducedMotion:yh(),onContextLost:()=>{a||f({kind:`lost`})},onContextRestored:()=>{a||f(null)}}),s.current=i}catch(e){let t=e instanceof Error?e.message:String(e),n=/webgl/i.test(t)||e instanceof Error&&e.name===`WebGLUnavailableError`;a||f({kind:n?`unavailable`:`error`,detail:t}),console.warn(`[Match3D] 3D scene unavailable:`,t)}return()=>{a=!0;try{i?.dispose()}catch(e){console.warn(`[Match3D] dispose failed:`,e)}s.current===i&&(s.current=null)}},[t.id,n.id,r,p]),(0,F.useEffect)(()=>{s.current?.setCameraMode(i)},[i]),(0,F.useEffect)(()=>{s.current?.setGoalPulse(a)},[a]);let h=()=>{f(null),m(e=>e+1)},g=d?.kind===`lost`;return(0,G.jsxs)(`div`,{className:`match3d-root`,"data-camera-mode":i,"data-fallback":d?d.kind:`none`,children:[(0,G.jsx)(`div`,{className:`match3d-canvas-host`,ref:o}),(0,G.jsx)(`div`,{className:`match3d-vignette`,"aria-hidden":`true`}),d&&(0,G.jsx)(`div`,{className:`match3d-fallback`,role:`status`,"aria-live":`polite`,children:(0,G.jsxs)(`div`,{className:`match3d-fallback__panel`,children:[(0,G.jsx)(`span`,{className:`eyebrow eyebrow--lime eyebrow--plain`,children:`3D MATCH ENGINE`}),(0,G.jsx)(`h2`,{className:`display match3d-fallback__title`,children:g?`3D 画面恢复中`:`3D 画面暂不可用`}),(0,G.jsx)(`p`,{className:`match3d-fallback__text`,children:g?`图形上下文暂时中断，正在尝试恢复现场画面。恢复后会自动回到比赛转播。`:`当前设备或浏览器无法启用 WebGL 渲染。你可以重试 3D，或切换至 2D 战术视角继续比赛。`}),(0,G.jsxs)(`div`,{className:`match3d-fallback__actions`,children:[(0,G.jsx)(`button`,{type:`button`,className:`btn btn--soft btn--sm`,onClick:h,children:`重试 3D`}),(0,G.jsx)(`span`,{className:`match3d-fallback__hint`,children:`或切换至 2D 战术视角继续比赛`})]}),d.kind===`error`&&d.detail&&(0,G.jsx)(`code`,{className:`match3d-fallback__detail`,children:d.detail.slice(0,140)})]})})]})}function xh(e,t){let n=e.detail;if(n)for(let e of t){let t=n[e];if(t!=null)return t}}function Sh(e,t){let n=xh(e,t);if(typeof n==`string`&&n.trim()!==``)return n.trim();if(typeof n==`number`&&Number.isFinite(n))return String(n)}function Ch(e,t){let n=xh(e,t);return n===!0||n===1||n===`1`||n===`true`||n===`yes`}function wh(e,t){let n=xh(e,t);if(typeof n==`number`&&Number.isFinite(n))return n;if(typeof n==`string`){let e=Number.parseFloat(n.replace(/[^\d.+-]/g,``));if(Number.isFinite(e))return e}}var Th=e=>Ch(e,[`penalty`,`isPenalty`,`is_penalty`,`spotKick`,`spot_kick`])||[`penalty`,`penalty_kick`,`spot`].includes((Sh(e,[`goalType`,`goal_type`,`type`,`kind`])??``).toLowerCase()),Eh=e=>Ch(e,[`ownGoal`,`own_goal`,`own`])||[`own_goal`,`owngoal`,`own`].includes((Sh(e,[`goalType`,`goal_type`,`type`,`kind`])??``).toLowerCase()),Dh=e=>{let t=xh(e,[`woodwork`,`hitWoodwork`,`hit_woodwork`,`woodworkType`,`post`,`bar`,`frame`]);if(t==null||t===!1||t===0||t===`0`||t===`false`)return null;let n=String(t).toLowerCase();return n===`post`||n===`left_post`||n===`right_post`||n===`upright`?`post`:n===`bar`||n===`crossbar`||n===`cross_bar`?`bar`:`frame`},Oh=e=>Ch(e,[`secondYellow`,`second_yellow`,`second`,`twoYellow`,`two_yellow`]),kh=e=>{if(Ch(e,[`header`,`isHeader`,`is_header`]))return`head`;if(Ch(e,[`freeKick`,`free_kick`,`freekick`,`isFreeKick`]))return`free_kick`;let t=(Sh(e,[`bodyPart`,`body_part`,`body`,`part`,`finish`,`shotType`,`shot_type`,`how`])??``).toLowerCase();return t?t.includes(`head`)?`head`:t.includes(`volley`)?`volley`:t.includes(`free`)?`free_kick`:t.includes(`long`)||t.includes(`outside`)||t.includes(`range`)?`long`:t.includes(`pen`)?`penalty`:t.includes(`left_foot`)||t.includes(`right_foot`)||t.includes(`foot`)?`foot`:t.includes(`tap`)?`tap`:t.includes(`header`)?`head`:``:``};function Ah(e){let t=wh(e,[`distance`,`dist`,`metres`,`meters`,`range`]);if(t!==void 0)return t>=0&&t<=120?t:void 0}var jh=[`零`,`一`,`两`,`三`,`四`,`五`,`六`,`七`,`八`,`九`,`十`];function Mh(e){return e>=0&&e<jh.length?jh[e]:String(e)}function $(e,t){return e[Math.abs(Math.trunc(t))%e.length]}function Nh(e,t=0){let n=(e.id+1)*0x9e3779b1+t*40503+e.type.length*97;return n=(n^n>>>13)>>>0}function Ph(e,t){return t===`away`?e.awayClub.shortName||e.awayClub.name||`客队`:e.homeClub.shortName||e.homeClub.name||`主队`}function Fh(e,t){return Ph(e,t)}function Ih(e){return e===`home`?`away`:`home`}function Lh(e,t,n,r){return t&&t.trim()?t.trim():n&&e.players?.[n]?.name?e.players[n].name:r}function Rh(e,t,n=`球员`){return Lh(t,e.playerName,e.playerId,n)}function zh(e,t,n=``){return Lh(t,e.secondaryPlayerName,e.secondaryPlayerId,n)}function Bh(e){let t=Math.max(1,Math.round(e.minute||0));return e.stoppage&&e.stoppage>0?`第 ${t}+${e.stoppage} 分钟`:`第 ${t} 分钟`}function Vh(e){if(e.type===`kickoff`){let t=wh(e,[`half`]);return t===1||t===void 0&&(e.minute??0)<=1?`开场`:l(e)}return e.type===`half_time`||e.type===`full_time`?e.stoppage?`${e.minute}+${e.stoppage}'`:`${e.minute}'`:(e.minute??0)<=0?`开场`:l(e)}var Hh=[`禁区弧顶兜射远角破门`,`禁区内冷静推射得手`,`小角度爆射近角入网`,`一脚低射洞穿球门`,`抢点垫射破门`,`禁区内扣过防守，推射远角得手`,`迎球怒射，皮球应声入网`],Uh=[`高高跃起头槌破门`,`力压防守球员头球建功`,`抢点头球攻门得手`,`前点甩头攻门，皮球钻入远角`],Wh=[`禁区外突施冷箭，皮球直挂死角`,`距离球门三十米开外起脚，皮球如炮弹般飞入网窝`,`外围一脚世界波，皮球擦着横梁下沿入网`],Gh=[`门前抢点得手`,`近距离推射破门`,`小禁区内捅射入网`],Kh=[`禁区内一脚抽射破门`,`冷静推射远角得手`,`晃开角度后低射入网`,`迎球推射，皮球贴着草皮钻入死角`];function qh(e){let t=Nh(e,3);if(Th(e))return`主罚点球一蹴而就`;let n=kh(e),r=Ah(e);if(n===`head`)return $(Uh,t);if(n===`volley`)return $([`凌空抽射破门`,`侧身凌空扫射入网`,`不停球凌空垫射得手`],t);if(n===`free_kick`)return $([`任意球直接破门，皮球绕过人墙钻入死角`,`主罚任意球划出弧线，直挂球门右上角`],t);if(n===`long`)return $(Wh,t);if(n===`tap`)return $(Gh,t);if(n===`foot`)return $(Kh,t);if(r!==void 0){if(r>=25)return $(Wh,t);if(r<=7)return $(Gh,t)}return $(Hh,t)}function Jh(e){let t=kh(e),n=Ah(e);return Th(e)?`点球`:t===`head`?`头球攻门`:t===`volley`?`凌空抽射`:t===`free_kick`?`任意球`:t===`long`||n!==void 0&&n>=25?`远射`:n!==void 0&&n<=8?`近距离射门`:$([`劲射`,`抽射`,`推射`,`低射`],Nh(e,11))}var Yh=[`稳稳没收`,`从容抱住`,`将球收入怀中`],Xh=[`双掌扑出`,`倒地扑出`,`奋力挡出`],Zh=[`指尖托出横梁`,`单掌托出底线`,`飞身托出横梁`],Qh=[`单拳击出`,`出击双拳解围`],$h=[`飞身扑出`,`神勇化解`,`侧身扑出`];function eg(e){let t=(Sh(e,[`saveType`,`save_type`,`save`,`type`,`kind`])??``).toLowerCase(),n=Nh(e,7);return Ch(e,[`parry`,`parried`,`isParry`])?$(Xh,n):t.includes(`catch`)||t.includes(`hold`)||t.includes(`gather`)?$(Yh,n):t.includes(`tip`)||t.includes(`fingertip`)||t.includes(`over`)?$(Zh,n):t.includes(`punch`)?$(Qh,n):t.includes(`parry`)||t.includes(`push`)||t.includes(`palms`)?$(Xh,n):$($h,n)}function tg(e,t,n){let r=e[n],i=e[Ih(n)],a=t[n],o=t[Ih(n)];return a===o?`equalise`:a>o?r<i?`comeback`:r===i?`lead`:`extend`:`consolation`}function ng(e){switch(e){case`equalise`:return`扳平比分`;case`comeback`:return`完成反超`;case`lead`:return`取得领先`;case`extend`:return`扩大领先优势`;case`consolation`:return`扳回一城`}}function rg(e){return ng(e)}function ig(e,t,n){return{id:`ev-${e.id}`,eventId:e.id,order:e.id,minute:e.minute,stoppage:e.stoppage,minuteLabel:Vh(e),team:e.team,playerName:e.playerName,score:{...n}}}function ag(e,t,n,r){let i=n.kickoffs>1||(e.minute??0)>=45||wh(e,[`half`])===2,a=e.team??(i?`away`:`home`),o=Fh(t,a),s=t.homeClub.shortName||t.homeClub.name,c=t.awayClub.shortName||t.awayClub.name,l=$(i?[`易边再战！${o} 中圈开球，下半场比赛开始。`,`下半场开始！双方交换场地，${o} 负责开球。`,`易边再战，${s} 与 ${c} 的较量进入下半场，${o} 率先开球。`]:[`主裁判一声哨响，${s} 对阵 ${c} 的比赛正式打响！${o} 率先开球。`,`比赛开始！${s} 与 ${c} 展开较量，${o} 率先将球开出。`,`好戏开场！${s} 主场迎战 ${c}，${o} 率先开球。`],Nh(e,5));return{...ig(e,t,r),type:`kickoff`,tier:`major`,tone:`whistle`,icon:`kickoff`,tag:i?`下半场`:`开球`,text:l,team:a,featured:!0}}function og(e,t,n,r,i){let a=e.team===`away`?`away`:`home`,o=t.homeClub.shortName||t.homeClub.name,s=t.awayClub.shortName||t.awayClub.name;Fh(t,a);let c=tg(r,i,a),l=`${o} ${i.home}-${i.away} ${s}`,u=Rh(e,t,`球员`),d=zh(e,t)||Sh(e,[`assistName`,`assist_name`,`assist`,`assistedBy`,`assisted_by`])||(Sh(e,[`assistPlayerName`])??``),f=Bh(e),p=Eh(e),m=Th(e),h;if(p){let t=rg(c);h=$([`${f}，${u} 在防守中不慎自摆乌龙！${l}，${t}！`,`${f}，${u} 解围失误将球碰入自家球门！${l}，${t}！`],Nh(e,9))}else{let t=qh(e),n=rg(c),r=``;d&&(r=$([`${d} 送出助攻，`,`${d} 妙传撕开防线，`,`${d} 的传球恰到好处，`],Nh(e,13))),h=m?$([`${f}，${u} 站上十二码点，一蹴而就！${l}，${n}！`,`${f}，${u} 主罚点球命中，骗过门将稳稳罚进！${l}，${n}！`],Nh(e,15)):`${f}，${r}${u}${t}！${l}，${n}！`}return n.lastGoal={team:a,playerId:e.playerId??``,playerName:u,minute:e.minute,stoppage:e.stoppage,assistPlayerId:e.secondaryPlayerId,assistPlayerName:d||void 0,ownGoal:p||void 0,penalty:m||void 0},{...ig(e,t,i),type:`goal`,tier:`major`,tone:`goal`,icon:`goal`,tag:`进球`,text:h,team:a,playerName:u,featured:!0}}function sg(e,t,n,r){if(r)return null;let i=Rh(e,t,`球员`),a=Ph(t,e.team),o=Bh(e),s=Jh(e),c=Ah(e),l=c!==void 0&&c>=18?`在 ${Math.round(c)} 米外`:``;wh(e,[`xg`,`xG`,`expectedGoals`]);let u=$([`${o}，${i}${l}起脚${s===`远射`?`远射`:`攻门`}，${a} 的进攻来了！`,`${o}，${i}${l}尝试一脚${s}，皮球直奔球门而去。`,`${o}，${a} 打出配合，${i}${l}起脚${s}！`,`${o}，${i} 在禁区前沿得球，果断起脚${s}！`],Nh(e,21));return{...ig(e,t,n),type:`shot`,tier:`normal`,tone:`chance`,icon:`ball`,tag:`射门`,text:u,team:e.team,playerName:i,featured:!1}}function cg(e,t,n){let r=Rh(e,t,`门将`),i=zh(e,t,``),a=e.team?Fh(t,e.team):Ph(t,void 0),o=Bh(e),s=Th(e),c;if(s)c=i?`${o}，${r} 判断准确，将 ${i} 主罚的点球扑出！${a} 逃过一劫！`:`${o}，${r} 神勇扑出点球！${a} 逃过一劫！`;else{let t=eg(e),n=Jh(e);c=i?$([`${o}，${i} 的${n}被 ${r} ${t}！${a} 门将力保球门不失。`,`${o}，${i} 起脚${n}，${r} ${t}，化解险情！`,`${o}，${i} 的${n}势大力沉，${r} 反应神速，${t}！`],Nh(e,23)):`${o}，${a} 门将 ${r} ${t}，化解了对方的射门。`}return{...ig(e,t,n),type:`save`,tier:`normal`,tone:`save`,icon:`save`,tag:`扑救`,text:c,team:e.team,playerName:r,featured:!1}}function lg(e,t,n){let r=Rh(e,t,`球员`),i=Ph(t,e.team),a=Bh(e),o=Dh(e),s=Th(e),c=Ah(e),l=c!==void 0&&c>=20?`在 ${Math.round(c)} 米外`:``,u,d=`ball`,f=`chance`;if(o){d=`post`;let t=o===`bar`?`横梁`:o===`post`?`立柱`:`门框`;u=$([`${a}，${r}${l}起脚${Jh(e)}，皮球狠狠砸在${t}上弹出！${i} 距离破门只差几厘米！`,`${a}，${r} 的${Jh(e)}击中${t}弹出！${i} 与进球擦肩而过，门框拒绝了这次射门！`,`${a}，差之毫厘！${r}${l}的${Jh(e)}打在${t}上，${i} 错失良机。`],Nh(e,31)),f=`danger`}else if(s)d=`penalty`,u=$([`${a}，点球罚失！${r} 主罚的点球偏出球门，${i} 错失扩大比分的良机。`,`${a}，${r} 站上十二码点，可惜推射偏出立柱！${i} 与进球失之交臂。`],Nh(e,33)),f=`danger`;else{let t=$([`偏出球门`,`高出横梁`,`擦着立柱出了底线`,`稍稍偏出远角`],Nh(e,35));u=$([`${a}，${r}${l}起脚${Jh(e)}，皮球${t}，${i} 无功而返。`,`${a}，${r} 的${Jh(e)}${t}！${i} 的进攻差了一点准星。`,`${a}，${r}${l}尝试${Jh(e)}，皮球${t}。`],Nh(e,37))}return{...ig(e,t,n),type:`shot_missed`,tier:`normal`,tone:f,icon:d,tag:o?`中框`:s?`点球`:`射偏`,text:u,team:e.team,playerName:r,featured:!!o||s}}function ug(e,t,n){let r=Rh(e,t,`防守球员`),i=zh(e,t,``),a=Bh(e),o;return o=i?$([`${a}，${i} 的${Jh(e)}被 ${r} 用身体挡出！这次封堵价值连城。`,`${a}，${i} 起脚${Jh(e)}，${r} 舍身封堵，将球挡出危险区域！`,`${a}，${r} 及时出现在射门线路上，封堵了 ${i} 的${Jh(e)}！`],Nh(e,41)):`${a}，${r} 封堵了对方的一脚射门，防守端立下一功。`,{...ig(e,t,n),type:`shot_blocked`,tier:`normal`,tone:`save`,icon:`block`,tag:`封堵`,text:o,team:e.team,playerName:r,featured:!1}}var dg={trip:`绊人`,tripping:`绊人`,push:`推人`,pushing:`推人`,shirt:`拉拽球衣`,holding:`拉拽`,pull:`拉拽`,tackle:`铲球`,slide:`滑铲`,late:`动作迟缓`,tactical:`战术犯规`,professional:`战术犯规`,dangerous:`危险动作`,reckless:`危险动作`,dissent:`对判罚表示不满`,time:`拖延时间`,timewasting:`拖延时间`,handball:`手球`,elbow:`肘击`,stamp:`踩踏`,foul:`犯规`,serious_foul:`严重犯规`,dogso:`破坏明显得分机会`,second_yellow:`两黄变一红`};function fg(e){let t=(Sh(e,[`reason`,`foulType`,`foul_type`,`type`,`kind`])??``).toLowerCase();if(!t)return``;if(dg[t])return dg[t];for(let e of Object.keys(dg))if(t.includes(e))return dg[e];return/[\u4e00-\u9fa5]/.test(t)?t:``}function pg(e,t,n){let r=Rh(e,t,`防守球员`),i=zh(e,t,``),a=Ph(t,e.team),o=Bh(e),s=fg(e),c=Ch(e,[`penalty`]),l;return l=c&&i?`${o}，禁区内犯规！${r} 放倒 ${i}，主裁判果断鸣哨。`:i&&s===`战术犯规`?$([`${o}，${r} 战术犯规拉倒 ${i}，主裁判鸣哨判罚任意球。`,`${o}，${r} 用战术犯规阻止了 ${i} 的推进，主裁判鸣哨。`],Nh(e,43)):i&&s&&s!==`犯规`?$([`${o}，${r} ${s}放倒 ${i}，主裁判鸣哨判罚任意球。`,`${o}，${i} 被 ${r} ${s}放倒，主裁判果断鸣哨，${a} 被判犯规。`,`${o}，${r} 在防守中${s}放倒 ${i}，主裁判鸣哨。`],Nh(e,44)):i?$([`${o}，${r} 放倒 ${i}，主裁判鸣哨判罚任意球。`,`${o}，${r} 对 ${i} 犯规，${a} 被判任意球。`,`${o}，${i} 被 ${r} 侵犯，主裁判果断鸣哨。`],Nh(e,45)):`${o}，${r}${s&&s!==`犯规`?`因${s}`:``}犯规，主裁判鸣哨判罚任意球。`,{...ig(e,t,n),type:`foul`,tier:`normal`,tone:`whistle`,icon:`whistle`,tag:`犯规`,text:l,team:e.team,playerName:r,featured:!1}}function mg(e,t,n){let r=Rh(e,t,`球员`),i=Ph(t,e.team),a=Bh(e),o=fg(e),s=o&&o!==`犯规`?o:``,c=Oh(e),l;return l=c?`${a}，${i} 的 ${r} 吃到第二张黄牌！两黄变一红，他即将被罚下场。`:s?$([`${a}，${i} 的 ${r} 因${s}吃到一张黄牌，主裁判对其提出警告。`,`${a}，黄牌！${r} 因${s}被主裁判出示黄牌，${i} 需注意防守动作。`],Nh(e,47)):$([`${a}，${i} 的 ${r} 吃到一张黄牌，主裁判对其犯规行为提出警告。`,`${a}，黄牌！${r} 防守动作过大，被主裁判记名警告。`],Nh(e,49)),{...ig(e,t,n),type:`yellow_card`,tier:`major`,tone:`card`,icon:`card`,tag:`黄牌`,text:l,team:e.team,playerName:r,featured:!0}}function hg(e,t,n){let r=Rh(e,t,`球员`),i=Ph(t,e.team),a=Bh(e),o=Oh(e),s=fg(e),c;return c=o?$([`${a}，两黄变一红！${i} 的 ${r} 被罚下场，${i} 只能十人应战。`,`${a}，第二张黄牌！${r} 两黄变一红离场，${i} 少打一人。`],Nh(e,51)):s&&(s.includes(`战术`)||s.includes(`明显`)||s.includes(`破坏`))?`${a}，红牌！${r} 因${s}被主裁判直接罚下，${i} 陷入人数劣势。`:$([`${a}，红牌！${i} 的 ${r} 被主裁判直接出示红牌罚下，${i} 只能十人应战。`,`${a}，主裁判毫不犹豫地掏出红牌！${r} 被罚出场，${i} 遭遇重大打击。`],Nh(e,53)),{...ig(e,t,n),type:`red_card`,tier:`major`,tone:`danger`,icon:`red`,tag:`红牌`,text:c,team:e.team,playerName:r,featured:!0}}function gg(e,t,n){let r=Ph(t,e.team),i=Bh(e),a=Rh(e,t,``),o=zh(e,t,``),s=fg(e),c;return c=a&&o?$([`${i}，${o} 在禁区内放倒 ${a}！主裁判果断指向十二码点，${r} 获得点球！`,`${i}，禁区内犯规！${a} 被 ${o} 绊倒，主裁判吹罚点球，${r} 迎来绝佳破门机会。`],Nh(e,55)):a?$([`${i}，禁区内犯规！${a} 被放倒，主裁判果断指向十二码点，${r} 获得点球！`,`${i}，${a} 在禁区内倒地，主裁判吹罚点球！${r} 迎来绝佳破门机会。`],Nh(e,56)):$([`${i}，禁区内犯规！主裁判指向十二码点，${r} 获得点球机会！${s?`判罚原因：${s}。`:``}`,`${i}，点球！${r} 在禁区内获得判罚，主裁判毫不犹豫地指向十二码点。`],Nh(e,57)),{...ig(e,t,n),type:`penalty_awarded`,tier:`major`,tone:`danger`,icon:`penalty`,tag:`点球`,text:c,team:e.team,playerName:e.playerName,featured:!0}}function _g(e,t,n){let r=Ph(t,e.team),i=Rh(e,t,``),a=Bh(e),o=Sh(e,[`side`]),s=o===`left`?`左侧`:o===`right`?`右侧`:``,c=i?$([`${a}，${r} 赢得${s}角球，${i} 将球摆在角旗区，禁区内的队友纷纷压上。`,`${a}，${s}角球机会！${i} 准备主罚，${r} 的高点全部进入禁区。`],Nh(e,59)):`${a}，${r} 获得${s}角球机会。`;return{...ig(e,t,n),type:`corner`,tier:`normal`,tone:`chance`,icon:`corner`,tag:`角球`,text:c,team:e.team,playerName:i||void 0,featured:!1}}function vg(e,t,n){let r=Ph(t,e.team),i=Rh(e,t,``),a=i?`${r} 获得界外球，${i} 准备掷出。`:`${r} 获得界外球。`;return{...ig(e,t,n),type:`throw_in`,tier:`minor`,tone:`neutral`,icon:`throw`,tag:`界外球`,text:a,team:e.team,playerName:i||void 0}}function yg(e,t,n){let r=Ph(t,e.team),i=Rh(e,t,``),a=i?`${r} 门将 ${i} 准备开球门球。`:`${r} 获得球门球。`;return{...ig(e,t,n),type:`goal_kick`,tier:`minor`,tone:`neutral`,icon:`goalkick`,tag:`球门球`,text:a,team:e.team,playerName:i||void 0}}function bg(e,t,n){let r=Ph(t,e.team),i=Rh(e,t,``),a=zh(e,t,``),o=Bh(e),s=i?a?$([`${o}，边裁举旗！${a} 的传球送到脚下，${i} 启动稍早越位在先，${r} 的进攻被吹停。`,`${o}，${a} 直塞找 ${i}，但边裁的旗子已经举起——越位！${r} 的这次配合无功而返。`],Nh(e,60)):$([`${o}，边裁举旗！${i} 启动稍早，越位在先，${r} 的进攻被吹停。`,`${o}，${i} 越位了！边裁的旗子高高举起，${r} 的这次前插无功而返。`,`${o}，哨响！${i} 处于越位位置，${r} 的进攻被主裁判叫停。`],Nh(e,61)):`${o}，边裁举旗示意越位，${r} 的进攻被吹停。`;return{...ig(e,t,n),type:`offside`,tier:`normal`,tone:`whistle`,icon:`offside`,tag:`越位`,text:s,team:e.team,playerName:i||void 0,featured:!1}}function xg(e,t,n){let r=Rh(e,t,`替补球员`),i=zh(e,t,``),a=Ph(t,e.team),o=Bh(e),s=Sh(e,[`reason`,`note`,`why`]),c;return c=i?$([`${o}，${a} 做出换人调整：${r} 替下 ${i}。`,`${o}，${a} 换人！${r} 登场，换下 ${i}。`,`${o}，${a} 用 ${r} 换下 ${i}，场上阵容发生变化。`],Nh(e,63)):`${o}，${a} 换上 ${r}。`,s&&!/^[\d\s]+$/.test(s)&&(c+=`（${s}）`),{...ig(e,t,n),type:`substitution`,tier:`normal`,tone:`sub`,icon:`sub`,tag:`换人`,text:c,team:e.team,playerName:r,featured:!1}}function Sg(e,t,n){let r=Rh(e,t,`防守球员`),i=zh(e,t,``),a=Ph(t,e.team),o=Bh(e),s=Ch(e,[`slide`,`slideTackle`,`slide_tackle`])||(Sh(e,[`tackleType`,`tackle_type`,`type`])??``).toLowerCase().includes(`slide`),c=(Sh(e,[`zone`])??``).toLowerCase(),l;return l=c===`box`?i?`${o}，禁区内关键封堵！${a} 的 ${r} 抢在 ${i} 起脚前将球断下，化解险情！`:`${o}，${a} 的 ${r} 在禁区内完成关键抢断，化解险情！`:c===`counter`?i?`${o}，${r} 及时上抢，掐断了 ${i} 的反击！${a} 由守转攻。`:`${o}，${r} 在中场完成关键拦截，掐断了对方的反击。`:i?s?$([`${o}，${a} 的 ${r} 一记干净利落的滑铲，将 ${i} 脚下的球断走！`,`${o}，${r} 精准滑铲，从 ${i} 脚下将球破坏出边线！`],Nh(e,67)):$([`${o}，${a} 的 ${r} 卡位精准，从 ${i} 脚下将球断下，化解攻势！`,`${o}，${r} 贴身逼抢成功，从 ${i} 脚下把球捅走！`,`${o}，关键抢断！${r} 看准时机伸脚，将 ${i} 的推进断下。`],Nh(e,69)):$([`${o}，${a} 的 ${r} 完成一次干净利落的抢断，由守转攻。`,`${o}，${r} 及时上抢，将危险化解于无形。`],Nh(e,71)),{...ig(e,t,n),type:`key_tackle`,tier:`normal`,tone:`tackle`,icon:`tackle`,tag:`抢断`,text:l,team:e.team,playerName:r,featured:!1}}function Cg(e,t,n,r){let i=t.homeClub.shortName||t.homeClub.name,a=t.awayClub.shortName||t.awayClub.name,o=wh(e,[`homeGoals`,`home_goals`])??r.home,s=wh(e,[`awayGoals`,`away_goals`])??r.away,c={home:o,away:s},l;if(o===0&&s===0)l=$([`双方互交白卷，防守端都做得相当扎实，悬念留待下半场。`,`45 分钟战罢，两队均无建树，下半场见分晓。`],Nh(e,73));else if(o===s)l=$([`双方各入${Mh(o)}球，带着平局回到更衣室，下半场势必更加激烈。`,`比分交替上升，${o}-${s} 的平局让下半场充满悬念。`],Nh(e,75));else{let n=o>s?`home`:`away`,r=Ih(n),i=Fh(t,n),a=Fh(t,r),c=Math.abs(o-s);l=$([`${i} 带着${c===1?`一球`:`${Mh(c)}球`}优势进入更衣室，${a} 必须在下半场作出回应。`,`${i} 暂时领先，${a} 需要在下半场拿出更有威胁的进攻。`],Nh(e,77))}let u=n.lastGoal,d=u&&Math.abs((u.minute??0)-e.minute)<=2?` 上半场最后时刻，${u.playerName} 为 ${Ph(t,u.team)} 建功。`:``,f=`半场哨响！${i} ${o}-${s} ${a}。${l}${d}`;return{...ig(e,t,c),type:`half_time`,tier:`major`,tone:`whistle`,icon:`whistle`,tag:`半场`,text:f,featured:!0}}function wg(e,t,n){let r=t.homeClub.shortName||t.homeClub.name,i=t.awayClub.shortName||t.awayClub.name,a=wh(e,[`homeGoals`,`home_goals`])??n.home,o=wh(e,[`awayGoals`,`away_goals`])??n.away,s={home:a,away:o},c;if(a===o)c=a===0?$([`双方互交白卷，各取一分。`,`一场闷平，两队各取一分。`],Nh(e,81)):$([`双方握手言和，各取一分。`,`${a}-${o} 的平局，双方各取一分。`],Nh(e,83));else{let n=a>o?`home`:`away`,r=Ih(n),i=Fh(t,n),s=Fh(t,r),l=Math.abs(a-o);c=(n===`home`?o:a)===0?$([`${i} 零封对手，稳稳拿下三分！${s} 只能接受失利。`,`${i} 防守固若金汤，零封 ${s} 全取三分！`],Nh(e,85)):l>=3?`${i} 用一场${Mh(l)}球大胜宣告统治力，全取三分！${s} 则需要好好总结防线问题。`:l===1?$([`${i} 一球小胜 ${s}，将三分收入囊中！`,`${i} 笑到最后，${s} 功亏一篑。`],Nh(e,87)):`${i} 以 ${Math.max(a,o)}-${Math.min(a,o)} 击败 ${s}，全取三分！`}return{...ig(e,t,s),type:`full_time`,tier:`major`,tone:`whistle`,icon:`whistle`,tag:`终场`,text:`终场哨响！${r} ${a}-${o} ${i}。${c}`,featured:!0}}function Tg(e,t,n){let r=Rh(e,t,``),i=Ph(t,e.team),a=r?`${Bh(e)}，${i} 的 ${r} 卷入一次场上拼抢。`:`${Bh(e)}，场上出现一次死球。`;return{...ig(e,t,n),type:e.type,tier:`minor`,tone:`neutral`,icon:`whistle`,tag:`比赛`,text:a,team:e.team,playerName:r||void 0}}var Eg=new Set([`goal`,`save`,`shot_missed`,`shot_blocked`]);function Dg(e,t){let n=e[t];if(!n||n.type!==`shot`)return!1;let r=e[t+1];return!r||!Eg.has(r.type)?!1:r.minute===n.minute||Og(n,r)}function Og(e,t){let n=[e.playerId,e.secondaryPlayerId].filter(Boolean),r=[t.playerId,t.secondaryPlayerId].filter(Boolean);if(n.some(e=>r.includes(e)))return!0;let i=[e.playerName,e.secondaryPlayerName].filter(Boolean),a=[t.playerName,t.secondaryPlayerName].filter(Boolean);return i.some(e=>a.includes(e))?!0:n.length===0&&r.length===0}function kg(e){let t=e.homeClub.shortName||e.homeClub.name,n=e.awayClub.shortName||e.awayClub.name;return{id:`intro`,eventId:null,order:-1,minute:0,minuteLabel:`开场`,type:`intro`,tier:`major`,tone:`info`,icon:`intro`,tag:`赛前`,text:`欢迎来到${e.homeClub.stadium?`${e.homeClub.stadium}，`:``}${e.round?`华夏超级联赛第 ${e.round} 轮，`:`华夏超级联赛，`}${t} 主场迎战 ${n}，比赛即将开始。`,featured:!0}}function Ag(e,t){let n=Array.isArray(e)?e:[],r={homeGoals:0,awayGoals:0,kickoffs:0,lastGoal:null},i=[];for(let e=0;e<n.length;e++){let a=n[e];if(!a||typeof a.type!=`string`)continue;let o={home:r.homeGoals,away:r.awayGoals},s=null;switch(a.type){case`kickoff`:r.kickoffs+=1,s=ag(a,t,r,o);break;case`goal`:{let e={...o};(a.team===`away`?`away`:`home`)==`home`?r.homeGoals+=1:r.awayGoals+=1;let n=wh(a,[`homeGoals`,`home_goals`]),i=wh(a,[`awayGoals`,`away_goals`]);n!==void 0&&i!==void 0&&(r.homeGoals=n,r.awayGoals=i),s=og(a,t,r,e,{home:r.homeGoals,away:r.awayGoals});break}case`yellow_card`:{let r=n[e+1];s=r&&r.type===`red_card`&&Oh(a)&&(a.playerId&&r.playerId===a.playerId||a.playerName&&r.playerName===a.playerName)?null:mg(a,t,o);break}case`shot`:s=sg(a,t,o,Dg(n,e));break;case`save`:s=cg(a,t,o);break;case`shot_missed`:s=lg(a,t,o);break;case`shot_blocked`:s=ug(a,t,o);break;case`foul`:s=pg(a,t,o);break;case`red_card`:s=hg(a,t,o);break;case`penalty_awarded`:s=gg(a,t,o);break;case`corner`:s=_g(a,t,o);break;case`throw_in`:s=vg(a,t,o);break;case`goal_kick`:s=yg(a,t,o);break;case`offside`:s=bg(a,t,o);break;case`substitution`:s=xg(a,t,o);break;case`key_tackle`:s=Sg(a,t,o);break;case`half_time`:s=Cg(a,t,r,o);break;case`full_time`:s=wg(a,t,o);break;default:s=Tg(a,t,o)}s&&i.push(s)}return i}var jg={defensive:`死守`,cautious:`谨慎`,balanced:`均衡`,positive:`积极`,attacking:`强攻`},Mg={low:`低位`,mid:`中位`,high:`高位`,ultra:`疯抢`},Ng={slow:`慢`,normal:`中`,fast:`快`},Pg={short:`短传`,mixed:`混合`,direct:`直传`};function Fg(e){let t=[];e.changes.mentality&&t.push(`心态改为「${jg[e.changes.mentality]}」`),e.changes.pressing&&t.push(`逼抢改为「${Mg[e.changes.pressing]}」`),e.changes.tempo&&t.push(`节奏改为「${Ng[e.changes.tempo]}」`),e.changes.width&&t.push(`宽度改为「${e.changes.width===`narrow`?`收窄`:e.changes.width===`wide`?`拉开`:`标准`}」`),e.changes.line&&t.push(`防线改为「${e.changes.line===`deep`?`回收`:e.changes.line===`high`?`前压`:`标准`}」`),e.changes.passing&&t.push(`传球改为「${Pg[e.changes.passing]}」`);let n=t.length>0?t.join(`、`):`战术微调`;return{id:`system-${Math.round(e.order*1e3)}-${e.minute}`,eventId:null,order:e.order,minute:e.minute,minuteLabel:e.minuteLabel,type:`system`,tier:`normal`,tone:`info`,icon:`tactics`,tag:`战术`,text:`第 ${e.minute} 分钟，${e.teamName} 教练组在场边做出调整：${n}。`}}var Ig=[1,2,4,8],Lg=[{value:`3d-broadcast`,label:`3D 转播`,group:`3d`,hint:`电视转播机位，跟随皮球`},{value:`3d-tactical`,label:`3D 战术`,group:`3d`,hint:`高位俯瞰，观察整体阵型`},{value:`3d-free`,label:`3D 自由`,group:`3d`,hint:`拖拽旋转、滚轮缩放`},{value:`2d-full`,label:`2D 全场`,group:`2d`,hint:`战术板全景，观察站位与越位线`},{value:`2d-follow`,label:`2D 跟随`,group:`2d`,hint:`镜头拉近跟随皮球`}],Rg=2200,zg=1200;function Bg(e){return{clockLabel:e.clockLabel,minute:e.minute,time:e.time,half:e.half,stoppage:e.stoppage,phase:e.phase,score:{home:e.score.home,away:e.score.away},stats:{home:{...e.stats.home},away:{...e.stats.away}},bench:{home:[...e.bench?.home??[]],away:[...e.bench?.away??[]]},subsUsed:{home:e.subsUsed?.home??0,away:e.subsUsed?.away??0},tactics:{home:{...e.tactics.home},away:{...e.tactics.away}},players:(e.players??[]).map(e=>({...e})),attendance:e.attendance,lastGoal:e.lastGoal}}function Vg(e,t){let n=e.detail;if(!n)return!1;for(let e of t){let t=n[e];if(t===!0||t===1||t===`1`||t===`true`)return!0}return!1}function Hg(e,t){let n=e.detail;if(!n)return null;for(let e of t){let t=n[e];if(typeof t==`number`&&Number.isFinite(t))return t;if(typeof t==`string`){let e=Number.parseFloat(t);if(Number.isFinite(e))return e}}return null}function Ug(e,t,n,r,i,a){let o=e.team===`away`?`away`:`home`,s=o===`home`?r:i,c=o===`home`?i:r,u=Vg(e,[`penalty`]),d=Vg(e,[`ownGoal`,`own_goal`]),f=Vg(e,[`header`]),p=Vg(e,[`freeKick`,`free_kick`]),m=Hg(e,[`xg`,`xG`]),h=e.playerName||(e.playerId?n.players[e.playerId]?.name:void 0)||`球员`,g=e.secondaryPlayerName||(e.secondaryPlayerId?n.players[e.secondaryPlayerId]?.name:void 0)||null,_=(e.playerId?n.players[e.playerId]:void 0)?.number??null,v=Hg(e,[`homeGoals`,`home_goals`]),y=Hg(e,[`awayGoals`,`away_goals`]),b={home:v??t.score.home,away:y??t.score.away},x={home:o===`home`?Math.max(0,b.home-1):b.home,away:o===`away`?Math.max(0,b.away-1):b.away},S=Math.max(1,Math.round(e.minute||0)),C=e.stoppage&&e.stoppage>0?`第 ${S}+${e.stoppage} 分钟`:`第 ${S} 分钟`,w=l(e),T={team:o,playerId:e.playerId??``,playerName:h,minute:e.minute,stoppage:e.stoppage,assistPlayerId:e.secondaryPlayerId,assistPlayerName:g??void 0,ownGoal:d||void 0,penalty:u||void 0};return{eventId:e.id,team:o,teamName:s.shortName||s.name,opponentName:c.shortName||c.name,isUserGoal:o===a,scorerName:h,scorerNumber:_,assistName:g,minuteLabel:w,minuteText:C,penalty:u,ownGoal:d,header:f,freeKick:p,xg:m,score:b,scoreBefore:x,goal:T}}function Wg(e){let{engine:t,config:n,homeClub:r,awayClub:i,userSide:a,onComplete:o,initialView:s=`3d-broadcast`}=e,c=(0,F.useRef)(t);c.current=t;let l=(0,F.useRef)(o);l.current=o;let u=(0,F.useRef)({homeClub:r,awayClub:i,userSide:a,round:n.round+1,players:n.players});u.current={homeClub:r,awayClub:i,userSide:a,round:n.round+1,players:n.players};let d=(0,F.useRef)(null);d.current===null&&(d.current=t.getSnapshot());let p=d.current,m=(0,F.useMemo)(()=>kg(u.current),[]),[h,g]=(0,F.useState)(()=>Ag(p.events??[],u.current)),[_,v]=(0,F.useState)([]),y=(0,F.useMemo)(()=>{let e=[...h,..._];return e.sort((e,t)=>e.order-t.order||(e.eventId??0)-(t.eventId??0)),[m,...e]},[h,_,m]),[b,x]=(0,F.useState)(()=>Bg(p)),[S,C]=(0,F.useState)(null),[w,T]=(0,F.useState)(!1),[E,D]=(0,F.useState)(1),[O,k]=(0,F.useState)(s),[A,j]=(0,F.useState)(null),[M,N]=(0,F.useState)(!1),[P,ee]=(0,F.useState)(0),[te,ne]=(0,F.useState)(null),[re,ie]=(0,F.useState)(!0),ae=(0,F.useRef)(!1),I=(0,F.useRef)(1),L=(0,F.useRef)(s),R=(0,F.useRef)(null),oe=(0,F.useRef)(!1),se=(0,F.useRef)(null),ce=(0,F.useRef)(!0),le=(0,F.useRef)(0),ue=(0,F.useRef)(0),de=(0,F.useRef)(0),fe=(0,F.useRef)(-1),pe=(0,F.useRef)(p.phase),me=(0,F.useRef)(0),z=(0,F.useRef)(null),he=(0,F.useRef)(0),ge=(0,F.useRef)(null),_e=(0,F.useRef)(0),ve=(0,F.useRef)(!1),B=(0,F.useRef)(!0),ye=(0,F.useRef)(!0),be=(0,F.useRef)(0);if(fe.current===-1){let e=0;for(let t of p.events??[])e=Math.max(e,t.id);fe.current=e}let V=(0,F.useCallback)(e=>{let t=e??c.current.getSnapshot();de.current=performance.now(),x(Bg(t))},[]),H=(0,F.useCallback)(()=>{z.current!==null&&(window.clearTimeout(z.current),z.current=null)},[]),xe=(0,F.useCallback)(()=>{H(),se.current&&(se.current=null,C(null),ee(e=>e+1),he.current=performance.now()+800)},[H]),U=(0,F.useCallback)((e,t=`info`)=>{ge.current!==null&&window.clearTimeout(ge.current);let n=++_e.current;ne({id:n,text:e,tone:t}),ge.current=window.setTimeout(()=>{ge.current=null,ne(e=>e&&e.id===n?null:e)},2800)},[]),Se=(0,F.useCallback)(()=>{ge.current!==null&&(window.clearTimeout(ge.current),ge.current=null),ne(null)},[]),Ce=(0,F.useCallback)(e=>{ae.current=e,T(e),e&&(le.current=0)},[]),W=(0,F.useCallback)(e=>{I.current=e,D(e)},[]),we=(0,F.useCallback)(e=>{L.current=e,k(e)},[]),Te=(0,F.useCallback)(()=>{if(se.current||R.current||oe.current)return;let e=c.current.getSnapshot().phase;(e===`first_half`||e===`second_half`)&&Ce(!ae.current)},[Ce]),Ee=(0,F.useCallback)(e=>{se.current||(R.current=e,j(e),le.current=0)},[]),De=(0,F.useCallback)(()=>{R.current=null,j(null)},[]),Oe=(0,F.useCallback)(()=>{se.current||(oe.current=!0,N(!0),le.current=0)},[]),ke=(0,F.useCallback)(()=>{oe.current=!1,N(!1)},[]),Ae=(0,F.useCallback)(e=>{let t=c.current,n=t.getSnapshot(),o=a,s=n.tactics[o],l={};if(e.mentality!==void 0&&e.mentality!==s.mentality&&(l.mentality=e.mentality),e.pressing!==void 0&&e.pressing!==s.pressing&&(l.pressing=e.pressing),e.tempo!==void 0&&e.tempo!==s.tempo&&(l.tempo=e.tempo),e.width!==void 0&&e.width!==s.width&&(l.width=e.width),e.line!==void 0&&e.line!==s.line&&(l.line=e.line),e.passing!==void 0&&e.passing!==s.passing&&(l.passing=e.passing),Object.keys(l).length===0)return;t.updateTactics(o,l);let u=t.getSnapshot();me.current+=1;let d=fe.current+Math.min(.9,me.current*.01),f=o===`home`?r:i,p=Fg({teamName:f.shortName||f.name,minute:Math.max(1,Math.round(u.minute||0)),minuteLabel:u.clockLabel||`${Math.max(1,Math.round(u.minute||0))}'`,order:d,changes:l});v(e=>[...e.slice(-23),p]),V(u),U(`战术调整已生效`,`ok`)},[a,r,i,V,U]),je=(0,F.useCallback)((e,t)=>{let o=c.current,s=o.getSnapshot(),l=a,u=e=>(U(e,`error`),{ok:!1,message:e});if(s.phase===`fulltime`)return u(`比赛已结束，无法换人`);if(!e||!t)return u(`请选择被换下的球员和替补登场的球员`);if(e===t)return u(`不能替换同一名球员`);if((s.subsUsed[l]??0)>=5)return u(`换人名额已用完（最多 5 人）`);if(!s.players.some(t=>t.team===l&&t.id===e))return u(`被换下的球员当前不在场上`);if(!(s.bench[l]??[]).includes(t))return u(`该球员不在可用替补席上`);if(!o.makeSubstitution(l,e,t))return u(`换人失败，请稍后重试`);let d=o.getSnapshot(),f=n.players[e]?.name??`球员`,p=n.players[t]?.name??`球员`,m=l===`home`?r:i;if(!(d.events??[]).some(e=>e.id>fe.current&&e.type===`substitution`&&e.team===l)){me.current+=1;let n=fe.current+Math.min(.9,me.current*.01),r=Math.max(1,Math.round(d.minute||0));v(i=>[...i.slice(-23),{id:`system-sub-${e}-${t}-${r}-${me.current}`,eventId:null,order:n,minute:r,minuteLabel:d.clockLabel||`${r}'`,type:`system`,tier:`normal`,tone:`sub`,icon:`sub`,tag:`换人`,text:`第 ${r}'，${m.shortName||m.name} 做出换人调整：${p} 替下 ${f}。`,team:l,playerName:p}])}V(d);let h=`换人成功：${p} 换下 ${f}`;return U(h,`ok`),{ok:!0,message:h}},[a,n,r,i,V,U]),Me=(0,F.useCallback)(()=>{let e=c.current;if(e.getSnapshot().phase!==`halftime`)return;R.current=null,j(null),oe.current=!1,N(!1),Ce(!1),e.startSecondHalf();let t=e.getSnapshot();me.current=0,V(t)},[V,Ce]);(0,F.useEffect)(()=>{B.current=!0,ue.current=performance.now(),ye.current=!0;let e=e=>{H(),he.current=0,se.current=e,C(e),ee(e=>e+1),z.current=window.setTimeout(()=>{z.current=null,se.current&&se.current.eventId===e.eventId&&(se.current=null,C(null),ee(e=>e+1),he.current=performance.now()+800)},Rg)},t=t=>{let o=t.events??[],s=fe.current,c=!1,l=[];for(let e of o)e.id>fe.current&&(l.push(e),e.id>s&&(s=e.id),c=!0);if(!c)return;fe.current=Math.max(fe.current,s),me.current=0,g(Ag(o,u.current));let d=!1,f=null;for(let e of l)switch(e.type){case`goal`:f=e,d=!0;break;case`half_time`:case`full_time`:case`penalty_awarded`:case`yellow_card`:case`red_card`:case`substitution`:d=!0}if(f){let o=Ug(f,t,n,r,i,a);e(o)}d&&V(t)},o=e=>{if(!B.current)return;be.current=requestAnimationFrame(o),ye.current&&(ye.current=!1,ue.current=e);let n=(e-ue.current)/1e3;ue.current=e,(!Number.isFinite(n)||n<0)&&(n=0),n>.12&&(n=.12);let r=c.current,i=r.getSnapshot(),a=i.phase,s=ae.current||R.current!==null||oe.current||se.current!==null||e<he.current||a===`halftime`||a===`fulltime`,l=i;if(s)le.current=0;else{let e=12*I.current;le.current+=n*e;let t=Math.floor(le.current/f);t>220?(t=220,le.current=0):le.current-=t*f;for(let e=0;e<t;e++)r.step();t>0&&(l=r.getSnapshot())}t(l),l.phase!==pe.current&&(pe.current=l.phase,V(l));let u=!s&&l.phase!==`halftime`&&l.phase!==`fulltime`;u!==ce.current&&(ce.current=u,ie(u)),e-de.current>=80&&V(l)};return be.current=requestAnimationFrame(o),()=>{B.current=!1,cancelAnimationFrame(be.current),z.current!==null&&(window.clearTimeout(z.current),z.current=null)}},[]),(0,F.useEffect)(()=>{if(b.phase!==`fulltime`||S!==null||ve.current)return;let e=window.setTimeout(()=>{ve.current||(ve.current=!0,l.current(c.current.getResult()))},zg);return()=>window.clearTimeout(e)},[b.phase,S]),(0,F.useEffect)(()=>()=>{ge.current!==null&&window.clearTimeout(ge.current)},[]);let Ne=(0,F.useRef)({togglePause:Te,dismissGoal:xe,closeStats:ke,closeDrawer:De,setPausedSafe:Ce,setSpeed:W,statsOpenRef:oe,drawerRef:R,pausedRef:ae,goalRef:se});return Ne.current={togglePause:Te,dismissGoal:xe,closeStats:ke,closeDrawer:De,setPausedSafe:Ce,setSpeed:W,statsOpenRef:oe,drawerRef:R,pausedRef:ae,goalRef:se},(0,F.useEffect)(()=>{let e=e=>{if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;let t=e.target,n=t?.tagName?.toLowerCase()??``;if(n===`input`||n===`textarea`||n===`select`||t?.isContentEditable===!0)return;let r=Ne.current;if(e.code===`Escape`){r.goalRef.current?(e.preventDefault(),r.dismissGoal()):r.statsOpenRef.current?(e.preventDefault(),r.closeStats()):r.drawerRef.current?(e.preventDefault(),r.closeDrawer()):r.pausedRef.current&&(e.preventDefault(),r.setPausedSafe(!1));return}let i=n===`button`||n===`a`||n===`summary`||t?.getAttribute(`role`)===`button`,a=!!t?.closest?.(`.ov, .drawer, .goal-ov, .full-ov, .drawer-ov`);if(e.code===`Space`){if(i&&a)return;e.preventDefault(),r.togglePause()}else e.code===`Digit1`||e.code===`Numpad1`?(e.preventDefault(),r.setSpeed(1)):e.code===`Digit2`||e.code===`Numpad2`?(e.preventDefault(),r.setSpeed(2)):e.code===`Digit3`||e.code===`Numpad3`?(e.preventDefault(),r.setSpeed(4)):(e.code===`Digit4`||e.code===`Numpad4`)&&(e.preventDefault(),r.setSpeed(8))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]),{engine:t,config:n,homeClub:r,awayClub:i,userSide:a,getSnapshot:(0,F.useCallback)(()=>c.current.getSnapshot(),[]),hud:b,lines:y,goal:S,dismissGoal:xe,paused:w,togglePause:Te,setPaused:Ce,speed:E,setSpeed:W,view:O,setView:we,drawer:A,openDrawer:Ee,closeDrawer:De,statsOpen:M,openStats:Oe,closeStats:ke,goalPulse:P,running:re,applyTactics:Ae,substitute:je,startSecondHalf:Me,toast:te,pushToast:U,clearToast:Se}}function Gg(e){return!e||!e.passes?0:Math.round(e.passesCompleted/e.passes*100)}function Kg(e,t){let n=e+t;return!Number.isFinite(n)||n<=0?[0,0]:[e/n*100,t/n*100]}function qg(e,t,n,r,i,a=`int`){let[o,s]=Kg(r,i),c=e=>a===`xg`?(Number.isFinite(e)?e:0).toFixed(2):a===`pct`?`${Math.round(Number.isFinite(e)?e:0)}%`:String(Math.round(Number.isFinite(e)?e:0));return{key:e,label:t,en:n,home:Number.isFinite(r)?r:0,away:Number.isFinite(i)?i:0,homeText:c(r),awayText:c(i),homePct:Number.isFinite(o)?o:50,awayPct:Number.isFinite(s)?s:50}}function Jg(e){let t=e?.home??{},n=e?.away??{};return[qg(`shots`,`射门`,`SHOTS`,t.shots??0,n.shots??0),qg(`shotsOnTarget`,`射正`,`ON TARGET`,t.shotsOnTarget??0,n.shotsOnTarget??0),qg(`xg`,`预期进球`,`xG`,t.xg??0,n.xg??0,`xg`),qg(`passes`,`传球`,`PASSES`,t.passes??0,n.passes??0),qg(`passAcc`,`传球成功率`,`PASS ACC`,Gg(t),Gg(n),`pct`),qg(`tackles`,`抢断`,`TACKLES`,t.tackles??0,n.tackles??0),qg(`interceptions`,`拦截`,`INTERCEPTIONS`,t.interceptions??0,n.interceptions??0),qg(`fouls`,`犯规`,`FOULS`,t.fouls??0,n.fouls??0),qg(`corners`,`角球`,`CORNERS`,t.corners??0,n.corners??0),qg(`offsides`,`越位`,`OFFSIDES`,t.offsides??0,n.offsides??0),qg(`yellowCards`,`黄牌`,`YELLOW`,t.yellowCards??0,n.yellowCards??0),qg(`redCards`,`红牌`,`RED`,t.redCards??0,n.redCards??0),qg(`saves`,`扑救`,`SAVES`,t.saves??0,n.saves??0)]}function Yg(e,t){let n=new Map(e.map(e=>[e.key,e]));return t.map(e=>n.get(e)).filter(e=>!!e)}var Xg=[`shots`,`shotsOnTarget`,`xg`,`passAcc`,`fouls`,`corners`],Zg=[`shots`,`shotsOnTarget`,`xg`,`passAcc`,`fouls`,`corners`,`offsides`,`saves`],Qg=[`shots`,`shotsOnTarget`,`xg`,`passes`,`passAcc`,`tackles`,`interceptions`,`fouls`,`corners`,`offsides`,`yellowCards`,`redCards`,`saves`];function $g(e){return Yg(Jg(e),Xg)}function e_(e){return Yg(Jg(e),Zg)}function t_(e){return Yg(Jg(e),Qg)}function n_(e){let t=e?.home?.possession??50,n=Math.round(Math.max(0,Math.min(100,t)));return{home:n,away:100-n}}function r_({stats:e,homeKit:t,awayKit:n,size:r=`sm`}){let{home:i,away:a}=n_(e);return(0,G.jsxs)(`div`,{className:`poss poss--${r}`,children:[(0,G.jsxs)(`div`,{className:`poss__row`,children:[(0,G.jsxs)(`span`,{className:`poss__pct`,style:{color:t.bar},children:[i,`%`]}),(0,G.jsxs)(`span`,{className:`poss__label`,children:[`控球率 `,(0,G.jsx)(`i`,{children:`POSSESSION`})]}),(0,G.jsxs)(`span`,{className:`poss__pct`,style:{color:n.bar},children:[a,`%`]})]}),(0,G.jsxs)(`div`,{className:`poss__track`,role:`img`,"aria-label":`控球率：主队 ${i}%，客队 ${a}%`,children:[(0,G.jsx)(`span`,{className:`poss__fill`,style:{width:`${i}%`,background:t.bar}}),(0,G.jsx)(`span`,{className:`poss__fill`,style:{width:`${a}%`,background:n.bar}})]})]})}function i_({rows:e,homeKit:t,awayKit:n,size:r=`sm`,className:i}){return(0,G.jsx)(`div`,{className:`srows srows--${r} ${i??``}`.trim(),children:e.map(e=>(0,G.jsxs)(`div`,{className:`srow`,children:[(0,G.jsx)(`span`,{className:`srow__v srow__v--home`,children:e.homeText}),(0,G.jsxs)(`div`,{className:`srow__mid`,children:[(0,G.jsxs)(`div`,{className:`srow__labels`,children:[(0,G.jsx)(`span`,{className:`srow__label`,children:e.label}),(0,G.jsx)(`span`,{className:`srow__en`,children:e.en})]}),(0,G.jsxs)(`div`,{className:`srow__bar`,"aria-hidden":`true`,children:[e.homePct>0&&(0,G.jsx)(`span`,{className:`srow__fill`,style:{width:`${e.homePct}%`,background:t.bar}}),e.awayPct>0&&(0,G.jsx)(`span`,{className:`srow__fill`,style:{width:`${e.awayPct}%`,background:n.bar}})]})]}),(0,G.jsx)(`span`,{className:`srow__v srow__v--away`,children:e.awayText})]},e.key))})}function a_({options:e,value:t,onChange:n,ariaLabel:r,className:i,tone:a=`lime`,style:o}){return(0,G.jsx)(`div`,{className:`segseg segseg--${a} ${i??``}`.trim(),role:`group`,"aria-label":r,style:o,children:e.map(e=>{let r=e.value===t;return(0,G.jsx)(`button`,{type:`button`,className:`segseg__btn ${r?`is-active`:``}`,"aria-pressed":r,title:e.hint,onClick:()=>n(e.value),children:e.label},e.value)})})}function o_({value:e,onChange:t,className:n}){return(0,G.jsx)(`div`,{className:`speedsw ${n??``}`.trim(),role:`group`,"aria-label":`比赛速度`,children:Ig.map((n,r)=>(0,G.jsxs)(`button`,{type:`button`,className:`speedsw__btn ${e===n?`is-active`:``}`,"aria-pressed":e===n,title:`${n}× 速度（快捷键 ${r+1}）`,onClick:()=>t(n),children:[n,`×`]},n))})}function s_({value:e,onChange:t,className:n,disabledValues:r}){return(0,G.jsx)(`div`,{className:`viewsw ${n??``}`.trim(),role:`group`,"aria-label":`比赛视角`,children:Lg.map((n,i)=>{let a=n.value===e,o=r?.includes(n.value)??!1;return(0,G.jsxs)(F.Fragment,{children:[i===3&&(0,G.jsx)(`span`,{className:`viewsw__sep`,"aria-hidden":`true`}),(0,G.jsx)(`button`,{type:`button`,className:`viewsw__btn ${a?`is-active`:``}`,"aria-pressed":a,title:n.hint,disabled:o,onClick:()=>t(n.value),children:n.label})]},n.value)})})}function c_({children:e}){return(0,G.jsx)(`kbd`,{className:`mkbd`,children:e})}function l_(e,t){return t===`halftime`?`中场休息`:t===`fulltime`?`全场结束`:e===1?`上半场`:`下半场`}var u_=[{key:`mentality`,label:`心态`,en:`MENTALITY`,options:p},{key:`pressing`,label:`逼抢`,en:`PRESSING`,options:m},{key:`tempo`,label:`节奏`,en:`TEMPO`,options:O},{key:`width`,label:`宽度`,en:`WIDTH`,options:j},{key:`line`,label:`防线`,en:`DEFENSIVE LINE`,options:D},{key:`passing`,label:`传球`,en:`PASSING`,options:C}],d_=[`mentality`,`pressing`,`tempo`];function f_(e,t){return e.find(e=>e.value===t)?.label??t}function p_(e,t){return e.find(e=>e.value===t)?.hint??``}var m_={narrow:`收窄`,normal:`标准`,wide:`拉开`},h_={deep:`回收`,standard:`标准`,high:`前压`};function g_(e){return[`心态：${f_(p,e.mentality)}`,`逼抢：${f_(m,e.pressing)}`,`节奏：${f_(O,e.tempo)}速`,`宽度：${m_[e.width]??f_(j,e.width)}`,`防线：${h_[e.line]??f_(D,e.line)}`,`传球：${f_(C,e.passing)}`].join(` · `)}function __(e,t){return Object.keys(t).every(n=>e[n]===t[n])}function v_({api:e,keys:t}){let n=e.userSide,r=e.hud.tactics[n],i=u_.filter(e=>t.includes(e.key));return(0,G.jsx)(`div`,{className:`trows`,children:i.map(t=>{let n=r[t.key],i=p_(t.options,n);return(0,G.jsxs)(`div`,{className:`trow`,children:[(0,G.jsxs)(`div`,{className:`trow__head`,children:[(0,G.jsxs)(`div`,{className:`trow__title`,children:[(0,G.jsx)(`span`,{className:`trow__label`,children:t.label}),(0,G.jsx)(`span`,{className:`trow__en`,children:t.en})]}),(0,G.jsx)(`span`,{className:`trow__hint`,children:i})]}),(0,G.jsx)(a_,{ariaLabel:`${t.label}调整`,options:t.options.map(e=>({value:e.value,label:e.label,hint:e.hint})),value:n,onChange:n=>e.applyTactics({[t.key]:n}),className:`trow__seg`})]},t.key)})})}function y_({api:e,onMore:t}){return(0,G.jsxs)(`div`,{className:`qtac`,children:[(0,G.jsx)(v_,{api:e,keys:d_}),(0,G.jsxs)(`div`,{className:`qtac__foot`,children:[(0,G.jsx)(`span`,{className:`qtac__note`,children:`调整即时生效，球员会在数秒内做出反应。`}),t&&(0,G.jsxs)(`button`,{type:`button`,className:`qtac__more`,onClick:t,children:[(0,G.jsx)(o,{size:13}),` 更多战术选项`]})]})]})}function b_({api:e}){let t=e.userSide,n=t===`home`?e.homeClub:e.awayClub,r=e.hud.tactics[t],i=t===`home`?e.config.homeSetup:e.config.awaySetup,a=w(i.formation),o=c.find(e=>__(r,e.tactics))??null;return(0,G.jsxs)(`div`,{className:`tp`,children:[(0,G.jsxs)(`div`,{className:`tp__summary`,children:[(0,G.jsxs)(`div`,{className:`tp__summary-head`,children:[(0,G.jsx)(`span`,{className:`tp__summary-kicker`,children:`当前指令 · GAME PLAN`}),(0,G.jsxs)(`span`,{className:`tp__formation`,children:[`阵型 `,a.name,` `,(0,G.jsx)(`i`,{children:`赛中不可更改`})]})]}),(0,G.jsx)(`div`,{className:`tp__summary-text`,children:g_(r)})]}),(0,G.jsxs)(`div`,{className:`tp__section`,children:[(0,G.jsxs)(`div`,{className:`tp__section-head`,children:[(0,G.jsx)(`span`,{className:`tp__section-title`,children:`快速预设`}),(0,G.jsx)(`span`,{className:`tp__section-sub`,children:`PRESETS · 一键切换整套比赛计划`})]}),(0,G.jsx)(`div`,{className:`tp__presets`,children:c.map(t=>{let n=o?.id===t.id;return(0,G.jsxs)(`button`,{type:`button`,className:`tpreset ${n?`is-active`:``}`,title:t.tagline,"aria-pressed":n,onClick:()=>e.applyTactics(t.tactics),children:[(0,G.jsx)(`span`,{className:`tpreset__name`,children:t.name}),(0,G.jsx)(`span`,{className:`tpreset__tag`,children:t.tagline}),n&&(0,G.jsx)(`span`,{className:`tpreset__check`,children:(0,G.jsx)(s,{size:11})})]},t.id)})})]}),(0,G.jsxs)(`div`,{className:`tp__section`,children:[(0,G.jsxs)(`div`,{className:`tp__section-head`,children:[(0,G.jsx)(`span`,{className:`tp__section-title`,children:`临场指令`}),(0,G.jsx)(`span`,{className:`tp__section-sub`,children:`INSTRUCTIONS · 点击即生效`})]}),(0,G.jsx)(v_,{api:e,keys:u_.map(e=>e.key)})]}),(0,G.jsxs)(`div`,{className:`tp__note`,children:[(0,G.jsx)(E,{club:n,size:22}),(0,G.jsxs)(`p`,{children:[`你正在执教 `,(0,G.jsx)(`b`,{children:n.shortName||n.name}),`。战术变化会即时写入比赛引擎，对手 AI 也会随之调整；换人名额与阵容请在「换人调整」中操作。`]})]})]})}function x_(e){return e>=65?`#d2ff5c`:e>=42?`#f3c56b`:`#ff6a48`}function S_({api:e}){let t=e.userSide,[r,i]=(0,F.useState)(null),[o,c]=(0,F.useState)(null),[l,u]=(0,F.useState)(null),[d,f]=(0,F.useState)(null),p=e.hud.players,m=e.hud.subsUsed[t]??0,_=Math.max(0,5-m),v=e.hud.bench[t]??[],y=t===`home`?e.config.homeSetup:e.config.awaySetup,b=w(y.formation),x=t===`home`?e.homeClub:e.awayClub,C=(0,F.useMemo)(()=>{let e=p.filter(e=>e.team===t),n=[],r=new Set;for(let t of b.slots){let i=e.find(e=>e.slotId===t.id&&!r.has(e.id));i&&(n.push(i),r.add(i.id))}for(let t of e)r.has(t.id)||n.push(t);return n},[p,t,b]),T=(0,F.useMemo)(()=>{let t=[];for(let n of v){let r=e.config.players[n];r&&t.push(r)}return t},[v,e.config.players]),D=C.map(e=>e.id).join(`|`),O=v.join(`|`);(0,F.useEffect)(()=>{r&&!D.split(`|`).includes(r)&&i(null)},[r,D]),(0,F.useEffect)(()=>{o&&!O.split(`|`).includes(o)&&c(null)},[o,O]),(0,F.useEffect)(()=>{if(!d)return;let e=window.setTimeout(()=>f(null),2400);return()=>window.clearTimeout(e)},[d]);let k=!!(r&&o&&_>0),j=r?e.config.players[r]:null,M=o?e.config.players[o]:null,P=()=>{if(!r||!o)return;let t=e.substitute(r,o);t.ok?(u(null),f(t.message),i(null),c(null)):(u(t.message),f(null))},ee=_<=0;return(0,G.jsxs)(`div`,{className:`subs`,children:[(0,G.jsxs)(`div`,{className:`subs__summary`,children:[(0,G.jsxs)(`div`,{className:`subs__count`,children:[(0,G.jsx)(`span`,{className:`subs__count-label`,children:`已用换人`}),(0,G.jsxs)(`span`,{className:`subs__count-num`,children:[m,(0,G.jsxs)(`i`,{children:[`/`,5]})]})]}),(0,G.jsx)(`div`,{className:`subs__pips`,"aria-hidden":`true`,children:Array.from({length:5}).map((e,t)=>(0,G.jsx)(`span`,{className:`subs__pip ${t<m?`is-used`:t<m+_?`is-left`:``}`},t))}),(0,G.jsx)(`span`,{className:`subs__remain ${_===0?`is-none`:``}`,children:_===0?`名额已用完`:`剩余 ${_} 个名额`})]}),(0,G.jsxs)(`div`,{className:`subs__legend`,children:[(0,G.jsxs)(`span`,{className:`subs__legend-team`,children:[(0,G.jsx)(E,{club:x,size:20}),` `,x.shortName||x.name]}),(0,G.jsxs)(`span`,{className:`subs__legend-hint`,children:[`仅可调整你的球队 · 最多 `,5,` 次换人`]})]}),(0,G.jsxs)(`div`,{className:`subs__cols`,children:[(0,G.jsxs)(`section`,{className:`subs__col`,"aria-label":`场上球员`,children:[(0,G.jsxs)(`div`,{className:`subs__col-head`,children:[(0,G.jsxs)(`span`,{children:[`场上球员 `,(0,G.jsx)(`i`,{children:`ON PITCH`})]}),(0,G.jsx)(`span`,{className:`subs__col-tag subs__col-tag--out`,children:`换下`})]}),(0,G.jsxs)(`div`,{className:`subs__list`,role:`listbox`,"aria-label":`选择被换下的球员`,children:[C.map(e=>{let t=r===e.id,n=S(e.rating);return(0,G.jsxs)(`button`,{type:`button`,role:`option`,"aria-selected":t,disabled:ee,className:`subs__player ${t?`is-selected is-out`:``}`,onClick:()=>{i(t?null:e.id),u(null),f(null)},children:[(0,G.jsx)(`span`,{className:`subs__num`,children:e.number}),(0,G.jsxs)(`span`,{className:`subs__pinfo`,children:[(0,G.jsxs)(`span`,{className:`subs__pname`,children:[e.name,(0,G.jsx)(`span`,{className:`subs__pos`,children:h[e.position]??e.position})]}),(0,G.jsxs)(`span`,{className:`subs__pmeta`,children:[(0,G.jsx)(`span`,{className:`subs__rating subs__rating--${n}`,children:e.rating.toFixed(1)}),(0,G.jsx)(`span`,{className:`subs__stam`,title:`体能 ${Math.round(e.stamina)}`,children:(0,G.jsx)(`i`,{style:{width:`${g(e.stamina,0,100)}%`,background:x_(e.stamina)}})})]})]}),t&&(0,G.jsx)(`span`,{className:`subs__mark`,children:(0,G.jsx)(s,{size:12})})]},e.id)}),C.length===0&&(0,G.jsx)(`div`,{className:`subs__empty`,children:`暂无场上球员数据`})]})]}),(0,G.jsxs)(`div`,{className:`subs__arrow`,"aria-hidden":`true`,children:[(0,G.jsx)(`span`,{className:`subs__arrow-line`}),(0,G.jsx)(n,{size:15})]}),(0,G.jsxs)(`section`,{className:`subs__col`,"aria-label":`替补席`,children:[(0,G.jsxs)(`div`,{className:`subs__col-head`,children:[(0,G.jsxs)(`span`,{children:[`替补席 `,(0,G.jsx)(`i`,{children:`BENCH`})]}),(0,G.jsx)(`span`,{className:`subs__col-tag subs__col-tag--in`,children:`换上`})]}),(0,G.jsxs)(`div`,{className:`subs__list`,role:`listbox`,"aria-label":`选择替补登场的球员`,children:[T.map(e=>{let t=o===e.id;return(0,G.jsxs)(`button`,{type:`button`,role:`option`,"aria-selected":t,disabled:ee,className:`subs__player ${t?`is-selected is-in`:``}`,onClick:()=>{c(t?null:e.id),u(null),f(null)},children:[(0,G.jsx)(`span`,{className:`subs__num subs__num--bench`,children:e.number}),(0,G.jsxs)(`span`,{className:`subs__pinfo`,children:[(0,G.jsxs)(`span`,{className:`subs__pname`,children:[e.name,(0,G.jsx)(`span`,{className:`subs__pos`,children:h[e.position]??e.position})]}),(0,G.jsxs)(`span`,{className:`subs__pmeta`,children:[(0,G.jsxs)(`span`,{className:`subs__ovr`,children:[`OVR `,e.ovr]}),(0,G.jsxs)(`span`,{className:`subs__form`,children:[`状态 `,e.form>=70?`火热`:e.form>=50?`平稳`:`一般`]})]})]}),t&&(0,G.jsx)(`span`,{className:`subs__mark`,children:(0,G.jsx)(s,{size:12})})]},e.id)}),T.length===0&&(0,G.jsxs)(`div`,{className:`subs__empty`,children:[(0,G.jsx)(A,{size:18}),(0,G.jsx)(`span`,{children:`替补席已无人可用`})]})]})]})]}),(0,G.jsxs)(`div`,{className:`subs__bar`,children:[(0,G.jsxs)(`div`,{className:`subs__pick`,children:[j?(0,G.jsxs)(`span`,{className:`subs__pick-chip subs__pick-chip--out`,children:[(0,G.jsx)(`i`,{children:`OUT`}),j.name]}):(0,G.jsx)(`span`,{className:`subs__pick-empty`,children:`① 选择被换下的球员`}),(0,G.jsx)(n,{size:12,className:`subs__pick-arrow`}),M?(0,G.jsxs)(`span`,{className:`subs__pick-chip subs__pick-chip--in`,children:[(0,G.jsx)(`i`,{children:`IN`}),M.name]}):(0,G.jsx)(`span`,{className:`subs__pick-empty`,children:`② 选择替补登场的球员`})]}),(0,G.jsxs)(`button`,{type:`button`,className:`btn btn--primary btn--sm subs__confirm`,onClick:P,disabled:!k,title:_<=0?`换人名额已用完`:k?void 0:`请先选择换下与换上的球员`,children:[(0,G.jsx)(a,{size:14}),` 确认换人`]})]}),l&&(0,G.jsxs)(`div`,{className:`subs__error`,role:`alert`,children:[(0,G.jsx)(N,{size:13}),` `,l]}),d&&!l&&(0,G.jsxs)(`div`,{className:`subs__done`,role:`status`,children:[(0,G.jsx)(s,{size:13}),` `,d]}),_<=0&&(0,G.jsxs)(`div`,{className:`subs__note`,children:[`换人名额已用完（每队最多 `,5,` 人），你仍可继续调整战术。`]})]})}function C_({api:e,initialTab:n,onClose:r,onResume:i}){let[s,c]=(0,F.useState)(n),l=e.userSide,d=l===`home`?e.homeClub:e.awayClub,f=e.hud.subsUsed[l]??0,p=e.hud.phase===`halftime`,m=e.homeClub.shortName||e.homeClub.name,h=e.awayClub.shortName||e.awayClub.name;return(0,F.useEffect)(()=>{c(n)},[n]),(0,G.jsx)(`div`,{className:`ov drawer-ov`,role:`presentation`,onMouseDown:e=>e.target===e.currentTarget&&r(),children:(0,G.jsxs)(`aside`,{className:`drawer`,role:`dialog`,"aria-modal":`true`,"aria-label":`临场指挥`,children:[(0,G.jsxs)(`header`,{className:`drawer__head`,children:[(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`div`,{className:`eyebrow`,children:`IN-MATCH MANAGEMENT`}),(0,G.jsxs)(`div`,{className:`drawer__title-row`,children:[(0,G.jsx)(`h2`,{className:`drawer__title`,children:`临场指挥`}),(0,G.jsxs)(`span`,{className:`drawer__team`,children:[(0,G.jsx)(E,{club:d,size:24}),` `,d.shortName||d.name]})]})]}),(0,G.jsx)(`button`,{type:`button`,className:`ovclose`,onClick:r,"aria-label":`关闭临场指挥`,children:(0,G.jsx)(u,{size:18})})]}),(0,G.jsxs)(`div`,{className:`drawer__context`,children:[(0,G.jsxs)(`span`,{className:`drawer__ctx-chip`,children:[e.hud.clockLabel,` · `,l_(e.hud.half,e.hud.phase)]}),(0,G.jsxs)(`span`,{className:`drawer__ctx-score`,children:[m,` `,(0,G.jsx)(`b`,{children:e.hud.score.home}),` - `,(0,G.jsx)(`b`,{children:e.hud.score.away}),` `,h]}),(0,G.jsxs)(`span`,{className:`drawer__ctx-subs`,children:[`换人 `,f,`/`,5]})]}),(0,G.jsxs)(`div`,{className:`drawer__tabs`,role:`tablist`,"aria-label":`临场指挥面板`,children:[(0,G.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":s===`tactics`,className:`drawer__tab ${s===`tactics`?`is-active`:``}`,onClick:()=>c(`tactics`),children:[(0,G.jsx)(o,{size:14}),` 战术调整`]}),(0,G.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":s===`subs`,className:`drawer__tab ${s===`subs`?`is-active`:``}`,onClick:()=>c(`subs`),children:[(0,G.jsx)(a,{size:14}),` 换人调整`,(0,G.jsxs)(`span`,{className:`drawer__tab-badge`,children:[f,`/`,5]})]})]}),(0,G.jsx)(`div`,{className:`drawer__body`,children:s===`tactics`?(0,G.jsx)(b_,{api:e}):(0,G.jsx)(S_,{api:e})}),(0,G.jsxs)(`footer`,{className:`drawer__foot`,children:[(0,G.jsx)(`span`,{className:`drawer__hint`,children:s===`tactics`?`调整即时生效，球员会在数秒内做出反应`:`换人名额 ${f}/5 · 仅可调整你的球队`}),(0,G.jsxs)(`div`,{className:`drawer__foot-actions`,children:[(0,G.jsx)(`button`,{type:`button`,className:`btn btn--ghost btn--sm`,onClick:r,children:`关闭`}),(0,G.jsxs)(`button`,{type:`button`,className:`btn btn--primary btn--sm`,onClick:i,children:[(0,G.jsx)(t,{size:13,fill:`currentColor`}),` `,p?`返回半场`:`继续比赛`]})]})]})]})})}function w_({api:e,onStartSecondHalf:r,onOpenTactics:i,onOpenStats:a}){let{hud:o,homeClub:s,awayClub:c,userSide:l,config:u}=e,d=dr(s,c,l),f=e_(o.stats),p=s.shortName||s.name,m=c.shortName||c.name,h=l===`home`?o.score.home:o.score.away,g=l===`home`?o.score.away:o.score.home,_=l===`home`?s:c,v=o.subsUsed[l]??0,y;return y=h>g?`比分领先：可以适当回收防线、放慢节奏，把空间关死，再寻找反击机会。`:h<g?`比分落后：提高心态与节奏，增加前场人数，同时留意对手的反击。`:`平分秋色：保持结构，耐心寻找对手防线的空当，下半场率先破门的一方将占据主动。`,(0,G.jsx)(`div`,{className:`ov ht-ov`,role:`dialog`,"aria-modal":`true`,"aria-label":`半场结束与中场调整`,children:(0,G.jsxs)(`div`,{className:`ht`,children:[(0,G.jsxs)(`header`,{className:`ht__head`,children:[(0,G.jsxs)(`div`,{className:`ht__head-left`,children:[(0,G.jsx)(`div`,{className:`eyebrow eyebrow--lime`,children:`HALF TIME · 半场结束`}),(0,G.jsxs)(`h2`,{className:`ht__headline`,children:[`上半场战罢`,(0,G.jsx)(`span`,{className:`ht__headline-dot`,children:`.`})]}),(0,G.jsxs)(`div`,{className:`ht__sub`,children:[`华夏超级联赛 · 第 `,u.round+1,` 轮 `,(0,G.jsx)(`i`,{children:`·`}),` `,s.stadium||`主场`]})]}),(0,G.jsxs)(`div`,{className:`ht__score`,"aria-label":`半场比分 ${p} ${o.score.home} 比 ${o.score.away} ${m}`,children:[(0,G.jsxs)(`div`,{className:`ht__team`,children:[(0,G.jsx)(E,{club:s,size:50}),(0,G.jsxs)(`div`,{className:`ht__team-text`,children:[(0,G.jsx)(`span`,{className:`ht__team-name`,children:p}),(0,G.jsxs)(`span`,{className:`ht__team-code`,children:[s.code,l===`home`&&(0,G.jsx)(`em`,{children:`你的球队`})]})]})]}),(0,G.jsxs)(`div`,{className:`ht__nums`,children:[(0,G.jsx)(`b`,{className:`ht__num`,children:o.score.home},`h-${o.score.home}`),(0,G.jsx)(`i`,{children:`:`}),(0,G.jsx)(`b`,{className:`ht__num`,children:o.score.away},`a-${o.score.away}`)]}),(0,G.jsxs)(`div`,{className:`ht__team ht__team--away`,children:[(0,G.jsxs)(`div`,{className:`ht__team-text`,children:[(0,G.jsx)(`span`,{className:`ht__team-name`,children:m}),(0,G.jsxs)(`span`,{className:`ht__team-code`,children:[c.code,l===`away`&&(0,G.jsx)(`em`,{children:`你的球队`})]})]}),(0,G.jsx)(E,{club:c,size:50})]})]}),(0,G.jsxs)(`div`,{className:`ht__head-right`,children:[(0,G.jsx)(`span`,{className:`ht__clock`,children:o.clockLabel}),(0,G.jsx)(`span`,{className:`ht__clock-sub`,children:`中场休息`}),(0,G.jsxs)(`span`,{className:`ht__user-chip`,children:[(0,G.jsx)(E,{club:_,size:18,variant:`round`}),`执教 `,_.shortName||_.name]})]})]}),(0,G.jsxs)(`div`,{className:`ht__grid`,children:[(0,G.jsxs)(`section`,{className:`ht__col ht__col--stats`,"aria-label":`半场数据`,children:[(0,G.jsxs)(`div`,{className:`ht__col-head`,children:[(0,G.jsx)(`span`,{className:`ht__col-title`,children:`半场数据`}),(0,G.jsx)(`span`,{className:`ht__col-en`,children:`HALF-TIME STATS`})]}),(0,G.jsx)(r_,{stats:o.stats,homeKit:d.home,awayKit:d.away,size:`lg`}),(0,G.jsx)(i_,{rows:f,homeKit:d.home,awayKit:d.away,size:`lg`,className:`ht__stats-rows`})]}),(0,G.jsxs)(`section`,{className:`ht__col ht__col--tactics`,"aria-label":`半场战术调整`,children:[(0,G.jsxs)(`div`,{className:`ht__col-head`,children:[(0,G.jsx)(`span`,{className:`ht__col-title`,children:`战术调整`}),(0,G.jsx)(`span`,{className:`ht__col-en`,children:`QUICK TACTICS`})]}),(0,G.jsx)(y_,{api:e,onMore:i}),(0,G.jsxs)(`div`,{className:`ht__tip`,children:[(0,G.jsx)(k,{size:14}),(0,G.jsx)(`span`,{children:y})]})]}),(0,G.jsxs)(`section`,{className:`ht__col ht__col--subs`,"aria-label":`半场换人调整`,children:[(0,G.jsxs)(`div`,{className:`ht__col-head`,children:[(0,G.jsx)(`span`,{className:`ht__col-title`,children:`换人调整`}),(0,G.jsx)(`span`,{className:`ht__col-en`,children:`SUBSTITUTIONS`}),(0,G.jsxs)(`span`,{className:`ht__col-meta`,children:[v,`/`,5]})]}),(0,G.jsx)(S_,{api:e})]})]}),(0,G.jsxs)(`footer`,{className:`ht__foot`,children:[(0,G.jsxs)(`div`,{className:`ht__foot-note`,children:[(0,G.jsx)(k,{size:14}),(0,G.jsx)(`span`,{children:`下半场双方交换场地。调整好战术后，点击右侧按钮开始下半场；所有调整即时生效。`})]}),(0,G.jsxs)(`div`,{className:`ht__foot-actions`,children:[(0,G.jsx)(`button`,{type:`button`,className:`btn btn--ghost ht__stats-btn`,onClick:a,children:`完整比赛数据`}),(0,G.jsxs)(`button`,{type:`button`,className:`btn btn--primary btn--lg ht__start`,onClick:r,children:[(0,G.jsx)(t,{size:16,fill:`currentColor`}),` 开始下半场 `,(0,G.jsx)(n,{size:16})]})]})]})]})})}function T_(e){return e.ownGoal?`自摆乌龙`:e.penalty?`点球破门`:e.header?`头球破门`:e.freeKick?`任意球直接破门`:`运动战破门`}function E_(e){let{score:t,scoreBefore:n,team:r}=e,i=r===`home`?`away`:`home`,a=t[r],o=t[i],s=n[r],c=n[i];return a===o?`扳平比分`:a>o?s<c?`完成反超`:s===c?`取得领先`:`扩大领先优势`:`扳回一城`}function D_({api:e,goal:t,onDismiss:n}){let{homeClub:r,awayClub:i,config:a,userSide:o}=e,s=t.team===`home`?r:i,[c,l]=(0,F.useState)(!1);(0,F.useEffect)(()=>{let e=window.setTimeout(()=>l(!0),420);return()=>window.clearTimeout(e)},[]);let u=t.isUserGoal?`#d2ff5c`:`#ff6a48`,d=t.isUserGoal?`210, 255, 92`:`255, 106, 72`,f=fr(s.colors?.primary||`#2b6f4f`),p=T_(t),m=E_(t),h=t.ownGoal?`乌龙球`:t.penalty?`点球`:`进球`,g=t.ownGoal?`OWN GOAL`:t.penalty?`PENALTY`:`GOAL`,_=[];t.ownGoal?_.push(`${t.opponentName} 自摆乌龙`):(t.assistName&&_.push(`助攻 ${t.assistName}`),_.push(p),t.xg!==null&&_.push(`xG ${t.xg.toFixed(2)}`));let v={"--goal-accent":u,"--goal-accent-rgb":d,"--goal-glow-rgb":f};return(0,G.jsxs)(`div`,{className:`goal-ov ${t.isUserGoal?`goal-ov--user`:`goal-ov--opp`} ${c?`is-armed`:``}`,style:v,role:`dialog`,"aria-modal":`true`,"aria-label":`进球：${t.scorerName}，${t.minuteText}，${t.teamName}`,"aria-live":`assertive`,onClick:()=>{c&&n()},children:[(0,G.jsxs)(`div`,{className:`goal-ov__bg`,"aria-hidden":`true`,children:[(0,G.jsx)(`span`,{className:`goal-ov__glow`}),(0,G.jsx)(`span`,{className:`goal-ov__beam goal-ov__beam--a`}),(0,G.jsx)(`span`,{className:`goal-ov__beam goal-ov__beam--b`}),(0,G.jsx)(`span`,{className:`goal-ov__beam goal-ov__beam--c`}),(0,G.jsx)(`span`,{className:`goal-ov__grid`}),(0,G.jsx)(`span`,{className:`goal-ov__vignette`})]}),(0,G.jsxs)(`div`,{className:`goal-ov__inner`,children:[(0,G.jsxs)(`div`,{className:`goal-ov__kicker`,children:[(0,G.jsxs)(`span`,{className:`goal-ov__chip`,children:[(0,G.jsx)(`i`,{className:`goal-ov__chip-dot`}),h,(0,G.jsx)(`em`,{children:`·`}),g]}),(0,G.jsx)(`span`,{className:`goal-ov__who ${t.isUserGoal?`is-user`:`is-opp`}`,children:t.isUserGoal?`你的球队`:`对手进球`}),(0,G.jsxs)(`span`,{className:`goal-ov__comp`,children:[`华夏超级联赛 · 第 `,a.round+1,` 轮`]})]}),(0,G.jsxs)(`div`,{className:`goal-ov__hero`,children:[t.scorerNumber!==null&&(0,G.jsx)(`span`,{className:`goal-ov__ghost`,"aria-hidden":`true`,children:t.scorerNumber}),(0,G.jsx)(`h1`,{className:`goal-ov__word`,"aria-hidden":`true`,children:`GOAL`}),(0,G.jsx)(`span`,{className:`goal-ov__cn`,"aria-hidden":`true`,children:`进球`})]}),(0,G.jsxs)(`div`,{className:`goal-ov__scorer`,children:[(0,G.jsx)(`span`,{className:`goal-ov__minute`,children:t.minuteLabel}),(0,G.jsx)(`div`,{className:`goal-ov__crest`,children:(0,G.jsx)(E,{club:s,size:58})}),(0,G.jsxs)(`div`,{className:`goal-ov__who-block`,children:[(0,G.jsxs)(`div`,{className:`goal-ov__name`,children:[t.scorerName,t.scorerNumber!==null&&(0,G.jsxs)(`span`,{className:`goal-ov__num`,children:[`#`,t.scorerNumber]}),(0,G.jsx)(`span`,{className:`goal-ov__state`,children:m})]}),(0,G.jsxs)(`div`,{className:`goal-ov__meta`,children:[(0,G.jsx)(`span`,{className:`goal-ov__teamname`,children:t.teamName}),_.map(e=>(0,G.jsxs)(`span`,{className:`goal-ov__metapart`,children:[(0,G.jsx)(`i`,{children:`·`}),e]},e))]})]})]}),(0,G.jsxs)(`div`,{className:`goal-ov__board`,children:[(0,G.jsxs)(`div`,{className:`goal-ov__bside ${t.team===`home`?`is-scoring`:``}`,children:[(0,G.jsx)(E,{club:r,size:32,variant:`round`}),(0,G.jsx)(`span`,{className:`goal-ov__bname`,children:r.shortName||r.name})]}),(0,G.jsxs)(`div`,{className:`goal-ov__bscore`,children:[(0,G.jsx)(`b`,{className:t.team===`home`?`is-scoring`:``,children:t.score.home}),(0,G.jsx)(`i`,{children:`:`}),(0,G.jsx)(`b`,{className:t.team===`away`?`is-scoring`:``,children:t.score.away})]}),(0,G.jsxs)(`div`,{className:`goal-ov__bside goal-ov__bside--away ${t.team===`away`?`is-scoring`:``}`,children:[(0,G.jsx)(`span`,{className:`goal-ov__bname`,children:i.shortName||i.name}),(0,G.jsx)(E,{club:i,size:32,variant:`round`})]})]}),(0,G.jsxs)(`div`,{className:`goal-ov__foot`,children:[(0,G.jsx)(`span`,{className:`goal-ov__hint`,children:c?`点击任意处继续 · 即将自动继续`:`进球回放中…`}),(0,G.jsx)(`span`,{className:`goal-ov__progress`,"aria-hidden":`true`,children:(0,G.jsx)(`i`,{style:{animationDuration:`${Rg}ms`}})}),(0,G.jsx)(`span`,{className:`goal-ov__minute-tag`,children:t.minuteText})]})]})]})}function O_({api:e}){let{hud:t,homeClub:n,awayClub:r,userSide:i,config:a,lines:o}=e,s=n.shortName||n.name,c=r.shortName||r.name,l=t.score.home,u=t.score.away,d=i===`home`?l:u,f=i===`home`?u:l,p=d>f?`win`:d<f?`loss`:`draw`,m=p===`win`?`拿下三分`:p===`loss`?`遗憾告负`:`各取一分`,h=p===`win`?`VICTORY`:p===`loss`?`DEFEAT`:`DRAW`,g=i===`home`?n:r,_=o.filter(e=>e.type===`goal`),v=_.filter(e=>e.team===`home`),y=_.filter(e=>e.team===`away`),b=v.slice(0,4),x=y.slice(0,4);return(0,G.jsxs)(`div`,{className:`ov full-ov full-ov--${p}`,role:`dialog`,"aria-modal":`true`,"aria-label":`全场结束`,"aria-live":`assertive`,children:[(0,G.jsxs)(`div`,{className:`full-ov__bg`,"aria-hidden":`true`,children:[(0,G.jsx)(`span`,{className:`full-ov__ghost`,children:`FULL TIME`}),(0,G.jsx)(`span`,{className:`full-ov__glow`})]}),(0,G.jsxs)(`div`,{className:`full-ov__inner`,children:[(0,G.jsxs)(`div`,{className:`full-ov__kicker`,children:[(0,G.jsxs)(`span`,{className:`full-ov__chip`,children:[(0,G.jsx)(`i`,{}),`全场结束 `,(0,G.jsx)(`em`,{children:`·`}),` FULL TIME`]}),(0,G.jsxs)(`span`,{className:`full-ov__comp`,children:[`华夏超级联赛 · 第 `,a.round+1,` 轮`]})]}),(0,G.jsxs)(`div`,{className:`full-ov__teams`,children:[(0,G.jsxs)(`div`,{className:`full-ov__team`,children:[(0,G.jsx)(E,{club:n,size:72}),(0,G.jsx)(`span`,{className:`full-ov__tname`,children:s}),(0,G.jsxs)(`span`,{className:`full-ov__tcode`,children:[n.code,i===`home`&&(0,G.jsx)(`em`,{children:`你的球队`})]})]}),(0,G.jsxs)(`div`,{className:`full-ov__score`,children:[(0,G.jsx)(`b`,{children:l},`fh-${l}`),(0,G.jsx)(`i`,{children:`:`}),(0,G.jsx)(`b`,{children:u},`fa-${u}`)]}),(0,G.jsxs)(`div`,{className:`full-ov__team full-ov__team--away`,children:[(0,G.jsx)(E,{club:r,size:72}),(0,G.jsx)(`span`,{className:`full-ov__tname`,children:c}),(0,G.jsxs)(`span`,{className:`full-ov__tcode`,children:[r.code,i===`away`&&(0,G.jsx)(`em`,{children:`你的球队`})]})]})]}),(0,G.jsxs)(`div`,{className:`full-ov__verdict`,children:[(0,G.jsxs)(`span`,{className:`full-ov__verdict-cn`,children:[(0,G.jsx)(E,{club:g,size:22,variant:`round`}),m]}),(0,G.jsx)(`span`,{className:`full-ov__verdict-en`,children:h}),(0,G.jsx)(`span`,{className:`full-ov__verdict-note`,children:p===`win`?`你的球队笑到最后`:p===`loss`?`胜负已分，下一场再来`:`双方握手言和`})]}),(v.length>0||y.length>0)&&(0,G.jsxs)(`div`,{className:`full-ov__scorers`,children:[(0,G.jsxs)(`div`,{className:`full-ov__scorers-side`,children:[b.map(e=>(0,G.jsxs)(`span`,{className:`full-ov__scorer`,children:[(0,G.jsx)(`i`,{}),e.playerName??`球员`,` `,e.minuteLabel]},e.id)),v.length>4&&(0,G.jsxs)(`span`,{className:`full-ov__scorer full-ov__scorer--more`,children:[(0,G.jsx)(`i`,{}),`另有 `,v.length-4,` 球`]})]}),(0,G.jsx)(`span`,{className:`full-ov__scorers-mid`,children:`进球`}),(0,G.jsxs)(`div`,{className:`full-ov__scorers-side full-ov__scorers-side--away`,children:[x.map(e=>(0,G.jsxs)(`span`,{className:`full-ov__scorer`,children:[e.playerName??`球员`,` `,e.minuteLabel,(0,G.jsx)(`i`,{})]},e.id)),y.length>4&&(0,G.jsxs)(`span`,{className:`full-ov__scorer full-ov__scorer--more`,children:[`另有 `,y.length-4,` 球`,(0,G.jsx)(`i`,{})]})]})]}),(0,G.jsx)(`div`,{className:`full-ov__progress`,"aria-hidden":`true`,children:(0,G.jsx)(`i`,{style:{animationDuration:`${zg}ms`}})}),(0,G.jsxs)(`div`,{className:`full-ov__hint`,children:[(0,G.jsx)(`span`,{className:`full-ov__hint-dot`}),`正在生成比赛报告… `,(0,G.jsx)(`i`,{children:`PREPARING MATCH REPORT`})]})]})]})}function k_({api:e}){let{hud:n,homeClub:r,awayClub:i,userSide:s}=e,c=r.shortName||r.name,l=i.shortName||i.name,u=n.subsUsed[s]??0;return(0,G.jsx)(`div`,{className:`ov pause-ov`,role:`dialog`,"aria-modal":`true`,"aria-label":`比赛暂停`,onMouseDown:t=>{t.target===t.currentTarget&&e.setPaused(!1)},children:(0,G.jsxs)(`div`,{className:`pause`,children:[(0,G.jsxs)(`div`,{className:`pause__top`,children:[(0,G.jsxs)(`div`,{className:`pause__heading`,children:[(0,G.jsx)(`div`,{className:`eyebrow eyebrow--lime`,children:`MATCH PAUSED`}),(0,G.jsxs)(`h2`,{className:`pause__title`,children:[`比赛暂停`,(0,G.jsx)(`span`,{children:`.`})]}),(0,G.jsx)(`p`,{className:`pause__sub`,children:`比赛时钟已停止。调整战术后，回到场上继续战斗。`})]}),(0,G.jsxs)(`div`,{className:`pause__mini`,children:[(0,G.jsxs)(`div`,{className:`pause__mini-row`,children:[(0,G.jsxs)(`span`,{className:`pause__mini-team`,children:[(0,G.jsx)(E,{club:r,size:30}),` `,c]}),(0,G.jsxs)(`span`,{className:`pause__mini-score`,children:[(0,G.jsx)(`b`,{children:n.score.home}),(0,G.jsx)(`i`,{children:`:`}),(0,G.jsx)(`b`,{children:n.score.away})]}),(0,G.jsxs)(`span`,{className:`pause__mini-team pause__mini-team--away`,children:[l,` `,(0,G.jsx)(E,{club:i,size:30})]})]}),(0,G.jsxs)(`div`,{className:`pause__mini-meta`,children:[(0,G.jsx)(`span`,{className:`pause__mini-clock`,children:n.clockLabel}),(0,G.jsx)(`span`,{children:l_(n.half,n.phase)}),(0,G.jsx)(`span`,{className:`pause__mini-dot`}),(0,G.jsx)(`span`,{children:`调整战术后将即时生效`})]})]})]}),(0,G.jsxs)(`div`,{className:`pause__actions`,children:[(0,G.jsxs)(`button`,{type:`button`,className:`pause__resume`,onClick:()=>e.setPaused(!1),children:[(0,G.jsx)(`span`,{className:`pause__resume-icon`,children:(0,G.jsx)(t,{size:18,fill:`currentColor`})}),(0,G.jsxs)(`span`,{className:`pause__resume-text`,children:[(0,G.jsx)(`b`,{children:`继续比赛`}),(0,G.jsx)(`i`,{children:`RESUME MATCH`})]}),(0,G.jsx)(c_,{children:`Space`})]}),(0,G.jsxs)(`div`,{className:`pause__acts`,children:[(0,G.jsxs)(`button`,{type:`button`,className:`pause__act`,onClick:()=>e.openDrawer(`tactics`),children:[(0,G.jsx)(`span`,{className:`pause__act-icon`,children:(0,G.jsx)(o,{size:18})}),(0,G.jsxs)(`span`,{className:`pause__act-text`,children:[(0,G.jsx)(`b`,{children:`战术调整`}),(0,G.jsx)(`i`,{children:`心态 · 逼抢 · 节奏 · 宽度 · 防线 · 传球`})]})]}),(0,G.jsxs)(`button`,{type:`button`,className:`pause__act`,onClick:()=>e.openDrawer(`subs`),children:[(0,G.jsx)(`span`,{className:`pause__act-icon`,children:(0,G.jsx)(a,{size:18})}),(0,G.jsxs)(`span`,{className:`pause__act-text`,children:[(0,G.jsxs)(`b`,{children:[`换人调整 `,(0,G.jsxs)(`em`,{children:[u,`/`,5]})]}),(0,G.jsx)(`i`,{children:`最多 5 次换人 · 仅限你的球队`})]})]}),(0,G.jsxs)(`button`,{type:`button`,className:`pause__act`,onClick:()=>e.openStats(),children:[(0,G.jsx)(`span`,{className:`pause__act-icon`,children:(0,G.jsx)(k,{size:18})}),(0,G.jsxs)(`span`,{className:`pause__act-text`,children:[(0,G.jsx)(`b`,{children:`比赛数据`}),(0,G.jsx)(`i`,{children:`控球 · 射门 · xG · 传球 · 对抗`})]})]})]})]}),(0,G.jsxs)(`div`,{className:`pause__rows`,children:[(0,G.jsxs)(`div`,{className:`pause__row`,children:[(0,G.jsxs)(`span`,{className:`pause__row-label`,children:[`比赛速度 `,(0,G.jsx)(`i`,{children:`SPEED`})]}),(0,G.jsx)(o_,{value:e.speed,onChange:e.setSpeed})]}),(0,G.jsxs)(`div`,{className:`pause__row`,children:[(0,G.jsxs)(`span`,{className:`pause__row-label`,children:[`比赛视角 `,(0,G.jsx)(`i`,{children:`VIEW`})]}),(0,G.jsx)(s_,{value:e.view,onChange:e.setView})]})]}),(0,G.jsxs)(`div`,{className:`pause__foot`,children:[(0,G.jsxs)(`span`,{children:[(0,G.jsx)(c_,{children:`Space`}),` 继续 / 暂停`]}),(0,G.jsxs)(`span`,{children:[(0,G.jsx)(c_,{children:`Esc`}),` 返回比赛`]}),(0,G.jsxs)(`span`,{children:[(0,G.jsx)(c_,{children:`1`}),(0,G.jsx)(c_,{children:`2`}),(0,G.jsx)(c_,{children:`3`}),(0,G.jsx)(c_,{children:`4`}),` 切换速度`]})]})]})})}function A_({api:e,onClose:t}){let{hud:n,homeClub:r,awayClub:i,userSide:a}=e,o=dr(r,i,a),s=t_(n.stats),c=r.shortName||r.name,l=i.shortName||i.name,d=(0,F.useRef)(null);return(0,F.useEffect)(()=>{d.current?.focus()},[]),(0,G.jsx)(`div`,{className:`ov stats-ov`,role:`dialog`,"aria-modal":`true`,"aria-label":`完整比赛数据`,onMouseDown:e=>{e.target===e.currentTarget&&t()},children:(0,G.jsxs)(`div`,{className:`statspanel`,ref:d,tabIndex:-1,children:[(0,G.jsxs)(`header`,{className:`statspanel__head`,children:[(0,G.jsxs)(`div`,{children:[(0,G.jsx)(`div`,{className:`eyebrow eyebrow--lime`,children:`FULL MATCH STATS`}),(0,G.jsx)(`h2`,{className:`statspanel__title`,children:`比赛数据`})]}),(0,G.jsxs)(`div`,{className:`statspanel__score`,children:[(0,G.jsxs)(`span`,{className:`statspanel__s-side`,children:[(0,G.jsx)(E,{club:r,size:30}),` `,c]}),(0,G.jsxs)(`span`,{className:`statspanel__s-nums`,children:[(0,G.jsx)(`b`,{children:n.score.home}),(0,G.jsx)(`i`,{children:`:`}),(0,G.jsx)(`b`,{children:n.score.away})]}),(0,G.jsxs)(`span`,{className:`statspanel__s-side statspanel__s-side--away`,children:[l,` `,(0,G.jsx)(E,{club:i,size:30})]}),(0,G.jsxs)(`span`,{className:`statspanel__clock`,children:[n.clockLabel,` · `,l_(n.half,n.phase)]})]}),(0,G.jsx)(`button`,{type:`button`,className:`ovclose`,onClick:t,"aria-label":`关闭比赛数据`,children:(0,G.jsx)(u,{size:18})})]}),(0,G.jsxs)(`div`,{className:`statspanel__legend`,children:[(0,G.jsxs)(`span`,{className:`statspanel__legend-team`,children:[(0,G.jsx)(`i`,{style:{background:o.home.bar}}),` `,c,a===`home`&&(0,G.jsx)(`em`,{children:`你的球队`})]}),(0,G.jsx)(`span`,{className:`statspanel__legend-vs`,children:`VS`}),(0,G.jsxs)(`span`,{className:`statspanel__legend-team statspanel__legend-team--away`,children:[a===`away`&&(0,G.jsx)(`em`,{children:`你的球队`}),` `,l,(0,G.jsx)(`i`,{style:{background:o.away.bar}})]})]}),(0,G.jsx)(r_,{stats:n.stats,homeKit:o.home,awayKit:o.away,size:`lg`}),(0,G.jsx)(i_,{rows:s,homeKit:o.home,awayKit:o.away,size:`lg`,className:`statspanel__rows`}),(0,G.jsxs)(`footer`,{className:`statspanel__foot`,children:[(0,G.jsx)(`span`,{className:`statspanel__note`,children:`数据来自实时比赛引擎 · 传球成功率为已完成传球 / 总传球`}),(0,G.jsx)(`button`,{type:`button`,className:`btn btn--primary btn--sm`,onClick:t,children:`返回比赛`})]})]})})}function j_({toast:e,onClear:t}){if(!e)return null;let n=e.tone===`ok`?s:e.tone===`error`?N:k;return(0,G.jsxs)(`button`,{type:`button`,className:`mtoast mtoast--${e.tone}`,onClick:t,role:`status`,"aria-live":`polite`,children:[(0,G.jsx)(`span`,{className:`mtoast__icon`,children:(0,G.jsx)(n,{size:14})}),(0,G.jsx)(`span`,{className:`mtoast__text`,children:e.text}),(0,G.jsx)(u,{size:12,className:`mtoast__close`})]},e.id)}function M_({api:e}){return(0,G.jsxs)(`div`,{className:`mhud__brand`,children:[(0,G.jsxs)(`div`,{className:`mhud__brand-row`,children:[(0,G.jsx)(`span`,{className:`mhud__brand-tick`,"aria-hidden":`true`}),(0,G.jsx)(`span`,{className:`mhud__brand-name`,children:`TOUCHLINE`}),(0,G.jsx)(`span`,{className:`mhud__brand-cn`,children:`边线`})]}),(0,G.jsxs)(`div`,{className:`mhud__brand-sub`,children:[(0,G.jsx)(`span`,{children:`华夏超级联赛`}),(0,G.jsx)(`i`,{children:`·`}),(0,G.jsx)(`span`,{children:`2027 赛季`}),(0,G.jsx)(`i`,{children:`·`}),(0,G.jsxs)(`span`,{children:[`第 `,e.config.round+1,` 轮`]})]})]})}function N_({api:e}){let{hud:t,paused:n,drawer:r,statsOpen:i,goal:a}=e,o=`live`,s=`LIVE`;return a?(o=`goal`,s=`GOAL`):t.phase===`fulltime`?(o=`fulltime`,s=`终场`):t.phase===`halftime`?(o=`halftime`,s=`半场`):(n||r||i)&&(o=`paused`,s=`已暂停`),(0,G.jsxs)(`div`,{className:`mhud__meta`,children:[(0,G.jsxs)(`div`,{className:`mhud__meta-row`,children:[(0,G.jsxs)(`span`,{className:`mhud__status mhud__status--${o}`,children:[(0,G.jsx)(`i`,{className:`mhud__status-dot`,"aria-hidden":`true`}),s,o===`live`&&(0,G.jsx)(`em`,{children:`直播中`})]}),(0,G.jsx)(`span`,{className:`mhud__meta-sep`,"aria-hidden":`true`}),(0,G.jsxs)(`span`,{className:`mhud__meta-round`,children:[`第 `,e.config.round+1,` 轮 · 比赛日`]})]}),(0,G.jsxs)(`div`,{className:`mhud__meta-sub`,children:[(0,G.jsx)(`span`,{children:e.homeClub.stadium||`主场`}),(0,G.jsx)(`i`,{children:`·`}),(0,G.jsxs)(`span`,{children:[`入场 `,(t.attendance||0).toLocaleString(`en-US`)]})]})]})}function P_(e,t){return e.filter(e=>e.type===`goal`&&e.team===t).map(e=>({name:e.playerName??`球员`,minute:e.minuteLabel}))}function F_({club:e,code:t,formation:n,isUser:r,scorers:i,kit:a,align:o}){let s=e.shortName||e.name;return(0,G.jsxs)(`div`,{className:`scorebar__team ${o===`right`?`scorebar__team--right`:``}`,children:[(0,G.jsxs)(`div`,{className:`scorebar__nameline`,children:[r&&o===`left`&&(0,G.jsx)(`span`,{className:`scorebar__you`,children:`你的球队`}),(0,G.jsx)(`span`,{className:`scorebar__name`,title:e.name,children:s}),r&&o===`right`&&(0,G.jsx)(`span`,{className:`scorebar__you`,children:`你的球队`})]}),(0,G.jsxs)(`div`,{className:`scorebar__subline`,children:[(0,G.jsx)(`span`,{className:`scorebar__kit`,style:{background:a.bar},"aria-hidden":`true`}),(0,G.jsx)(`span`,{children:t}),(0,G.jsx)(`i`,{children:`·`}),(0,G.jsx)(`span`,{children:n})]}),i.length>0&&(0,G.jsx)(`div`,{className:`scorebar__scorers`,title:i.map(e=>`${e.name} ${e.minute}`).join(` · `),children:(()=>{let e=i[i.length-1],t=i.length-1;return(0,G.jsxs)(G.Fragment,{children:[(0,G.jsxs)(`span`,{className:`scorebar__scorer`,children:[(0,G.jsx)(`i`,{"aria-hidden":`true`}),e.name,` `,e.minute]}),t>0&&(0,G.jsxs)(`span`,{className:`scorebar__scorer scorebar__scorer--more`,children:[`+`,t]})]})})()})]})}function I_({api:e}){let{hud:t,homeClub:n,awayClub:r,userSide:i,config:a,lines:o,running:s,paused:c}=e,l=dr(n,r,i),u=a.homeSetup,d=a.awaySetup,f=(0,F.useMemo)(()=>P_(o,`home`),[o]),p=(0,F.useMemo)(()=>P_(o,`away`),[o]),m=t.phase===`first_half`||t.phase===`second_half`,h=m&&s&&!c;return(0,G.jsxs)(`section`,{className:`scorebar ${h?`is-live`:``}`,"aria-label":`实时比分牌`,children:[(0,G.jsx)(`div`,{className:`scorebar__shine`,"aria-hidden":`true`}),(0,G.jsxs)(`div`,{className:`scorebar__side scorebar__side--home ${i===`home`?`is-user`:``}`,children:[(0,G.jsx)(`div`,{className:`scorebar__crest`,children:(0,G.jsx)(E,{club:n,size:42})}),(0,G.jsx)(F_,{club:n,code:n.code,formation:u.formation,isUser:i===`home`,scorers:f,kit:l.home,align:`left`})]}),(0,G.jsx)(`div`,{className:`scorebar__score scorebar__score--home`,children:(0,G.jsx)(`span`,{className:`scorebar__num`,children:t.score.home},`sh-${t.score.home}`)}),(0,G.jsxs)(`div`,{className:`scorebar__center`,children:[(0,G.jsx)(`span`,{className:`scorebar__clock`,"aria-live":`off`,children:t.clockLabel}),(0,G.jsxs)(`span`,{className:`scorebar__half`,children:[m&&h&&(0,G.jsx)(`i`,{className:`scorebar__pulse`,"aria-hidden":`true`}),l_(t.half,t.phase)]})]}),(0,G.jsx)(`div`,{className:`scorebar__score scorebar__score--away`,children:(0,G.jsx)(`span`,{className:`scorebar__num`,children:t.score.away},`sa-${t.score.away}`)}),(0,G.jsxs)(`div`,{className:`scorebar__side scorebar__side--away ${i===`away`?`is-user`:``}`,children:[(0,G.jsx)(F_,{club:r,code:r.code,formation:d.formation,isUser:i===`away`,scorers:p,kit:l.away,align:`right`}),(0,G.jsx)(`div`,{className:`scorebar__crest`,children:(0,G.jsx)(E,{club:r,size:42})})]})]})}function L_({api:e}){let{hud:t,homeClub:n,awayClub:r,userSide:i}=e,a=dr(n,r,i),o=(0,F.useMemo)(()=>$g(t.stats),[t.stats]);return(0,G.jsxs)(`section`,{className:`mcard mstats`,"aria-label":`实时比赛数据`,children:[(0,G.jsxs)(`div`,{className:`mcard__head`,children:[(0,G.jsxs)(`div`,{className:`mcard__title`,children:[(0,G.jsx)(`span`,{className:`mcard__kicker`,children:`MATCH STATS`}),(0,G.jsx)(`span`,{className:`mcard__name`,children:`比赛数据`})]}),(0,G.jsxs)(`button`,{type:`button`,className:`mcard__expand`,onClick:e.openStats,title:`查看全部比赛数据`,"aria-label":`展开全部比赛数据`,children:[(0,G.jsx)(ee,{size:12}),(0,G.jsx)(`span`,{children:`全部`})]})]}),(0,G.jsx)(r_,{stats:t.stats,homeKit:a.home,awayKit:a.away,size:`sm`}),(0,G.jsx)(i_,{rows:o,homeKit:a.home,awayKit:a.away,size:`sm`,className:`mstats__rows`})]})}function R_({line:e}){let t=e.featured||e.type===`substitution`||e.type===`system`;return(0,G.jsxs)(`article`,{className:`fline fline--${e.tone} ${e.featured?`is-featured`:``}`,children:[(0,G.jsx)(`span`,{className:`fline__min`,children:e.minuteLabel}),(0,G.jsxs)(`div`,{className:`fline__body`,children:[t&&(0,G.jsx)(`span`,{className:`fline__tag`,children:e.tag}),(0,G.jsx)(`span`,{className:`fline__text`,children:e.text})]})]})}function z_({api:e}){let[t,n]=(0,F.useState)(!1),[i,a]=(0,F.useState)(!0),o=(0,F.useRef)(null),s=(0,F.useRef)(!0),c=(0,F.useRef)(-1),l=(0,F.useMemo)(()=>t?e.lines:e.lines.filter(e=>e.tier!==`minor`),[e.lines,t]),u=l.length,d=()=>{let e=o.current;e&&(e.scrollTop=e.scrollHeight,c.current=e.scrollTop)};return(0,F.useEffect)(()=>{s.current&&d()},[u,t]),(0,F.useEffect)(()=>{d()},[]),(0,G.jsxs)(`section`,{className:`mcard mfeed`,"aria-label":`实时中文解说`,children:[(0,G.jsxs)(`div`,{className:`mcard__head mfeed__head`,children:[(0,G.jsxs)(`div`,{className:`mcard__title`,children:[(0,G.jsxs)(`span`,{className:`mcard__kicker`,children:[(0,G.jsx)(ie,{size:11,className:`mfeed__radio`}),` LIVE COMMENTARY`]}),(0,G.jsx)(`span`,{className:`mcard__name`,children:`实时解说`})]}),(0,G.jsx)(`div`,{className:`mfeed__tools`,children:(0,G.jsx)(`button`,{type:`button`,className:`mfeed__toggle ${t?`is-on`:``}`,onClick:()=>{s.current=!0,a(!0),n(e=>!e)},title:t?`隐藏界外球、球门球等次要事件`:`显示所有事件`,"aria-pressed":t,children:t?`全部事件`:`仅看关键`})})]}),(0,G.jsx)(`div`,{className:`mfeed__list`,ref:o,onScroll:()=>{let e=o.current;if(!e||Math.abs(e.scrollTop-c.current)<2)return;let t=e.scrollHeight-e.scrollTop-e.clientHeight<40;s.current=t,a(t),c.current=e.scrollTop},tabIndex:0,"aria-label":`解说滚动区`,children:(0,G.jsx)(`div`,{className:`mfeed__inner`,children:l.map(e=>(0,G.jsx)(R_,{line:e},e.id))})}),!i&&(0,G.jsxs)(`button`,{type:`button`,className:`mfeed__jump`,onClick:()=>{s.current=!0,a(!0),d()},children:[`最新解说 `,(0,G.jsx)(r,{size:12,style:{transform:`rotate(135deg)`}})]})]})}function B_({api:e}){let{paused:n,speed:r,setSpeed:i,view:s,setView:c,openDrawer:l,hud:u,userSide:d}=e,f=u.subsUsed[d]??0,p=f>=5;return(0,G.jsxs)(`nav`,{className:`mdock`,"aria-label":`比赛控制`,children:[(0,G.jsx)(`button`,{type:`button`,className:`mdock__play ${n?`is-paused`:``}`,onClick:e.togglePause,"aria-label":n?`继续比赛`:`暂停比赛`,title:n?`继续比赛（Space）`:`暂停比赛（Space）`,children:n?(0,G.jsx)(t,{size:16,fill:`currentColor`}):(0,G.jsx)(ne,{size:15,fill:`currentColor`})}),(0,G.jsx)(o_,{value:r,onChange:i,className:`mdock__speeds`}),(0,G.jsx)(`span`,{className:`mdock__div`,"aria-hidden":`true`}),(0,G.jsx)(s_,{value:s,onChange:c,className:`mdock__views`}),(0,G.jsx)(`span`,{className:`mdock__div`,"aria-hidden":`true`}),(0,G.jsxs)(`button`,{type:`button`,className:`mdock__act`,onClick:()=>l(`tactics`),title:`临场战术调整`,children:[(0,G.jsx)(o,{size:14}),(0,G.jsx)(`span`,{children:`战术`})]}),(0,G.jsxs)(`button`,{type:`button`,className:`mdock__act ${p?`is-full`:``}`,onClick:()=>l(`subs`),title:`换人调整`,children:[(0,G.jsx)(a,{size:14}),(0,G.jsx)(`span`,{children:`换人`}),(0,G.jsxs)(`span`,{className:`mdock__badge`,children:[f,`/`,5]})]})]})}function V_({api:e}){let{goal:t,hud:n,paused:r,drawer:i,statsOpen:a,view:o}=e,s=o.startsWith(`2d`),c=n.phase===`fulltime`&&!t,l=n.phase===`halftime`&&!t;return(0,G.jsxs)(`div`,{className:`mhud ${s?`mhud--2d`:`mhud--3d`}`,"data-view":o,children:[!s&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`div`,{className:`mhud__scrim mhud__scrim--top`,"aria-hidden":`true`}),(0,G.jsx)(`div`,{className:`mhud__scrim mhud__scrim--bottom`,"aria-hidden":`true`}),(0,G.jsx)(`div`,{className:`mhud__scrim mhud__scrim--left`,"aria-hidden":`true`})]}),(0,G.jsxs)(`header`,{className:`mhud__top`,children:[(0,G.jsx)(M_,{api:e}),(0,G.jsx)(I_,{api:e}),(0,G.jsx)(N_,{api:e})]}),(0,G.jsxs)(`aside`,{className:`mhud__left`,"aria-label":`比赛信息`,children:[(0,G.jsx)(L_,{api:e}),(0,G.jsx)(z_,{api:e})]}),(0,G.jsx)(B_,{api:e}),t&&(0,G.jsx)(D_,{api:e,goal:t,onDismiss:e.dismissGoal}),!t&&c&&(0,G.jsx)(O_,{api:e}),!t&&!c&&a&&(0,G.jsx)(A_,{api:e,onClose:e.closeStats}),!t&&!c&&!a&&i&&(0,G.jsx)(C_,{api:e,initialTab:i,onClose:e.closeDrawer,onResume:()=>{e.closeDrawer(),e.hud.phase!==`halftime`&&e.setPaused(!1)}},i),!t&&!c&&!a&&!i&&l&&(0,G.jsx)(w_,{api:e,onStartSecondHalf:e.startSecondHalf,onOpenTactics:()=>e.openDrawer(`tactics`),onOpenStats:e.openStats}),!t&&!c&&!a&&!i&&!l&&r&&(0,G.jsx)(k_,{api:e}),(0,G.jsx)(j_,{toast:e.toast,onClear:e.clearToast})]})}function H_({config:e,homeClub:t,awayClub:n,userSide:r,onComplete:i}){let[a]=(0,F.useState)(()=>Kn(e)),o=Wg({engine:a,config:e,homeClub:t,awayClub:n,userSide:r,onComplete:i}),s=o.view===`2d-full`||o.view===`2d-follow`,c=o.view===`3d-tactical`?`tactical`:o.view===`3d-free`?`free`:`broadcast`,l=o.view===`2d-follow`?`follow`:`full`;return(0,G.jsxs)(`div`,{className:`match`,"data-view":o.view,"data-phase":o.hud.phase,children:[(0,G.jsx)(`div`,{className:`match__stage`,children:s?(0,G.jsx)(`div`,{className:`match__board`,children:(0,G.jsx)(jr,{getSnapshot:o.getSnapshot,homeClub:t,awayClub:n,userSide:r,camera:l})}):(0,G.jsx)(bh,{getSnapshot:o.getSnapshot,homeClub:t,awayClub:n,userSide:r,cameraMode:c,goalPulse:o.goalPulse})}),(0,G.jsx)(V_,{api:o})]})}export{H_ as MatchScreen,H_ as default};