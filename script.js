fetch('data/parking.json')
.then(r=>r.json())
.then(data=>{
document.getElementById('list').innerHTML=
data.map(x=>`<div class="card"><h3>${x.name}</h3><p>${x.area}</p><p>¥${x.monthlyPrice}/月</p></div>`).join('');
});