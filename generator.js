let btn = document.querySelector('.result_btn')

btn.addEventListener('click',()=>{
    window.location.href = 'result.html';
})

let login_btn = document.querySelector('.btn-primary')

login_btn.addEventListener('click',(event)=>{
    event.preventDefault()
    window.location.href = 'newHome.html';
})