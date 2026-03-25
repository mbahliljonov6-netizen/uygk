document.addEventListener('DOMContentLoaded', () => {
    const tableContainer = document.getElementById('table-container');
    const clearAllBtn = document.getElementById('clear-all-btn');

    function loadBookings() {
        const data = localStorage.getItem('dr_xumoyun_bookings');
        if (!data) return [];
        return JSON.parse(data);
    }

    function saveBookings(bookings) {
        localStorage.setItem('dr_xumoyun_bookings', JSON.stringify(bookings));
    }

    // Feature requirement: "After appointment date passes, automatically delete patient data"
    function autoClearPastAppointments(bookings) {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset time for accurate date comparison

        const filtered = bookings.filter(booking => {
            const appointmentDate = new Date(booking.date);
            appointmentDate.setHours(0, 0, 0, 0);
            
            // Keep if date is >= today
            return appointmentDate >= today;
        });

        // If the lengths differ, we removed some
        if (filtered.length !== bookings.length) {
            saveBookings(filtered);
            console.log(`Auto-cleared ${bookings.length - filtered.length} past appointments.`);
        }

        return filtered;
    }

    function renderTable() {
        let bookings = loadBookings();
        bookings = autoClearPastAppointments(bookings);

        if (bookings.length === 0) {
            tableContainer.innerHTML = `
                <div class="empty-state">
                    <h3>No upcoming appointments</h3>
                    <p>When new patients book from the website, they will appear here.</p>
                </div>
            `;
            return;
        }

        // Sort bookings chronologically
        bookings.sort((a, b) => new Date(a.date) - new Date(b.date));

        const todayTimestamp = new Date();
        todayTimestamp.setHours(0, 0, 0, 0);

        let html = `
            <table>
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Patient Name</th>
                        <th>Phone</th>
                        <th>Treatment</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
        `;

        bookings.forEach(booking => {
            const bookingDate = new Date(booking.date);
            bookingDate.setHours(0,0,0,0);
            
            const isToday = bookingDate.getTime() === todayTimestamp.getTime();
            const badgeClass = isToday ? 'badge-today' : 'badge-upcoming';
            const badgeText = isToday ? 'Today' : 'Upcoming';

            html += `
                <tr>
                    <td><strong>${booking.date}</strong></td>
                    <td>${booking.time}</td>
                    <td>${booking.name}</td>
                    <td><a href="tel:${booking.phone}" style="color:var(--primary-color)">${booking.phone}</a></td>
                    <td>${booking.treatment}</td>
                    <td><span class="badge ${badgeClass}">${badgeText}</span></td>
                    <td>
                        <button class="delete-btn" data-id="${booking.id}" title="Delete Booking">&times;</button>
                    </td>
                </tr>
            `;
        });

        html += `</tbody></table>`;
        tableContainer.innerHTML = html;

        // Attach delete listeners
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                deleteBooking(id);
            });
        });
    }

    function deleteBooking(id) {
        if(confirm('Are you sure you want to delete this appointment?')) {
            let bookings = loadBookings();
            bookings = bookings.filter(b => b.id !== id);
            saveBookings(bookings);
            renderTable();
        }
    }

    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            if(confirm('WARNING: This will delete ALL booking data. Are you sure?')) {
                localStorage.removeItem('dr_xumoyun_bookings');
                renderTable();
            }
        });
    }

    // Initial Render
    renderTable();
});
