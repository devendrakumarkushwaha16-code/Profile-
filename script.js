function startWatching(){
window.location.href="movies.html"
}

function openMovie(name){
localStorage.setItem("movie",name)
window.location.href="movie.html"
}

window.onload=function(){

let movie=localStorage.getItem("movie")

if(movie){

let title=document.getElementById("movieTitle")
let poster=document.getElementById("moviePoster")

if(title && poster){

if(movie=="avengers"){
title.innerText="Avengers"
poster.src="https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg"
}

if(movie=="batman"){
title.innerText="Batman"
poster.src="https://image.tmdb.org/t/p/w500/xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg"
}

if(movie=="spiderman"){
title.innerText="Spiderman"
poster.src="https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg"
}

}

}

}

function buyMovie(){
alert("Movie Purchased Successfully 🎬")
}

function rentMovie(){
alert("Movie Rented for 48 Hours 🎬")
}
