const todoForm = document.querySelector('.form')
const spans = document.querySelectorAll('.form span')
const nome = document.getElementById('nome')
const senha = document.getElementById('senha')
const email = document.getElementById('email')
const btn = document.querySelector('.btn')

todoForm.addEventListener('submit', e => e.preventDefault())

btn.addEventListener('click', () => {
   
    [nome, senha, email].forEach((input, i) => {
        input.classList.remove('erro')
        spans[i].textContent = ''
    })


    if(nome.value.trim() === '') {
        nome.classList.add('erro')
        spans[0].textContent = 'preencha esse campo'
    }

    if (senha.value.trim() === '') {
        senha.classList.add('erro')
        spans[1].textContent = 'preencha esse campo'
    } else if (senha.value.length < 6) {
        senha.classList.add('erro')
        spans[1].textContent = 'A senha deve ter pelo menos 6 caracteres'
    }

    if(email.value.trim() === '') {
        email.classList.add('erro')
        spans[2].textContent = 'preencha esse campo'
    } else if (!email.value.includes('@') || !email.value.includes('.')) {
        email.classList.add('erro')
        spans[2].textContent = 'Digite um email valido'
    }

   
})