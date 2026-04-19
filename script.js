let books = [];

const USERNAME = "admin";
const PASSWORD = "1234";

// Tabs
function showTab(id) {
    document.querySelectorAll(".tab").forEach(t => t.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

// Login
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === USERNAME && pass === PASSWORD) {
        alert("Login Successful!");

        // enable tabs
        ["tabAdd","tabView","tabSearch","tabBorrow","tabDelete","tabStats"]
        .forEach(id => document.getElementById(id).disabled = false);

        showTab("add");
    } else {
        alert("Invalid Username or Password!");
    }
}

// Add
function addBook() {
    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();

    if (!title || !author) {
        alert("Enter title and author!");
        return;
    }

    books.push({title, author, isBorrowed:false, borrowDays:0});
    alert("Book added!");
    showBooks();
}

// Show
function showBooks() {
    let text = "📚 Books:\n\n";

    if (books.length === 0) text += "No books!";
    else {
        books.forEach(b => {
            let status = b.isBorrowed ? "Borrowed" : "Available";
            text += `${b.title} by ${b.author} (${status})\n`;
        });
    }

    document.getElementById("display").textContent = text;
}

// Search
function searchBook() {
    let title = document.getElementById("searchTitle").value.toLowerCase();

    let book = books.find(b => b.title.toLowerCase().includes(title));

    if (book) alert(`Found: ${book.title} by ${book.author}`);
    else alert("Not found!");
}

// Borrow
function borrowBook() {
    let title = document.getElementById("borrowTitle").value.trim();
    let days = parseInt(document.getElementById("days").value);

    let book = books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (!book) return alert("Not found!");
    if (book.isBorrowed) return alert("Already borrowed!");
    if (isNaN(days)) return alert("Enter valid days!");

    book.isBorrowed = true;
    book.borrowDays = days;

    alert("Borrowed!");
    showBooks();
}

// Return
function returnBook() {
    let title = document.getElementById("borrowTitle").value.trim();

    let book = books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (!book) return alert("Not found!");
    if (!book.isBorrowed) return alert("Not borrowed!");

    let fine = book.borrowDays * 5;

    book.isBorrowed = false;
    book.borrowDays = 0;

    alert("Returned! Fine: " + fine + " EGP");
    showBooks();
}

// Delete
function deleteBook() {
    let title = document.getElementById("deleteTitle").value.trim();

    let index = books.findIndex(b => b.title.toLowerCase() === title.toLowerCase());

    if (index === -1) return alert("Not found!");

    books.splice(index,1);
    alert("Deleted!");
    showBooks();
}

// Stats
function countBooks() {
    let total = books.length;
    let borrowed = books.filter(b => b.isBorrowed).length;
    let available = total - borrowed;

    alert(`Total: ${total}\nAvailable: ${available}\nBorrowed: ${borrowed}`);
}

// Borrowed List
function listBorrowed() {
    let borrowed = books.filter(b => b.isBorrowed);

    if (borrowed.length === 0) return alert("No borrowed books!");

    let text = "Borrowed:\n\n";
    borrowed.forEach(b => {
        text += `${b.title} (${b.borrowDays} days)\n`;
    });

    alert(text);
}