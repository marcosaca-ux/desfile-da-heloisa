/* Dados do jogo: aparência, roupas, temas e fases */
const SKINS=[
 {n:'Porcelana',h:'#ffe3d3'},{n:'Clara',h:'#f9d0b4'},{n:'Pêssego',h:'#efbb96'},{n:'Dourada',h:'#dba175'},
 {n:'Morena',h:'#c0855a'},{n:'Canela',h:'#a06a43'},{n:'Chocolate',h:'#7d4e30'},{n:'Ébano',h:'#5a3522'}];
const BODIES=[{n:'Magrinha',s:.86},{n:'Média',s:1},{n:'Gordinha',s:1.24}];
const HAIRS=[
 {k:'liso',n:'Liso longo'},{k:'cacheado',n:'Cacheado'},{k:'rabo',n:'Rabo de cavalo'},{k:'coque',n:'Coque'},
 {k:'trancas',n:'Tranças'},{k:'chanel',n:'Chanel'},{k:'afro',n:'Black power'},{k:'sereia',n:'Sereia',p:40}];
const HAIRCOLORS=[
 {n:'Preto',h:'#2a1b14'},{n:'Castanho escuro',h:'#4a2c1c'},{n:'Castanho',h:'#7a4a2a'},{n:'Mel',h:'#b07a3a'},
 {n:'Ruivo',h:'#c4502a'},{n:'Loiro',h:'#e8c46a'},{n:'Platinado',h:'#f3e9cf'},
 {n:'Rosa',h:'#ff7eb9',p:15},{n:'Azul',h:'#5aa9ff',p:15},{n:'Lilás',h:'#b48cff',p:15},{n:'Verde-água',h:'#5fd6c0',p:15}];
const EYES=[
 {n:'Castanhos',h:'#6b4226'},{n:'Pretos',h:'#2a1a12'},{n:'Mel',h:'#b07a2a'},{n:'Verdes',h:'#3d9a5a'},
 {n:'Azuis',h:'#3b82c4'},{n:'Cinza',h:'#8a97a6'},{n:'Violeta',h:'#8e5bd6',p:10}];

/* Quanto cada peça combina com cada tema: 3 perfeito, 1 ok, 0 tanto faz, -3 errado */
const F={
 HOT:'verao:3 praia:2 primavera:1 outono:-1 inverno:-3 esqui:-3 montanha:-1 gala:-2',
 SWIM:'praia:3 verao:1 primavera:-2 outono:-3 inverno:-3 esqui:-3 montanha:-3 gala:-3',
 MILD:'primavera:3 verao:1 outono:1 praia:-1 inverno:-2 esqui:-3 montanha:-1 gala:-1',
 FALL:'outono:3 inverno:1 primavera:1 montanha:1 verao:-2 praia:-3 esqui:-1 gala:-1',
 COLD:'inverno:3 esqui:1 montanha:1 outono:1 verao:-3 praia:-3 primavera:-1 gala:-2',
 SNOW:'esqui:3 inverno:2 montanha:1 outono:-1 verao:-3 praia:-3 primavera:-2 gala:-3',
 HIKE:'montanha:3 outono:1 inverno:1 primavera:1 esqui:0 verao:0 praia:-2 gala:-3',
 CASUAL:'outono:2 primavera:2 montanha:1 inverno:0 verao:-1 praia:-2 esqui:-1 gala:-2',
 GALA:'gala:3 primavera:-1 verao:-1 outono:-1 inverno:-1 praia:-3 esqui:-3 montanha:-3'};
const parseFit=(...s)=>{const o={};s.join(' ').split(/\s+/).forEach(p=>{if(!p)return;const[a,b]=p.split(':');o[a]=+b});return o};

/* c=categoria k=desenho n=nome h=cor col=cores fit=temas p=preço tag=extra */
const ITEMS=[];
function I(c,k,n,h,col,fit,p,tag){ITEMS.push({id:c+'_'+k+'_'+ITEMS.length,c,k,n,h,col:col.split(' '),fit:parseFit(...[].concat(fit)),p:p||0,tag:tag||''})}
// Blusas
I('top','regata','Regata rosa','#ff7eb6','rosa',F.HOT);
I('top','regata','Regata amarela','#ffd84d','amarelo',F.HOT);
I('top','camiseta','Camiseta azul','#6ec6ff','azul',[F.HOT,'primavera:2']);
I('top','camiseta','Camiseta verde','#7ed9a8','verde',[F.HOT,'primavera:2 montanha:1']);
I('top','blusaFlor','Blusa de flores','#ffffff','branco rosa',[F.MILD,'verao:2'],0,'flores');
I('top','sueter','Suéter vermelho','#e04a5a','vermelho',[F.COLD,'outono:3']);
I('top','sueter','Suéter bege','#e8d3b0','bege',F.FALL);
I('top','biqTop','Biquíni coral','#ff7a6b','coral rosa',F.SWIM);
I('top','biqTop','Biquíni azul','#3fb6ff','azul',F.SWIM);
I('top','biqTop','Biquíni amarelo','#ffd84d','amarelo',F.SWIM);
I('top','blusaBrilho','Blusa de paetê','#c9a3ff','roxo',[F.GALA,'gala:2'],20,'brilho');
// Saias e calças
I('bot','shorts','Shorts jeans','#5b8fd6','azul',F.HOT);
I('bot','shorts','Shorts rosa','#ff9cc8','rosa',F.HOT);
I('bot','saia','Saia amarela','#ffd84d','amarelo',[F.HOT,'primavera:2']);
I('bot','saiaFlor','Saia florida','#ffb3d6','rosa',[F.MILD],0,'flores');
I('bot','calca','Calça jeans','#4a6fb5','azul',F.CASUAL);
I('bot','calca','Calça marrom','#8b5a3c','marrom',F.FALL);
I('bot','calcaNeve','Calça de neve azul','#3fb6ff','azul',F.SNOW);
I('bot','calcaNeve','Calça de neve rosa','#ff6fb0','rosa',F.SNOW);
I('bot','calcaTrilha','Calça de trilha','#7a8b5a','verde',F.HIKE);
I('bot','biqBot','Biquíni coral','#ff7a6b','coral rosa',F.SWIM);
I('bot','biqBot','Biquíni azul','#3fb6ff','azul',F.SWIM);
I('bot','biqBot','Biquíni amarelo','#ffd84d','amarelo',F.SWIM);
I('bot','saiaBrilho','Saia de paetê','#ffd23f','dourado',F.GALA,25,'brilho');
// Vestidos
I('dress','vestCurto','Vestido de verão','#ffd84d','amarelo',[F.HOT,'primavera:2']);
I('dress','vestCurto','Vestido rosa','#ff8cc6','rosa',[F.HOT,'primavera:2']);
I('dress','vestFlor','Vestido florido','#ffc2dc','rosa',F.MILD,0,'flores');
I('dress','maio','Maiô pink','#ff4fa3','rosa',F.SWIM);
I('dress','maioListra','Maiô listrado','#3fb6ff','azul branco',F.SWIM);
I('dress','vestGala','Vestido vermelho de gala','#d61f4a','vermelho',F.GALA,0,'brilho');
I('dress','vestGala','Vestido glitter rosa','#ff5fcf','rosa',F.GALA,30,'brilho');
I('dress','vestGala','Vestido galáxia','#3d4bff','azul',F.GALA,40,'brilho');
I('dress','vestGala','Vestido dourado','#e8b423','dourado amarelo',F.GALA,50,'brilho');
I('dress','vestPrincesa','Vestido de princesa','#b48cff','roxo',[F.GALA,'primavera:1'],45,'brilho');
I('dress','vestArco','Vestido arco-íris','#ff5f8f','rosa amarelo azul verde roxo',F.GALA,70,'brilho');
// Casacos
I('out','casaco','Casaco vermelho','#e04a5a','vermelho',F.COLD);
I('out','casaco','Casaco branco','#f4f1ff','branco',F.COLD);
I('out','jaqEsqui','Jaqueta de esqui rosa','#ff6fb0','rosa',F.SNOW);
I('out','jaqEsqui','Jaqueta de esqui azul','#3fb6ff','azul',F.SNOW);
I('out','corta','Corta-vento','#4fbf8b','verde',[F.HIKE,'outono:2']);
I('out','trench','Sobretudo','#c9a26b','bege',F.FALL);
I('out','cardigan','Casaquinho','#bfeedd','verde',[F.MILD,'outono:2']);
I('out','jaqJeans','Jaqueta jeans','#5b8fd6','azul',F.CASUAL);
I('out','estola','Estola de pelúcia','#ffffff','branco','gala:2 inverno:2 esqui:-1 verao:-3 praia:-3 primavera:-1 montanha:-2',25,'brilho');
// Sapatos
I('shoe','chinelo','Chinelo','#ff4fa3','rosa','praia:3 verao:3 primavera:0 outono:-2 inverno:-3 esqui:-3 montanha:-3 gala:-3');
I('shoe','sandalia','Sandália','#e8b06b','bege','verao:3 praia:2 primavera:2 outono:-1 inverno:-3 esqui:-3 montanha:-2 gala:0');
I('shoe','tenis','Tênis','#ffffff','branco','primavera:2 verao:1 montanha:2 outono:1 inverno:0 praia:-1 esqui:-2 gala:-3');
I('shoe','sapatilha','Sapatilha','#ffb3d6','rosa','primavera:3 verao:1 outono:1 gala:1 praia:-1 inverno:-2 esqui:-3 montanha:-2');
I('shoe','botaNeve','Botas de neve','#f4f1ff','branco',F.SNOW);
I('shoe','botaTrilha','Botas de trilha','#8b5a3c','marrom',F.HIKE);
I('shoe','botaCano','Botas de cano alto','#6b3e26','marrom',[F.FALL,'inverno:2']);
I('shoe','salto','Salto alto vermelho','#d61f4a','vermelho',F.GALA);
I('shoe','salto','Salto de glitter','#ffd23f','dourado',F.GALA,20,'brilho');
// Acessórios
I('head','chapeu','Chapéu de praia','#f3d18b','bege','praia:3 verao:3 primavera:1 outono:-1 inverno:-3 esqui:-3 montanha:0 gala:-2');
I('head','bone','Boné','#ff4fa3','rosa','verao:2 montanha:2 praia:1 primavera:0 outono:0 inverno:-2 esqui:-2 gala:-3');
I('head','gorro','Gorro de lã','#e04a5a','vermelho',[F.COLD,'esqui:3']);
I('head','boina','Boina','#9b2c3c','vermelho',[F.FALL,'gala:0']);
I('head','flores','Coroa de flores','#ff8cc6','rosa amarelo','primavera:3 verao:1 praia:0 gala:0 outono:-1 inverno:-2 esqui:-3 montanha:-1',0,'flores');
I('head','tiara','Tiara brilhante','#e6f2ff','prata','gala:3 primavera:0 verao:-1 praia:-2 outono:0 inverno:0 esqui:-2 montanha:-2',0,'brilho');
I('head','coroa','Coroa de rainha','#ffd23f','dourado','gala:3 primavera:0 verao:-1 praia:-2 outono:0 inverno:0 esqui:-2 montanha:-2',50,'brilho');
I('eye','oculos','Óculos de sol','#222222','preto','verao:3 praia:3 montanha:2 esqui:1 primavera:1 outono:0 inverno:0 gala:-1');
I('eye','oculosCor','Óculos de coração','#ff4fa3','rosa','verao:2 praia:3 primavera:1 outono:0 inverno:0 esqui:0 montanha:0 gala:0',20);
I('eye','goggle','Óculos de esqui','#ffb13d','laranja','esqui:3 montanha:1 inverno:0 verao:-2 praia:-2 primavera:-2 outono:-2 gala:-3');
I('neck','cachecol','Cachecol','#ffd84d','amarelo',[F.COLD,'esqui:2']);
I('neck','perolas','Colar de pérolas','#fffaf0','branco','gala:3 primavera:1 outono:1 inverno:0 verao:0 praia:-1 esqui:-2 montanha:-2');
I('neck','lei','Colar havaiano','#ff8cc6','rosa amarelo','praia:3 verao:2 primavera:2 outono:-1 inverno:-2 esqui:-2 montanha:-1 gala:-2',0,'flores');
I('neck','colarCor','Colar de coração','#ff4fa3','rosa','gala:2 primavera:1 verao:1 outono:1 inverno:0 praia:0 esqui:0 montanha:0',15,'brilho');
I('hand','bolsaPraia','Bolsa de praia','#7fd6ff','azul','praia:3 verao:2 primavera:0 outono:-1 inverno:-2 esqui:-3 montanha:-2 gala:-3');
I('hand','clutch','Bolsinha de festa','#ffd23f','dourado','gala:3 primavera:0 outono:0 inverno:0 verao:0 praia:-2 esqui:-3 montanha:-3',0,'brilho');
I('hand','guarda','Guarda-chuva','#b48cff','roxo','outono:3 primavera:2 inverno:1 verao:-1 praia:-1 esqui:-2 montanha:-1 gala:-2');
I('hand','mochila','Mochila','#ff7a3d','laranja','montanha:3 esqui:1 outono:1 primavera:0 verao:0 inverno:0 praia:-1 gala:-3');
I('hand','cesta','Cesta de flores','#e8b06b','bege rosa','primavera:3 verao:1 outono:0 praia:0 inverno:-1 esqui:-3 montanha:-1 gala:-1',15,'flores');
I('glove','luvas','Luvas de lã','#e04a5a','vermelho',[F.COLD,'esqui:3']);
I('glove','luvasGala','Luvas de gala','#ffffff','branco','gala:3 inverno:1 primavera:-1 verao:-2 praia:-3 outono:0 esqui:-2 montanha:-2',20);
I('ear','argola','Brincos de argola','#ffd23f','dourado','verao:1 gala:1 primavera:1 praia:1 outono:1 inverno:0 esqui:0 montanha:0');
I('ear','brilhante','Brincos de brilhante','#bfe6ff','prata','gala:3 primavera:1 verao:0 outono:0 inverno:0 praia:-1 esqui:-1 montanha:-1',15,'brilho');
// Maquiagem
I('lip','batom','Batom rosa','#ff5f9e','rosa','gala:1 primavera:1 verao:1');
I('lip','batom','Batom vermelho','#d61f3b','vermelho','gala:2 outono:1 inverno:1');
I('lip','batom','Batom coral','#ff7a5c','coral','verao:1 praia:1 primavera:1');
I('lip','batom','Gloss brilhante','#ffb0d0','rosa','gala:1 praia:1',0,'brilho');
I('lip','batom','Batom roxo','#8e3fb0','roxo','outono:1 gala:1');
I('blush','blush','Blush rosa','#ff7fae','rosa','primavera:1 inverno:1 esqui:1');
I('blush','blush','Blush pêssego','#ffa07a','coral','verao:1 praia:1 outono:1');
I('shadow','sombra','Sombra azul','#5bb5ff','azul','verao:1 praia:1');
I('shadow','sombra','Sombra rosa','#ff7fd0','rosa','primavera:1 gala:1');
I('shadow','sombra','Sombra dourada','#ffcf4d','dourado','gala:2',0,'brilho');
I('shadow','sombra','Sombra verde','#6fd66f','verde','primavera:1 montanha:1');
I('shadow','sombra','Sombra lilás','#b48cff','roxo','gala:1 outono:1');
I('spark','estrelas','Glitter de estrelas','#ffd23f','dourado','gala:2 verao:0',0,'brilho');
I('spark','coracoes','Coraçõezinhos','#ff4fa3','rosa','gala:1 primavera:1',10,'brilho');

const CATS=[
 {k:'look',n:'Pele e corpo'},{k:'cabelo',n:'Cabelo'},{k:'rosto',n:'Olhos e make'},
 {k:'roupas',n:'Roupas',c:['top','bot','dress']},{k:'casacos',n:'Casacos',c:['out']},
 {k:'sapatos',n:'Sapatos',c:['shoe']},{k:'acess',n:'Acessórios',c:['head','eye','neck','hand','glove','ear']}];
const CATNAME={top:'Blusas',bot:'Saias, shorts e calças',dress:'Vestidos e maiôs',out:'Casacos',shoe:'Sapatos',head:'Na cabeça',eye:'Óculos',neck:'Colares e cachecóis',hand:'Na mão',glove:'Luvas',ear:'Brincos',lip:'Batom',blush:'Blush',shadow:'Sombra',spark:'Brilhinhos no rosto'};

const THEMES={
 verao:{e:'☀️',n:'Verão',d:'Dia de sol e muito calor! Roupas leves e fresquinhas.',bad:n=>`${n} com esse calorão? 🥵`,
  must:[{k:['oculos','oculosCor','chapeu','bone'],t:'algo pra proteger do sol'}]},
 praia:{e:'🏖️',n:'Moda Praia',d:'Sol, areia e mar! Hora do biquíni ou do maiô.',bad:n=>`${n} na areia da praia? 😅`,
  must:[{k:['biqTop','maio','maioListra'],t:'roupa de banho'},{k:['chinelo','sandalia'],t:'chinelo ou sandália'}]},
 primavera:{e:'🌸',n:'Primavera',d:'Flores por todo lado e um ventinho gostoso.',bad:n=>`${n} não combinou com a primavera 🌷`,
  must:[{tag:'flores',t:'algo com flores'}]},
 outono:{e:'🍂',n:'Outono',d:'Folhas caindo e um friozinho chegando.',bad:n=>`${n} no ventinho do outono? 🍂😬`,
  must:[{k:['trench','jaqJeans','cardigan','sueter','corta'],t:'uma jaqueta ou suéter'}]},
 inverno:{e:'❄️',n:'Inverno',d:'Muito frio! Agasalhe bem a modelo.',bad:n=>`${n} nesse frio? 🥶`,
  must:[{c:['out'],t:'um casaco'},{k:['gorro','cachecol','luvas'],t:'gorro, cachecol ou luvas'}]},
 esqui:{e:'⛷️',n:'Esqui na Neve',d:'Montanha de neve! Proteja o corpo, os olhos e as mãos.',bad:n=>`${n} na neve? Brrr! 🥶`,
  must:[{k:['goggle'],t:'óculos de esqui'},{k:['luvas'],t:'luvas'},{k:['botaNeve'],t:'botas de neve'}]},
 montanha:{e:'🏔️',n:'Trilha na Montanha',d:'Caminhada entre pedras e árvores: conforto e proteção.',bad:n=>`${n} na trilha? Ai, ai! 😬`,
  must:[{k:['botaTrilha','tenis'],t:'calçado de caminhada'},{k:['mochila'],t:'uma mochila'}]},
 gala:{e:'✨',n:'Noite de Gala',d:'Festa chique com muito brilho e glamour!',bad:n=>`${n} numa festa chique? 🤔`,
  must:[{k:['vestGala','vestArco','vestPrincesa','saiaBrilho'],t:'um traje de gala'},{tag:'brilho',min:3,t:'bastante brilho (3 coisas)'}]}
};

const LEVELS=[
 {t:'verao'},{t:'praia'},{t:'primavera'},{t:'outono'},{t:'inverno'},{t:'esqui'},{t:'montanha'},{t:'gala'},
 {t:'verao',ch:{color:'rosa',t:'Use algo ROSA 💗'}},
 {t:'inverno',ch:{tag:'brilho',min:1,t:'Coloque algum BRILHO ✨'}},
 {t:'praia',ch:{color:'amarelo',t:'Use algo AMARELO 💛'}},
 {t:'gala',ch:{color:'azul',t:'Use algo AZUL 💙'}},
 {t:'primavera',ch:{k:['tiara','coroa','flores'],t:'Use coroa ou tiara 👑'}},
 {t:'esqui',ch:{colors:3,t:'Use 3 cores diferentes 🌈'}},
 {t:'montanha',ch:{color:'verde',t:'Use algo VERDE 💚'}},
 {t:'gala',ch:{color:'dourado',t:'Grande final: algo DOURADO 🏆'},final:1}];

const RIVAL_NAMES=['Luna','Sofia','Valentina','Maya','Aurora','Bianca','Júlia','Lara','Nina','Alice','Clara','Manu'];
