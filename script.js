let list=[];let editIndex=null;
fetch("specialites.json").then(r=>r.json()).then(d=>d.forEach(s=>{let o=document.createElement("option");o.value=s.nom;o.textContent=s.nom;spec.appendChild(o);}));
form.onsubmit=e=>{e.preventDefault();clearErrors();let v=true;
if(nom.value.trim()==""){errNom.innerText="Nom obligatoire";v=false;}
if(tel.value.length<8){errTel.innerText="Téléphone invalide";v=false;}
if(spec.value==""){errSpec.innerText="Spécialité obligatoire";v=false;}
if(date.value==""){errDate.innerText="Date obligatoire";v=false;}if(!v)return;
let rv={nom:nom.value,tel:tel.value,spec:spec.value,date:date.value};
editIndex==null?list.push(rv):list[editIndex]=rv;editIndex=null;form.reset();show();};
function show(a=list){tbody.innerHTML="";a.forEach((r,i)=>{tbody.innerHTML+=`<tr><td>${r.nom}</td><td>${r.tel}</td><td>${r.spec}</td><td>${r.date}</td><td><button class='btn-edit' onclick='edit(${i})'>Modifier</button><br><button class='btn-delete' onclick='del(${i})'>Supprimer</button></td></tr>`});}
function del(i){list.splice(i,1);show();}
function edit(i){let r=list[i];nom.value=r.nom;tel.value=r.tel;spec.value=r.spec;date.value=r.date;editIndex=i;}
function clearErrors(){document.querySelectorAll('.error').forEach(e=>e.innerText='');}
rech.onkeyup=function(){let v=this.value.toLowerCase();show(list.filter(r=>r.nom.toLowerCase().includes(v)||r.spec.toLowerCase().includes(v)));};