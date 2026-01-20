"use strict"

const URL_BASE = 'https://jsonplaceholder.typicode.com'
const main = document.getElementById('main')
let usuarios = {}
let posts = []

// async / await

// async function recogerUsuarios() {
//     const res = await fetch(`${URL_BASE}/users`)
//     const json = await res.json()
//     json.forEach(usuario => {
//         usuarios.push(usuario.name)
//     });
// }

async function getUser(userid) {
    const res = await fetch(`${URL_BASE}/users/${userid}`)
    const json = await res.json()
    usuarios[userid] = json.username
    console.log(`usuario ${userid} is ${json.username}`)
}

async function recogerPosts() {
    const res = await fetch(`${URL_BASE}/posts`)
    const json = await res.json()
    posts = json

    json.forEach(async post => {
        if(!usuarios[post.userId]) {
            await getUser(post.userId)
        }

        const div = document.createElement('div')
        div.innerHTML = `
            <h3 class="post-title">${post.title}</h3>
            <p class="post-body">${post.body}</p>
            <div class="post-nombre-usuario">— @${usuarios[post.userId]}</div>
            <details id="comentarios-${post.id}">
                <summary>Comentarios</summary>
            </details>`
        main.appendChild(div)
        document.getElementById(`comentarios-${post.id}`).addEventListener(
            'toggle',
            e => {
                if(!descargado) {
                    // fetch /posts/id/comments
                    // pintar comments
                }
            }
        )
    })
}

async function start() {
    await recogerPosts()
}

start()