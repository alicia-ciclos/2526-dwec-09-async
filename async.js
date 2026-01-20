"use strict"

// setTimeout(() => {
//     document.getElementById('main').innerHTML += "<br>Hola mundo"
//     setTimeout(() => {
//         document.getElementById('main').innerHTML += "<br>oh que bonito mundo"
//         setTimeout(() => {
//             document.getElementById('main').innerHTML += "<br>Adios mundo"
//         }, 2000)
//     }, 2000)
// }, 2000)


// callback hell

// Promesas
// new Promise(() => {
//     return setTimeout(() => { document.getElementById('main').innerHTML += "<br>Hola mundo" }, 2000)
// }).then(() => {
//     return setTimeout(() => { document.getElementById('main').innerHTML += "<br>oh que bonito mundo" }, 2000)
// })


document.getElementById('main').innerHTML += "<br>Fin"


// fetch
fetch("https://jsonplaceholder.typicode.com/users")
.then(res => {
    return res.json()
})
.then(json => {
    console.log(json)
    json.forEach(usuario => {
        const user = document.createElement('p')
        user.innerHTML = usuario.username
        document.getElementById('main').appendChild(user)
    });
})
