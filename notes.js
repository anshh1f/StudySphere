// ==============================
// StudySphere Smart Notes
// ==============================

// Elements
const title = document.getElementById("title");
const content = document.getElementById("content");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");
const search = document.getElementById("search");

// Load Notes
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// XP
let xp = Number(localStorage.getItem("xp")) || 0;

// Editing Index
let editIndex = -1;

// Display Notes
displayNotes();

// ==============================
// Save Note
// ==============================

saveBtn.addEventListener("click", function(){

    if(title.value.trim()==="" || content.value.trim()===""){

        alert("Please fill all fields.");

        return;
    }

    const note = {

        title:title.value,

        content:content.value,

        date:new Date().toLocaleString()

    };

    if(editIndex===-1){

        notes.push(note);

        xp += 10;

        localStorage.setItem("xp",xp);

        alert("Note Saved! +10 XP ⭐");

    }else{

        notes[editIndex]=note;

        editIndex=-1;

        saveBtn.innerHTML="Save Note";

    }

    localStorage.setItem("notes",JSON.stringify(notes));

    title.value="";

    content.value="";

    displayNotes();

});

// ==============================
// Display Notes
// ==============================

function displayNotes(){

    notesContainer.innerHTML="";

    notes.forEach((note,index)=>{

        const card=document.createElement("div");

        card.className="note";

        card.innerHTML=`

        <h2>${note.title}</h2>

        <p>${note.content}</p>

        <small>${note.date}</small>

        <div class="actions">

            <button class="edit" onclick="editNote(${index})">

                Edit

            </button>

            <button class="delete" onclick="deleteNote(${index})">

                Delete

            </button>

        </div>

        `;

        notesContainer.appendChild(card);

    });

}

// ==============================
// Delete Note
// ==============================

function deleteNote(index){

    if(confirm("Delete this note?")){

        notes.splice(index,1);

        localStorage.setItem("notes",JSON.stringify(notes));

        displayNotes();

    }

}

// ==============================
// Edit Note
// ==============================

function editNote(index){

    title.value=notes[index].title;

    content.value=notes[index].content;

    editIndex=index;

    saveBtn.innerHTML="Update Note";

}

// ==============================
// Search Notes
// ==============================

search.addEventListener("keyup",function(){

    const value=search.value.toLowerCase();

    const allNotes=document.querySelectorAll(".note");

    allNotes.forEach(note=>{

        const text=note.innerText.toLowerCase();

        if(text.includes(value)){

            note.style.display="block";

        }else{

            note.style.display="none";

        }

    });

});
function goBack(){

    window.history.back();

}
console.log("StudySphere Notes Loaded Successfully");