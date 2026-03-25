document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const role = document.getElementById('role-selector').value;
    const pass = document.getElementById('password').value;
    const grid = document.getElementById('main-grid');
    const header = document.getElementById('dynamic-header');

    if (pass === "123") {
        document.getElementById('login-container').classList.add('hidden');
        document.getElementById('dashboard-container').classList.remove('hidden');
        document.getElementById('user-role-display').innerText = role.toUpperCase();

        if (role === "admin") {
            header.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center">
                    <h2>Panel Administrativo</h2>
                    <button class="btn-login" style="width:auto" onclick="abrirModal()">+ Nueva Institución</button>
                </div>`;
            grid.innerHTML = `
                <div class="inst-card">
                    <span class="dane-tag">DANE: 119001002345</span>
                    <h3>I.E. Francisco José de Caldas</h3>
                    <button class="btn-go" onclick="location.href='index.html'">Gestionar Circular 100</button>
                </div>
                <div class="inst-card add-card" onclick="abrirModal()">
                    <strong>+ Agregar Nueva Institución</strong>
                </div>`;
        } else {
            header.innerHTML = `<h2>Mis Instituciones Asignadas</h2>`;
            grid.innerHTML = `
                <div class="inst-card">
                    <span class="dane-tag">DANE: 119001002345</span>
                    <h3>I.E. Francisco José de Caldas</h3>
                    <p>Estado: Pendiente</p>
                    <button class="btn-go" onclick="location.href='index.html'">Diligenciar Circular 100</button>
                </div>`;
        }
    } else {
        document.getElementById('error-message').style.display = 'block';
    }
});

// Funciones del Modal
function abrirModal() { document.getElementById('modal-formulario').classList.remove('hidden'); }
function cerrarModal() { document.getElementById('modal-formulario').classList.add('hidden'); }
function logout() { window.location.reload(); }