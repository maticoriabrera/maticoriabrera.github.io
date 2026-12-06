import {requireAuth,loginWithGoogle,showUser} from './auth.js';
import {mountFaq} from './faq-content.js';
mountFaq(document.getElementById('faqs'));
document.getElementById('nav-profile').addEventListener('click',e=>{e.preventDefault();loginWithGoogle();});
// A successful login from the public FAQ enters the authenticated dashboard.
// The dashboard enforces profile completion and retains direct-event routing.
requireAuth(user=>{if(user){location.replace('index.html');return;}showUser(null);window.ready();},false);
addEventListener('tm-resume',()=>window.ready());
