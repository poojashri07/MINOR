// This is our "database". It will load users from the browser's storage.
let users = JSON.parse(localStorage.getItem('users')) || [];
// Get the form and table elements from the HTML
const userForm = document.getElementById('userForm');
const userTableBody = document.querySelector('#userTable tbody');

// Function to save the users array to localStorage
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

// Function to display users in the table (READ)
function displayUsers() {
    userTableBody.innerHTML = ''; // Clear the table first

    users.forEach((user, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td class="actions">
                <button class="btn-edit" onclick="editUser(${index})">Edit</button>
                <button class="btn-delete" onclick="deleteUser(${index})">Delete</button>
            </td>
        `;

        userTableBody.appendChild(row);
    });
}

// Function to handle form submission (CREATE and UPDATE)
userForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Stop the form from refreshing the page

    const userId = document.getElementById('userId').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    if (userId) {
        // UPDATE: If there's a user ID, we are updating an existing user
        users[userId] = { name, email };
    } else {
        // CREATE: If no user ID, we are creating a new user
        users.push({ name, email });
    }

    saveUsers(); // Save the updated array to storage
    displayUsers(); // Refresh the table
    userForm.reset(); // Clear the form
    document.getElementById('userId').value = ''; // Clear the hidden ID field
});

// Function to populate the form for editing (UPDATE - Part 1)
function editUser(index) {
    const user = users[index];
    document.getElementById('userId').value = index; // Put the user's index in the hidden field
    document.getElementById('name').value = user.name;
    document.getElementById('email').value = user.email;
}

// Function to remove a user (DELETE)
function deleteUser(index) {
    if (confirm('Are you sure you want to delete this user?')) {
        users.splice(index, 1); // Remove 1 item at the given index
        saveUsers(); // Save the updated array to storage
        displayUsers(); // Refresh the table
    }
}

// Display users when the page first loads
displayUsers();