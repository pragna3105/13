// Load notes automatically when page opens
window.onload = function () {
    loadNotes();
};

// Save notes to localStorage
function saveNotes() {
    let note = document.getElementById("notes").value.trim();

    // Validation to prevent empty notes from saving
    if (note === "") {
        alert("Note cannot be empty!");
        return;
    }

    localStorage.setItem("user_notes", note);
    alert("Notes saved successfully!");
}

// Load notes from localStorage
function loadNotes() {
    let saved = localStorage.getItem("user_notes");

    if (saved) {
        document.getElementById("notes").value = saved;
    }
}

// Clear notes from localStorage
function clearNotes() {
    localStorage.removeItem("user_notes");
    document.getElementById("notes").value = "";
    alert("Notes cleared!");
}
