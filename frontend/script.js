// Navigation logic
document.querySelectorAll('.sidebar li').forEach(item => {
    item.addEventListener('click', () => {
        // Update active class in sidebar
        document.querySelector('.sidebar li.active').classList.remove('active');
        item.classList.add('active');

        // Show corresponding section
        const target = item.getAttribute('data-target');
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        const targetSection = document.getElementById(target);
        if (targetSection) {
            targetSection.classList.add('active');
            // If we have a specific loader for the section, call it
            if (target === 'books') loadBooks();
        }
    });
});

// Modal control
function showModal(id) {
    document.getElementById(id).style.display = 'block';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

// Close modal if clicking outside
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = "none";
    }
}

// Book logic (Example of how data will be loaded from backend)
async function loadBooks() {
    const tbody = document.querySelector('#books-table tbody');
    tbody.innerHTML = '<tr><td colspan="7">Loading...</td></tr>';

    try {
        // This is where you will fetch data from your API
        // For now, I'll use sample data
        const sampleBooks = [
            {id: 1, name: "The Great Gatsby", auth: "F. Scott Fitzgerald", yearPub: 1925, price: 15, qty: 10},
            {id: 2, name: "1984", auth: "George Orwell", yearPub: 1949, price: 12, qty: 5}
        ];

        tbody.innerHTML = '';
        sampleBooks.forEach(book => {
            const row = `<tr>
                <td>${book.id}</td>
                <td>${book.name}</td>
                <td>${book.auth}</td>
                <td>${book.yearPub}</td>
                <td>$${book.price}</td>
                <td>${book.qty}</td>
                <td>
                    <button class="btn-sm"><i class="fas fa-edit"></i></button>
                    <button class="btn-sm"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
            tbody.innerHTML += row;
        });
    } catch (err) {
        tbody.innerHTML = '<tr><td colspan="7">Error loading data</td></tr>';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial stats (dummy)
    document.getElementById('total-books').textContent = '245';
    document.getElementById('total-sales').textContent = '$12,450';
    document.getElementById('total-members').textContent = '1,200';
});

// Form submission handler
document.getElementById('add-book-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Book added (Logic to connect to backend goes here)');
    closeModal('add-book-modal');
});
