
// console.log(document.body.children[0].innerHTML)
// console.log(document.head.firstChild)
// console.log(document.head.firstElementChild)
// console.log(document.head.lastElementChild)
// console.log(document.getElementById('sarlavha-2'))
// console.log(document.querySelector('#sarlavha-2').innerText)
// console.log(document.querySelector('#forma').value)
// console.log(document.querySelector('h2'))

// document.querySelector('#btn').addEventListener('click', function(){
//     console.log(document.querySelector('#sarlavha-2').innerText = 'bosildi')
//     console.log(document.querySelector('img').setAttribute('src', https://picsum.))
//     document.querySelector('body').classList.toggle('dark-mode')
// })
document.querySelector('#change-text-btn').addEventListener('click', function(){
   document.querySelector('#description').classList.toggle('dark-mode')
})
document.querySelector('#change-color-btn').addEventListener('click', function(){
    document.querySelector('main').classList.toggle('main-color')
 })
 document.querySelector('#add-item-btn').addEventListener('click', function() {
   const yangisoz = document.createElement('li'); 
   yangisoz.innerText = 'New list'; 
   document.querySelector('#food-list').appendChild(yangisoz); 
});