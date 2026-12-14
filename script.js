(function(){
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var c=document.getElementById('rain'),x=c.getContext('2d'),W,H,d=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight;var n=Math.min(110,(W/9)|0);d=[];for(var i=0;i<n;i++)d.push({x:Math.random()*W,y:Math.random()*H,l:10+Math.random()*18,v:12+Math.random()*10})}
function fr(){x.clearRect(0,0,W,H);x.strokeStyle='rgba(170,185,230,.22)';x.lineWidth=1;x.beginPath();for(var i=0;i<d.length;i++){var p=d[i];x.moveTo(p.x,p.y);x.lineTo(p.x-p.l*.25,p.y+p.l);p.y+=p.v;p.x-=p.v*.25;if(p.y>H||p.x<-20){p.y=-20;p.x=Math.random()*(W+100)}}x.stroke();requestAnimationFrame(fr)}
rs();addEventListener('resize',rs);
if(!red){fr()}
var CFG={
'Calculadora':{k:['calculadora'],gh:'',live:''},
'Sistema de Gestão para Lava Rápido':{k:['lava','lavagem','carro'],gh:'',live:''},
'Sistema de Gestão Financeira':{k:['financ','dinheiro','gasto','receita'],gh:'',live:''},
'Painel de Logos':{k:['logo'],gh:'',live:''},
'Landing Page de Barbearia':{k:['barbearia','barbeiro','landing','landpage'],gh:'',live:''}
};
function N(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
var cards={},keys=Object.keys(CFG);
document.querySelectorAll('#projetos .card').forEach(function(cd){
var h=cd.querySelector('h3');if(!h)return;var t=null;keys.forEach(function(k){if(N(k)===N(h.textContent.trim()))t=k});if(!t)return;cards[t]=cd;var f=CFG[t];
var a=document.createElement('div');a.className='act';
function b(u,l,cl){var e=document.createElement(u?'a':'span');e.textContent=l;if(u){e.href=u;e.target='_blank';e.rel='noopener'}else e.title='Link em breve';if(cl)e.className=cl;a.appendChild(e)}
var m=f.gh.split('github.com/')[1];m=m?m.split('/').slice(0,2).join('/'):'';
b(f.live,'▶ Ver funcionando','live');b(f.gh,'GitHub');b(m?'https://vscode.dev/github/'+m:'','VS Code');cd.appendChild(a)});
var bh=[].find.call(document.querySelectorAll('h2'),function(e){return e.textContent.indexOf('Batman')>-1});if(bh)bh.parentElement.id='batman';
var P=document.getElementById('alfp'),L=document.getElementById('alfm'),I=document.getElementById('alfi'),first=1;
function say(t,u){if(!u)speak(t);var e=document.createElement('div');e.className='m'+(u?' u':'');e.textContent=t;L.appendChild(e);L.scrollTop=L.scrollHeight}
function go(e){if(e)e.scrollIntoView({behavior:'smooth',block:'center'})}
function sec(id){go(document.getElementById(id))}
function has(q,a){return a.some(function(w){return q.indexOf(w)>-1})}
var INFO={
'Sistema de Gestão para Lava Rápido':{como:'Uma aplicação web para organizar clientes, serviços e o fluxo de atendimento.',feito:'Construído pelo Guilherme com HTML, CSS e JavaScript.',ideia:'Foi pensado com foco em uso real e melhoria contínua: o sistema evolui conforme o dia a dia mostra o que falta.',dor:'Organizar clientes, serviços e o fluxo de atendimento em um só lugar.'},
'Sistema de Gestão Financeira':{como:'Registra receitas e despesas, calcula o saldo, guarda o histórico de transações e mostra um dashboard com gráficos.',feito:'Feito com HTML, CSS e JavaScript. Ainda está em desenvolvimento.',dor:'Ter controle claro de quanto entra, quanto sai e qual é o saldo.'}
};
var last=null,tts=0,LB={como:'Como funciona: ',feito:'Como foi feito: ',ideia:'Como foi pensado: ',dor:'A dor que resolve: '};
function hw(q,l){return q.split(/[^a-z]+/).some(function(w){return l.some(function(p){return w.indexOf(p)===0})})}
function aspects(q){var r=[];if(hw(q,['funcion','faz']))r.push('como');if(hw(q,['feit','construi','tecnolog','stack','linguage','criad','desenvolv']))r.push('feito');if(hw(q,['pens','ideia','planej','inspir','origem']))r.push('ideia');if(hw(q,['dor','problema','resolv','solucion','serve']))r.push('dor');return r}
function explain(t,a){last=t;var f=INFO[t]||{},p=cards[t].querySelector('p');say('Com prazer. Falemos de '+t+'.');(a.length?a:['como','feito','ideia','dor']).forEach(function(k){var v=f[k]||(k==='como'&&p?p.textContent:'')||'Esse detalhe o Guilherme ainda está documentando. Para saber mais, fale com ele pelo contato.';say(LB[k]+v)})}
function speak(t){if(!tts||!window.speechSynthesis)return;try{var u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';speechSynthesis.speak(u)}catch(e){}}
var CH=document.getElementById('alfc'),SH=['Calculadora','Lava Rápido','Financeira','Logos','Barbearia'];
keys.forEach(function(k,j){if(!cards[k])return;var bt=document.createElement('button');bt.textContent=SH[j];bt.onclick=function(){handle('Fale sobre '+SH[j])};CH.appendChild(bt)});
document.getElementById('alft').onclick=function(){tts=!tts;this.classList.toggle('on',tts);if(!tts&&window.speechSynthesis)speechSynthesis.cancel()};
function handle(raw){var q=N(raw);if(!q.trim())return;say(raw,1);
var pt=null;keys.forEach(function(k){if(cards[k]&&has(q,CFG[k].k))pt=k});var asp=aspects(q);if(!pt&&asp.length)pt=last;if(pt){explain(pt,asp);return}
if(has(q,['projeto','trabalho','portfolio'])){sec('projetos');say('Os projetos do Guilherme: '+keys.join(', ')+'. Diga o nome de qualquer um e eu explico como funciona, como foi feito, como foi pensado e que dor resolve.');return}
if(has(q,['curricul','formacao','experiencia','competencia','curso','habilidade'])){sec('curriculo');var cm=document.getElementById('cvm');if(cm)cm.classList.add('open');say('Eis o currículo completo do Guilherme.');return}
if(has(q,['contato','telefone','whats','email','falar com','contratar'])){sec('contato');say('O contato do Guilherme está logo abaixo: telefone e WhatsApp.');return}
if(has(q,['batman','gotham','lego','morcego'])){sec('batman');say('Gotham é o lar dele. Eis a galeria das versões do Batman.');return}
if(has(q,['sobre','quem'])){sec('sobre');say('Guilherme é estudante de ADS no Claretiano e sonha em usar a tecnologia para fazer o bem na sociedade.');return}
say('Perdoe-me, não compreendi. Experimente: «fale da calculadora», «projetos», «currículo» ou «contato».')}
document.getElementById('alfb').onclick=function(){P.classList.toggle('open');if(first&&P.classList.contains('open')){first=0;say('Saudações. Sou Alfred, o mordomo digital do Guilherme. Posso explicar qualquer projeto: como funciona, como foi feito, como foi pensado e que dor resolve. Toque em um nome abaixo ou pergunte, por exemplo «fale da barbearia».')}};
function send(){var v=I.value;I.value='';handle(v)}
document.getElementById('alfs').onclick=send;I.onkeydown=function(e){if(e.key==='Enter')send()};
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,mic=document.getElementById('alfv');
if(SR){var r=new SR();r.lang='pt-BR';r.onresult=function(e){handle(e.results[0][0].transcript)};r.onend=function(){mic.classList.remove('on')};r.onerror=r.onend;mic.onclick=function(){try{r.start();mic.classList.add('on')}catch(e){}}}else mic.style.display='none';
})();

(function(){var m=document.getElementById('cvm'),b=document.body;
document.getElementById('cvb').onclick=function(){m.classList.add('open')};
document.getElementById('cvx').onclick=function(){m.classList.remove('open')};
m.onclick=function(e){if(e.target===m)m.classList.remove('open')};
new MutationObserver(function(){b.classList.toggle('cvo',m.classList.contains('open'))}).observe(m,{attributes:true,attributeFilter:['class']});
addEventListener('keydown',function(e){if(e.key==='Escape')m.classList.remove('open')})})();
