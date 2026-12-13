function saveNote() {

    let title =
    document.getElementById("title").value;

    let note =
    document.getElementById("note").value;

    if(title === "" || note === ""){
        alert("Please fill all fields");
        return;
    }

    let notes =
    JSON.parse(localStorage.getItem("notes"))
    || [];

    notes.push({
        title,
        note
    });

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    document.getElementById("title").value = "";
    document.getElementById("note").value = "";

    displayNotes();
}

function displayNotes() {

    let notes =
    JSON.parse(localStorage.getItem("notes"))
    || [];

    let output = "";

    notes.forEach((item, index) => {

        output += `
        <div class="note">
            <h3>${item.title}</h3>
            <p>${item.note}</p>

            <button onclick="deleteNote(${index})">
                Delete
            </button>
        </div>
        `;
    });

    document.getElementById("notes").innerHTML
    = output;
}

function deleteNote(index) {

    let notes =
    JSON.parse(localStorage.getItem("notes"))
    || [];

    notes.splice(index, 1);

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

    displayNotes();
}

function clearAllNotes() {

    let confirmDelete =
    confirm("Are you sure to delete all notes?");

    if(confirmDelete){
        localStorage.removeItem("notes");
        displayNotes();
    }
}

displayNotes();