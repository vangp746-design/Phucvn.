let members = [];

/* 🎖️ DANH SÁCH RANK */
const ranks = [
    {name:"Binh nhì", level:1},
    {name:"Binh nhất", level:2},
    {name:"Hạ sĩ", level:3},
    {name:"Trung sĩ", level:4},
    {name:"Thượng sĩ", level:5},
    {name:"học viên", level:6},
    {name:"Thiếu úy", level:7},
    {name:"Trung úy", level:8},
    {name:"Thượng úy", level:9},
    {name:"Đại úy", level:10},
    {name:"Thiếu tá", level:11},
    {name:"Trung tá", level:12},
    {name:"Thượng tá", level: 13},
    {name:"Đại tá", level:14},
    {name:"Thiếu tướng", level:16},
    {name:"Trung tướng", level:17},
    {name:"Thượng tướng", level:18}
];

/* LOAD RANK VÀO SELECT */
const rankSelect = document.getElementById("rank");

ranks.forEach(r=>{
    let option = document.createElement("option");
    option.value = r.level;
    option.textContent = `${r.name} (${r.level})`;
    rankSelect.appendChild(option);
});

/* ➕ ADD */
function addMember(){
    let name = document.getElementById("name").value;
    let id = document.getElementById("id").value;
    let level = parseInt(rankSelect.value);

    if(!name || !id){
        alert("Nhập đầy đủ!");
        return;
    }

    let rankObj = ranks.find(r=>r.level==level);

    members.push({
        name,
        id,
        rank: rankObj.name,
        level
    });

    render();

    document.getElementById("name").value="";
    document.getElementById("id").value="";
}

/* ❌ DELETE */
function deleteMember(i){
    members.splice(i,1);
    render();
}

/* 📊 RENDER */
function render(){
    let list = document.getElementById("list");
    list.innerHTML="";

    members.forEach((m,i)=>{
        list.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${m.name}</td>
            <td>${m.id}</td>
            <td>${m.rank}</td>
            <td>${m.level}</td>
            <td><button onclick="deleteMember(${i})">Xóa</button></td>
        </tr>
        `;
    });

    document.getElementById("total").innerText = members.length;

    let high = members.filter(m => m.level >= 16);
    document.getElementById("high").innerText = high.length;
}