// Conexão com o Firebase: login por apelido + código, progresso salvo e ranking
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getAuth,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {getFirestore,doc,getDoc,setDoc,collection,query,orderBy,limit,getDocs,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const app=initializeApp({
  apiKey:"AIzaSyAYMJt8gRLadOn2k5VrfpFZXr4LwxdVVoI",
  authDomain:"desfile-heloisa.firebaseapp.com",
  projectId:"desfile-heloisa",
  storageBucket:"desfile-heloisa.firebasestorage.app",
  messagingSenderId:"863526359341",
  appId:"1:863526359341:web:2f327fed048157876d03a4"});
const auth=getAuth(app),db=getFirestore(app);

const norm=a=>a.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const mail=a=>norm(a)+'@jogadoras.desfile-heloisa.app';
const ERR={'auth/email-already-in-use':'Esse apelido já existe. Escolha outro ou entre com ele.','auth/invalid-credential':'Apelido ou código errado.','auth/wrong-password':'Apelido ou código errado.','auth/user-not-found':'Apelido não encontrado. Crie uma jogadora nova!','auth/too-many-requests':'Muitas tentativas. Espere um pouquinho e tente de novo.','auth/network-request-failed':'Sem internet agora. Tente de novo.','auth/weak-password':'O código precisa ter 6 números.'};
const msg=e=>ERR[e.code]||'Não deu certo. Tente de novo.';
function check(apelido,codigo){apelido=(apelido||'').trim();
  if(norm(apelido).length<3||apelido.length>16)throw{code:'x',m:'O apelido precisa ter de 3 a 16 letras ou números.'};
  if(!/^\d{6}$/.test(codigo||''))throw{code:'x',m:'O código secreto precisa ter 6 números.'};return apelido}

let me=null,busy=false;
const NET={
  get user(){return me},
  async signup(apelido,codigo){busy=true;try{apelido=check(apelido,codigo);const c=await createUserWithEmailAndPassword(auth,mail(apelido),codigo);
      me={uid:c.user.uid,apelido};await setDoc(doc(db,'jogadoras',me.uid),{apelido,estrelas:0,moedas:0,progresso:null,atualizado:serverTimestamp()});return me}
    catch(e){throw new Error(e.m||msg(e))}finally{busy=false}},
  async login(apelido,codigo){busy=true;try{apelido=check(apelido,codigo);const c=await signInWithEmailAndPassword(auth,mail(apelido),codigo);
      const d=await getDoc(doc(db,'jogadoras',c.user.uid));me={uid:c.user.uid,apelido:d.exists()?d.data().apelido:apelido};return{...me,progresso:d.exists()?d.data().progresso:null}}
    catch(e){throw new Error(e.m||msg(e))}finally{busy=false}},
  async load(){if(!me)return null;const d=await getDoc(doc(db,'jogadoras',me.uid));return d.exists()?d.data():null},
  async save(S,estrelas){if(!me)return;await setDoc(doc(db,'jogadoras',me.uid),{apelido:me.apelido,estrelas:Math.max(0,Math.min(48,estrelas|0)),moedas:S.coins|0,progresso:JSON.stringify(S),atualizado:serverTimestamp()})},
  async ranking(){const q=query(collection(db,'jogadoras'),orderBy('estrelas','desc'),limit(30));const r=await getDocs(q);
    return r.docs.map(d=>({uid:d.id,apelido:String(d.data().apelido||'?'),estrelas:d.data().estrelas|0,moedas:d.data().moedas|0})).sort((a,b)=>b.estrelas-a.estrelas||b.moedas-a.moedas)},
  async logout(){await signOut(auth);me=null}
};
window.NET=NET;
onAuthStateChanged(auth,async u=>{
  if(u&&!me&&!busy){try{const d=await getDoc(doc(db,'jogadoras',u.uid));me={uid:u.uid,apelido:d.exists()?d.data().apelido:u.email.split('@')[0]};
    window.dispatchEvent(new CustomEvent('net-user',{detail:{...me,progresso:d.exists()?d.data().progresso:null}}))}catch(e){window.dispatchEvent(new CustomEvent('net-user',{detail:null}))}}
  else if(!u)window.dispatchEvent(new CustomEvent('net-user',{detail:null}))});
window.dispatchEvent(new Event('net-ready'));
