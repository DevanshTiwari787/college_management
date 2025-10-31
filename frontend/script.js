const API = 'http://localhost:3001';

function addCollege() {
  const nameInput = document.getElementById('name');
  const locationInput = document.getElementById('location');
  const yearInput = document.getElementById('year');
  const branchesInput = document.getElementById('branches');

  const name = nameInput.value.trim();
  const location = locationInput.value.trim();
  const year = parseInt(yearInput.value.trim(), 10);
  const branches = branchesInput.value.split(',').map(b => b.trim()).filter(b => b);

  if (!name || !location || isNaN(year) || branches.length === 0) {
    alert('Please fill all fields correctly.');
    return;
  }

  fetch(`${API}/colleges`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, location, establishedYear: year, branches })
  })
    .then(res => res.json())
    .then(() => {
      alert('College added!');
      nameInput.value = '';
      locationInput.value = '';
      yearInput.value = '';
      branchesInput.value = '';
      loadColleges();
    });
}

function filterColleges() {
  const location = document.getElementById('filter-location').value;
  fetch(`${API}/colleges?location=${location}`)
    .then(res => res.json())
    .then(data => {
      renderColleges(data);
    });
}

function loadColleges() {
  fetch(`${API}/colleges`)
    .then(res => res.json())
    .then(data => {
      renderColleges(data);
    });
}

function renderColleges(colleges) {
  const ul = document.getElementById('colleges');
  ul.innerHTML = '';
  colleges.forEach(college => {
    const li = document.createElement('li');
    li.textContent = `${college.name} (${college.location}) - Branches: ${college.branches.join(', ')}`;
    ul.appendChild(li);
  });
}

window.onload = loadColleges;