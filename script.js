let notes = JSON.parse(localStorage.getItem("notes")) || [];
const notesContainer = document.getElementById("notesContainer");

displayNotes();

// Create / Update Note
function saveNote() {
  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();
  const noteId = document.getElementById("noteId").value;

  if (!title || !content) {
    alert("Please fill all fields");
    return;
  }

  if (noteId) {
    // Update
    notes = notes.map(note =>
      note.id === noteId ? { id: noteId, title, content } : note
    );
  } else {
    // Create
    notes.push({
      id: Date.now().toString(),
      title,
      content
    });
  }

  localStorage.setItem("notes", JSON.stringify(notes));
  clearForm();
  displayNotes();
}

// Read Notes
function displayNotes() {
  notesContainer.innerHTML = "";

  if (notes.length === 0) {
    notesContainer.innerHTML = "<p>No notes available</p>";
    return;
  }

  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note-card";

    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <div class="actions">
        <button class="edit" onclick="editNote('${note.id}')">Edit</button>
        <button class="delete" onclick="deleteNote('${note.id}')">Delete</button>
      </div>
    `;

    notesContainer.appendChild(div);
  });
}

// Edit Note
function editNote(id) {
  const note = notes.find(n => n.id === id);
  document.getElementById("noteId").value = note.id;
  document.getElementById("title").value = note.title;
  document.getElementById("content").value = note.content;
}

// Delete Note
function deleteNote(id) {
  if (confirm("Are you sure you want to delete this note?")) {
    notes = notes.filter(note => note.id !== id);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
  }
}

// Clear Form
function clearForm() {
  document.getElementById("noteId").value = "";
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}
