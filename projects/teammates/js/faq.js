import {requireAuth,loginWithGoogle,showUser} from './auth.js';
import {mountFaq} from './faq-content.js';
mountFaq(document.getElementById('faqs'));
document.getElementById('nav-profile').addEventListener('click',e=>{e.preventDefault();loginWithGoogle();});
requireAuth(user=>{showUser(user);document.querySelector('nav a:nth-child(2)').href=user?"index.html#faqs":"faq.html";window.ready();},false);
addEventListener('tm-resume',()=>window.ready());
