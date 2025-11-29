function Verify(){
    var emailInput=document.getElementById("email").value;
    var passwordInput=document.getElementById("password").value;
    var validEmail="admin@gmail.com";
    var validPassword="admin1234";
    if(emailInput===validEmail && passwordInput===validPassword)
        alert("Login success");
    else alert("Wrong email or password");
}
function verification(){
    document.getElementById('addFleet').addEventListener('submit',()=>{
        const regNo=document.getElementById('regNo').value;
        const category=document.getElementById('category').value;
        const driverName=document.getElementById('driverName').value;
        const isAvailable=document.getElementById('isAvailable').Checked;
        const vehicleData={
            regNo,category,driverName,isAvailable
        };
        addVehicleCard(vehicleData);
        
    });
    function addVehicleCard(vehicle){
        const container=document.getElementById('cardContainer');
        const card=document.createElement('div');
        card.classList.add('card');
        const availabilityStatus=vehicle.isAvailable?'Available':'Unavailable';
        const statusColor=vehicle.isAvailable?'green':'red';
        card.innerHTML=`
            <h3>${vehicle.regNo}</h3>
            <p><strong>Category:</strong>${vehicle.category}</p>
            <p><strong>Driver Name:</strong>${vehicle.driverName}</p>
            <p><strong>Availability Status:</strong>${availabilityStatus}</p>
            <img src="https://coding-platform.s3.amazonaws.com/dev/lms/tickets/5e80fcb6-3f8e-480c-945b-30a5359eb40e/JNmYjkVr3WOjsrbu.png">
            <button onclick="updateDriver()">Update Driver</button>
            <button onclick="toggle Availability()">Change Availability</button>
            <button onclick="deleteVehicle()">Delete Vehicle</button>`;
        container.appendChild(card);
    }
    
}

let vehicles = [
    { id: 1, driver: 'John Doe', available: true }
];

function updateDriver(buttonElement) {
    const card = buttonElement.closest('.vehicle-card');
    const driverNameSpan = card.querySelector('.driver-name');
    
    const newDriverName = prompt("Enter new driver name:");

    if (newDriverName && newDriverName.trim() !== '') {
        driverNameSpan.textContent = newDriverName.trim();
        console.log(`Driver for vehicle ${card.dataset.vehicleId} updated to ${newDriverName}`);
    } else if (newDriverName !== null) {
        alert("Driver name cannot be empty.");
    }
}


function toggleAvailability(buttonElement) {
    const card = buttonElement.closest('.vehicle-card');
    const statusSpan = card.querySelector('.availability-status');
    let currentStatus = statusSpan.dataset.status;

    if (currentStatus === 'Available') {
        statusSpan.dataset.status = 'Unavailable';
        statusSpan.textContent = 'Unavailable';
    } else {
        statusSpan.dataset.status = 'Available';
        statusSpan.textContent = 'Available';
    }
    
    console.log(`Vehicle ${card.dataset.vehicleId} status changed to ${statusSpan.textContent}`);
}

function deleteVehicle(buttonElement) {
    const card = buttonElement.closest('.vehicle-card');
    const vehicleId = card.dataset.vehicleId;

    if (confirm(`Are you sure you want to delete Vehicle ID ${vehicleId}?`)) {
        
        card.remove();
        
        console.log(`Vehicle ${vehicleId} deleted.`);
        alert(`Vehicle ${vehicleId} has been deleted.`);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const vehicles = [
        { id: 1, category: 'Car', availability: 'Available' },
        { id: 2, category: 'Truck', availability: 'Unavailable' },
        { id: 3, category: 'Auto', availability: 'Available' },
        { id: 4, category: 'Bus', availability: 'Available' },
        { id: 5, category: 'Car', availability: 'Unavailable' },
    ];

    const container = document.getElementById('vehicle-container');
    const categoryFilter = document.getElementById('category-filter');
    const availabilityFilter = document.getElementById('availability-filter');
    const clearFilterBtn = document.getElementById('clear-filter');

    function renderVehicles(filteredVehicles) {
        container.innerHTML = '';
        filteredVehicles.forEach(vehicle => {
            const card = document.createElement('div');
            card.classList.add('vehicle-card');
            card.textContent = `ID: ${vehicle.id}, Category: ${vehicle.category}, Availability: ${vehicle.availability}`;
            container.appendChild(card);
        });
    }

    function applyFilters() {
        const selectedCategory = categoryFilter.value;
        const selectedAvailability = availabilityFilter.value;

        const filtered = vehicles.filter(vehicle => {
            const categoryMatch = selectedCategory === 'All' || vehicle.category === selectedCategory;
            const availabilityMatch = selectedAvailability === 'All' || vehicle.availability === selectedAvailability;
            return categoryMatch && availabilityMatch;
        });

        renderVehicles(filtered);
    }

    categoryFilter.addEventListener('change', applyFilters);
    availabilityFilter.addEventListener('change', applyFilters);

    clearFilterBtn.addEventListener('click', () => {
        categoryFilter.value = 'All';
        availabilityFilter.value = 'All';
        applyFilters(); 
    });

   
    renderVehicles(vehicles);
});
