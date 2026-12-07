const places = [
  {name:"Le 1947 à Cheval Blanc",type:"Restaurant",village:"1850",desc:"Gastronomie d'exception · Jardin Alpin"},
  {name:"Le Chabichou",type:"Restaurant",village:"1850",desc:"Gastronomie française"},
  {name:"La Saulire",type:"Restaurant",village:"1850",desc:"Cuisine française"},
  {name:"Bagatelle Courchevel",type:"Restaurant",village:"1850",desc:"Cuisine méditerranéenne · Ambiance festive"},
  {name:"Le Cap Horn",type:"Restaurant",village:"1850",desc:"Restaurant d'altitude"},
  {name:"Kinugawa Courchevel",type:"Restaurant",village:"1850",desc:"Cuisine japonaise"},
  {name:"The Cat Club",type:"Bar & club",village:"1850",desc:"Lounge et vie nocturne"},
  {name:"Django",type:"Bar & club",village:"1850",desc:"Piano-bar et restaurant"},
  {name:"Funky Fox",type:"Bar & club",village:"1650",desc:"Pub et après-ski"},
  {name:"Ski Lodge",type:"Bar & club",village:"La Tania",desc:"Pub et musique live"},
  {name:"Aquamotion",type:"Activité",village:"1550",desc:"Piscines, spa et loisirs"},
  {name:"Patinoire du Forum",type:"Activité",village:"1850",desc:"Patinage et loisirs"},
  {name:"Ski et domaine des 3 Vallées",type:"Activité",village:"Tous secteurs",desc:"Ski alpin et montagne"}
];
const cards = document.querySelector("#cards");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const village = document.querySelector("#village");
const toast = document.querySelector("#toast");
function render(){
  const q = search.value.toLowerCase();
  const results = places.filter(p => (category.value==="all" || p.type===category.value) &&
    (village.value==="all" || p.village===village.value) &&
    (p.name+" "+p.desc+" "+p.village).toLowerCase().includes(q));
  cards.innerHTML = results.map(p => `<article class="place-card"><div class="place-top"><span class="place-type">${p.type}</span><span class="village-tag">${p.village}</span></div><div><h3>${p.name}</h3><p>${p.desc}</p></div></article>`).join("");
  if(!results.length) cards.innerHTML="<p>Aucun résultat. Essayez une autre recherche.</p>";
}
[search,category,village].forEach(el=>el.addEventListener("input",render));
render();
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),4200)}
document.querySelectorAll(".subscribe").forEach(button=>{
  button.addEventListener("click", async ()=>{
    button.disabled=true;button.textContent="Connexion au paiement…";
    try{
      const response=await fetch("/create-checkout-session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({plan:button.dataset.plan})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Paiement indisponible");
      window.location.href=data.url;
    }catch(error){showToast(error.message);button.disabled=false;button.textContent=button.dataset.plan==="season"?"Choisir Pass Saison ↗":"Choisir Mensuel ↗";}
  });
});
const params=new URLSearchParams(location.search);
if(params.get("paiement")==="succes") showToast("Paiement confirmé par Stripe. L'activation de votre espace membre nécessite encore le raccordement du compte utilisateur.");
if(params.get("paiement")==="annule") showToast("Paiement annulé. Vous pouvez revenir aux abonnements quand vous le souhaitez.");