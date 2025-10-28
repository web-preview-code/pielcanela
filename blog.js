const BLOGS=[
  {id:1,slug:'consejos-de-limpieza-facial',cat:'Consejos',title:'Consejos de limpieza facial',img:'assets/blog/limpieza-facial.jpg'},
  {id:2,slug:'tips-de-cuidado-nocturno',cat:'Tips',title:'5 Tips de cuidado de la piel en la noche',img:'assets/blog/cuidado-noche.jpg'},
  {id:3,slug:'consejos-piel-grasa',cat:'Consejos',title:'Consejos para personas con piel grasa',img:'assets/blog/piel-grasa.jpg'},
  {id:4,slug:'alimentos-para-la-piel',cat:'Información',title:'Alimentos que ayudan a mantenerte joven',img:'assets/blog/alimentos-joven.jpg'}
];

const list=document.getElementById('blogList');
const chk=Array.from(document.querySelectorAll('.cat'));
function render(){
  const cats=new Set(chk.filter(c=>c.checked).map(c=>c.value));
  const data=BLOGS.filter(b=>cats.has(b.cat));
  list.innerHTML=data.map(b=>`
    <article class="blog-card" data-slug="${b.slug}">
      <img src="${b.img}" alt="${b.title}">
      <div class="body">
        <div class="badge-cat">${b.cat}</div>
        <h3 style="margin:6px 0 0;font-size:18px">${b.title}</h3>
      </div>
    </article>
  `).join('');
  // convertir en enlaces
  list.querySelectorAll('.blog-card').forEach(card=>{
    const slug=card.getAttribute('data-slug');
    card.style.cursor='pointer';
    card.addEventListener('click',()=>{ location.href=`post.html?slug=${encodeURIComponent(slug)}`; });
  });
}
chk.forEach(c=>c.addEventListener('change',render));
render();
