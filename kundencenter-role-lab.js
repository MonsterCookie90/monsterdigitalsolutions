/* Rollen-Testlabor: ausschließlich UI-Simulation; keine Authentifizierung oder Autorisierung. */
(()=>{'use strict';
if(document.body.dataset.mode!=='demo')return;
const $=id=>document.getElementById(id);
const roles=Object.freeze({
admin:{label:'Administrator (Simulation)',description:'Alle Kundenbereiche prüfen. Keine echten Verwaltungsrechte.',tabs:['dashboard','orders','invoices','licenses','downloads','tickets','projects','help','account'],rights:['Kundenansichten prüfen','Alle Demo-Bereiche öffnen']},
new:{label:'Neukunde (Simulation)',description:'Noch keine erworbenen Produkte. Bestellung und Registrierung bleiben gesperrt.',tabs:['orders','help','account'],rights:['Produktangebote erkunden','Hilfe lesen']},
finance:{label:'Finanzmanager-Kunde (Simulation)',description:'Softwarekäufe, eigene Rechnungen, Lizenzen und Support.',tabs:['orders','invoices','licenses','downloads','tickets','help','account'],rights:['Eigene Software verwalten','Keine Mitarbeiterverwaltung']},
shift:{label:'Geschäftsführer (Simulation)',description:'Unternehmenslizenz und Mitarbeiterplätze verwalten. Betriebliche Arbeit erfolgt im separaten Unternehmensportal.',tabs:['orders','invoices','licenses','downloads','tickets','help','account'],rights:['Lizenzkonfigurator prüfen','Unternehmensportal separat']},
employee:{label:'Mitarbeiter (Simulation)',description:'Kein Kaufrecht und kein Zugriff auf Kundenrechnungen. Dienstpläne gehören ins Unternehmensportal.',tabs:['help','account'],rights:['Hilfe und persönliches Konto','Keine Kauf- oder Rechnungsrechte']},
web:{label:'Webdesign-Kunde (Simulation)',description:'Eigene Webdesign-Aufträge, Rechnungen, Projektstatus und Support.',tabs:['orders','invoices','tickets','projects','help','account'],rights:['Projektstatus prüfen','Keine Softwarelizenzverwaltung']}
});
const picker=$('kc-role'),description=$('kc-role-description'),rights=$('kc-role-rights');
let applying=false;
function apply(){
if(applying)return;applying=true;
try{
const role=Object.hasOwn(roles,picker.value)?roles[picker.value]:roles.admin;
description.textContent=role.description;
rights.replaceChildren();const ul=document.createElement('ul');for(const text of role.rights){const li=document.createElement('li');li.textContent=text;ul.append(li)}rights.append(ul);
const user=document.querySelector('.kc-user span:last-child');if(user){user.replaceChildren(document.createTextNode(role.label));const small=document.createElement('small');small.textContent='Fiktive Testansicht';user.append(small)}
for(const b of document.querySelectorAll('.kc-sidenav [data-tab]')){const allowed=role.tabs.includes(b.dataset.tab);b.hidden=!allowed;b.disabled=!allowed;b.style.display=allowed?'':'none'}
const current=location.hash.slice(1)||'dashboard';
if(!role.tabs.includes(current)){document.querySelector('.kc-sidenav [data-tab="'+role.tabs[0]+'"]').click()}
for(const b of document.querySelectorAll('[data-goto]')){const allowed=role.tabs.includes(b.dataset.goto);b.hidden=!allowed;b.disabled=!allowed;b.style.display=allowed?'':'none'}
/* Existing demo tables intentionally remain unchanged in admin mode.
Other roles use only permitted navigation; product-specific records still require a real data adapter. */
const note=$('kc-role-description');if(picker.value!=='admin')note.textContent+=' Die Beispieldaten sind noch nicht produktspezifisch getrennt.';
}finally{applying=false}
}
picker.addEventListener('change',apply);$('kc-role-reset').addEventListener('click',()=>{picker.value='admin';apply()});document.addEventListener('kc:tab',apply);window.addEventListener('hashchange',apply);apply();
})();