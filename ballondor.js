const players = [
{
rank:1,
name:"Lamine Yamal",
country:"Spain",
countryFlag:"🇪🇸",
club:"Barcelona",
clubFlag:"🇪🇸",
position:"RW",
goals:18,
assists:17
},
{
rank:2,
name:"Kylian Mbappé",
country:"France",
countryFlag:"🇫🇷",
club:"Real Madrid",
clubFlag:"🇪🇸",
position:"ST",
goals:21,
assists:5
},
{
rank:3,
name:"Raphinha",
country:"Brazil",
countryFlag:"🇧🇷",
club:"Barcelona",
clubFlag:"🇪🇸",
position:"ST",
goals:23,
assists:4
},
{
rank:4,
name:"Michael Olise",
country:"France",
countryFlag:"🇫🇷",
club:"Bayern Munich",
clubFlag:"🇩🇪",
position:"RW",
goals:17,
assists:8
},
{
rank:5,
name:"Harry Kane",
country:"England",
countryFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
club:"Bayern Munich",
clubFlag:"🇩🇪",
position:"ST",
goals:18,
assists:10
},
{
rank:6,
name:"Nico Paz",
country:"Argentina",
countryFlag:"🇦🇷",
club:"Como 1907",
clubFlag:"🇮🇹",
position:"CAM",
goals:12,
assists:9
},
{
rank:7,
name:"Erling Haaland",
country:"Norway",
countryFlag:"🇳🇴",
club:"Manchester City",
clubFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
position:"ST",
goals:21,
assists:1
},
{
rank:8,
name:"Jude Bellingham",
country:"England",
countryFlag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
club:"Real Madrid",
clubFlag:"🇪🇸",
position:"CAM",
goals:8,
assists:11
},
{
rank:9,
name:"Joshua Kimmich",
country:"Germany",
countryFlag:"🇩🇪",
club:"Bayern Munich",
clubFlag:"🇩🇪",
position:"CDM",
goals:1,
assists:6
},
{
rank:10,
name:"Fermín López",
country:"Spain",
countryFlag:"🇪🇸",
club:"Barcelona",
clubFlag:"🇪🇸",
position:"CAM",
goals:9,
assists:7
}
];

const container=document.getElementById("ranking");

players.forEach(player=>{

const card=document.createElement("div");

card.className="card";

if(player.rank<=3){
card.classList.add("top3");
}

const medal =
player.rank === 1 ? "1" :
player.rank === 2 ? "2" :
player.rank === 3 ? "3" :
player.rank;

card.innerHTML = `
<div class="rank">${medal}</div>

<div class="info">

<h2>${player.name}</h2>

<div class="country">
${player.countryFlag} ${player.country}
</div>

<div class="club">
${player.clubFlag} ${player.club}
</div>

<div class="position">
    ${player.position}
</div>

<div class="stats">

<div class="stat">
<div class="number">${player.goals}</div>
<div class="label">Goals</div>
</div>

<div class="stat">
<div class="number">${player.assists}</div>
<div class="label">Assists</div>
</div>

</div>

</div>
`;

container.appendChild(card);

});
