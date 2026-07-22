const urlbase = 'https://jsonplaceholder.typicode.com/posts'
let posts = []

function getdata() {
    fetch(urlbase)
        .then(res => res.json())
        .then(data => {
            posts = data
            renderpostlist()
        })
        .catch(error => console.error('Error al llamar a la API:', error))
}

getdata()

function renderpostlist() {
    const postslist = document.getElementById('postlist')
    postslist.innerHTML = ''

    posts.forEach(post => {
        const listItem = document.createElement('li')
        listItem.classList.add('postItem')

        listItem.innerHTML = `
            <strong>${post.title}</strong>
            <p>${post.body}</p>

            <button onclick="editpost(${post.id})">Editar</button>
            <button onclick="deletepost(${post.id})">Borrar</button>

            <div id="editform-${post.id}" class="editForm" style="display:none">
                <label for="editTitle-${post.id}">Título:</label>
                <input type="text" id="editTitle-${post.id}" value="${post.title}" required>

                <label for="editBody-${post.id}">Comentario:</label>
                <textarea id="editBody-${post.id}" required>${post.body}</textarea>

                <button onclick="UpdatePost(${post.id})">Actualizar</button>
            </div>
        `

        postslist.appendChild(listItem)
    })
}

function postdata() {
    const postTitleInput = document.getElementById('PostTitle')
    const postBodyInput = document.getElementById('PostBody')

    const postTitle = postTitleInput.value
    const postBody = postBodyInput.value

    if (postTitle.trim() === '' || postBody.trim() === '') {
        alert('Los campos son obligatorios')
        return
    }

    fetch(urlbase, {
        method: 'POST',
        body: JSON.stringify({
            title: postTitle,
            body: postBody,
            userId: 1
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
        .then(res => res.json())
        .then(data => {
            posts.unshift(data)
            renderpostlist()
            postTitleInput.value = ''
            postBodyInput.value = ''
        })
        .catch(error => console.error('Error al querer crear posteo:', error))
}

function editpost(id) {
    const editForm = document.getElementById(`editform-${id}`)
    editForm.style.display =
        editForm.style.display === 'none' ? 'block' : 'none'
}

function UpdatePost(id) {
    const editTitle = document.getElementById(`editTitle-${id}`).value;
    const editBody = document.getElementById(`editBody-${id}`).value;

    fetch(`${urlbase}/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
            id: id,
            title: editTitle.value,
            body: editBody.value,
            userId: 1
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
        .then(res => res.json())
        .then(data => {
            const index = posts.findIndex(post => post.id === data.id)

            if (index !== -1) {
                posts[index] = data
            }

            renderpostlist()
        })
        .catch(error => console.error('Error al querer actualizar posteo:', error))
}

function deletepost(id) {
    fetch(`${urlbase}/${id}`, {
        method: 'DELETE'
    })
        .then(() => {
            posts = posts.filter(post => post.id !== id)
            renderpostlist()
        })
        .catch(error => console.error('Error al querer borrar posteo:', error))
}