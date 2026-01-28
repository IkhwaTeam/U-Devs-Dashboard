// Global Variables

var users = [];
var userId = 1;
var sidebarVisible = true;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    // Add sample users
    addSampleData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Display users
    displayUsers();
    updateStats();
    
    // Set initial sidebar state for mobile
    if (window.innerWidth < 768) {
        sidebarVisible = false;
        toggleSidebarState();
    }
});

// Sample Data
function addSampleData() {
    var sampleUsers = [
        { name: 'Ali Akbar', email: 'ali@gmail.com', role: 'Admin' },
        { name: 'Jameel Niaz', email: 'jameel@gmail.com', role: 'Editor' },
        { name: 'Ayesha Ahmed', email: 'ayesha@gmail.com', role: 'Viewer' },
        { name: 'Sarah Asghar', email: 'sarah@gmail.com', role: 'Viewer' }
    ];
    
    for (var i = 0; i < sampleUsers.length; i++) {
        users.push({
            id: userId,
            name: sampleUsers[i].name,
            email: sampleUsers[i].email,
            role: sampleUsers[i].role
        });
        userId++;
    }
}

// Event Listeners
function setupEventListeners() {
    // Sidebar toggle button
    var sidebarToggle = document.getElementById('sidebarToggle');
    sidebarToggle.addEventListener('click', toggleSidebar);
    
    // Save user button
    var saveBtn = document.getElementById('saveUserBtn');
    saveBtn.addEventListener('click', saveUser);
    
    // Navigation links
    var navLinks = document.querySelectorAll('.sidebar .nav-link');
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', handleNavigation);
    }
    
    // Reset form when modal closes
    var modal = document.getElementById('addUserModal');
    modal.addEventListener('hidden.bs.modal', function() {
        resetForm();
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            var sidebar = document.getElementById('sidebar');
            sidebar.classList.remove('show');
            if (!sidebarVisible) {
                sidebar.classList.add('collapsed');
            }
        }
    });
}

// Sidebar Toggle Function
function toggleSidebar() {
    sidebarVisible = !sidebarVisible;
    toggleSidebarState();
}

function toggleSidebarState() {
    var sidebar = document.getElementById('sidebar');
    var mainContent = document.getElementById('mainContent');
    var footer = document.querySelector('.footer');
    
    if (window.innerWidth < 768) {
        // Mobile: show/hide sidebar as overlay
        if (sidebarVisible) {
            sidebar.classList.add('show');
            sidebar.classList.remove('collapsed');
        } else {
            sidebar.classList.remove('show');
        }
    } else {
        // Desktop: collapse/expand sidebar and adjust main content
        if (sidebarVisible) {
            sidebar.classList.remove('collapsed');
            mainContent.classList.remove('expanded');
            footer.classList.remove('expanded');
        } else {
            sidebar.classList.add('collapsed');
            mainContent.classList.add('expanded');
            footer.classList.add('expanded');
        }
    }
}

// Navigation Function
function handleNavigation(event) {
    event.preventDefault();
    
    var page = event.currentTarget.getAttribute('data-page');
    
    // Remove active class from all links
    var allLinks = document.querySelectorAll('.sidebar .nav-link');
    for (var i = 0; i < allLinks.length; i++) {
        allLinks[i].classList.remove('active');
    }
    
    // Add active class to clicked link
    event.currentTarget.classList.add('active');
    
    // Hide all pages
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('usersPage').style.display = 'none';
    document.getElementById('settingsPage').style.display = 'none';
    
    // Show selected page
    if (page === 'dashboard') {
        document.getElementById('dashboardPage').style.display = 'block';
        updateStats();
    } else if (page === 'users') {
        document.getElementById('usersPage').style.display = 'block';
    } else if (page === 'settings') {
        document.getElementById('settingsPage').style.display = 'block';
    }
    
    // Close sidebar on mobile after navigation
    if (window.innerWidth < 768) {
        sidebarVisible = false;
        toggleSidebarState();
    }
}

// Display Users Function
function displayUsers() {
    var tableBody = document.getElementById('userTableBody');
    var emptyState = document.getElementById('emptyState');
    
    // Clear table
    tableBody.innerHTML = '';
    
    // Check if users exist
    if (users.length === 0) {
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    // Add each user to table
    for (var i = 0; i < users.length; i++) {
        var user = users[i];
        var row = document.createElement('tr');
        
        row.innerHTML = '<td>' + user.id + '</td>' +
                        '<td>' + user.name + '</td>' +
                        '<td>' + user.email + '</td>' +
                        '<td><span class="badge bg-dark">' + user.role + '</span></td>' +
                        '<td><button class="btn btn-danger btn-sm" onclick="deleteUser(' + user.id + ')">Delete</button></td>';
        
        tableBody.appendChild(row);
    }
}

// Save User Function
function saveUser() {
    // Get form values
    var name = document.getElementById('userName').value;
    var email = document.getElementById('userEmail').value;
    var role = document.getElementById('userRole').value;
    
    // Validate inputs
    if (!validateInputs(name, email, role)) {
        return;
    }
    
    // Check for duplicate email
    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            alert('Email already exists!');
            return;
        }
    }
    
    // Create new user
    var newUser = {
        id: userId,
        name: name,
        email: email,
        role: role
    };
    
    // Add to users array
    users.push(newUser);
    userId++;
    
    // Update display
    displayUsers();
    updateStats();
    
    // Close modal
    var modalElement = document.getElementById('addUserModal');
    var modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide();
    
    // Reset form
    resetForm();
    
    alert('User added successfully!');
}

// Validate Inputs Function
function validateInputs(name, email, role) {
    var isValid = true;
    
    var nameInput = document.getElementById('userName');
    var emailInput = document.getElementById('userEmail');
    var roleInput = document.getElementById('userRole');
    
    // Validate name
    if (name.length < 2) {
        nameInput.classList.add('is-invalid');
        isValid = false;
    } else {
        nameInput.classList.remove('is-invalid');
    }
    
    // Validate email
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailInput.classList.add('is-invalid');
        isValid = false;
    } else {
        emailInput.classList.remove('is-invalid');
    }
    
    // Validate role
    if (role === '') {
        roleInput.classList.add('is-invalid');
        isValid = false;
    } else {
        roleInput.classList.remove('is-invalid');
    }
    
    return isValid;
}

// Delete User Function
function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        // Find and remove user
        for (var i = 0; i < users.length; i++) {
            if (users[i].id === id) {
                users.splice(i, 1);
                break;
            }
        }
        
        // Update display
        displayUsers();
        updateStats();
        
        alert('User deleted successfully!');
    }
}

// Reset Form Function
function resetForm() {
    document.getElementById('userForm').reset();
    document.getElementById('userName').classList.remove('is-invalid');
    document.getElementById('userEmail').classList.remove('is-invalid');
    document.getElementById('userRole').classList.remove('is-invalid');
}

// Update Dashboard Statistics
function updateStats() {
    var totalUsers = users.length;
    var adminCount = 0;
    var editorCount = 0;
    var viewerCount = 0;
    
    for (var i = 0; i < users.length; i++) {
        if (users[i].role === 'Admin') {
            adminCount++;
        } else if (users[i].role === 'Editor') {
            editorCount++;
        } else if (users[i].role === 'Viewer') {
            viewerCount++;
        }
    }
    
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('adminUsers').textContent = adminCount;
    document.getElementById('editorUsers').textContent = editorCount;
    document.getElementById('viewerUsers').textContent = viewerCount;
}