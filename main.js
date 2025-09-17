let color   = document.getElementById('color')
let createBtn   = document.getElementById('createBtn')
let list   = document.getElementById('list')


createBtn.onclick=()=>{
    let newNote= document.createElement('div')
    newNote.classList.add('note');
    newNote.innerHTML=`
          <span class="close">x</span>
                <textarea placeholder="Write Content..." rows="10" cols="30" id=""></textarea>
    `

    list.appendChild(newNote)
    newNote.style.borderColor=color.value;
}

document.addEventListener('click', (e)=>{
    if(e.target.classList.contains('close')){
        e.target.parentNode.remove();
    }
})

let cursor ={
    x:null,
    y:null
}

let note={
    dom:null,
    x:null,
    y:null
}

document.addEventListener('mousedown', (e)=>{
    if(e.target.classList.contains('note')){
        cursor={
            x:e.clientX,
            y:e.clientY
        }

        console.table(cursor);
    }
})