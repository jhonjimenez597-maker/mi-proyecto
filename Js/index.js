// Variable para controlar la simulación
let simulacionActiva = true;

// Datos simulados de archivos
const archivosSimulados = {
    'req-1': {
        nombre: 'acta_asamblea.pdf',
        tamaño: 245760, // 240KB
        tipo: 'application/pdf'
    },
    'req-2': {
        nombre: 'aval_cabildo.pdf',
        tamaño: 189440, // 185KB
        tipo: 'application/pdf'
    }
};

// Función para simular la carga de archivos
function simularCargaArchivos() {
    console.log('🔄 Simulando carga de archivos...');
    
    const filas = document.querySelectorAll('.requisito-row:not(.header-row)');
    
    filas.forEach((fila, index) => {
        const fileInput = fila.querySelector('.file-input');
        const selectEstado = fila.querySelector('.estado-select');
        const reqId = fila.id;
        
        if (fileInput && archivosSimulados[reqId]) {
            // Crear un archivo simulado
            const archivoSimulado = new File(
                ['Contenido simulado del archivo PDF'], 
                archivosSimulados[reqId].nombre,
                { type: archivosSimulados[reqId].tipo }
            );
            
            // Simular la selección del archivo
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(archivoSimulado);
            fileInput.files = dataTransfer.files;
            
            // Cambiar el estado a "completo"
            selectEstado.value = 'completo';
            
            // Simular evento change
            const changeEvent = new Event('change', { bubbles: true });
            fileInput.dispatchEvent(changeEvent);
            selectEstado.dispatchEvent(changeEvent);
            
            console.log(`✅ Archivo simulado para ${reqId}: ${archivosSimulados[reqId].nombre}`);
        }
    });
    
    console.log('🎉 Simulación de archivos completada');
}

// Función original evaluar modificada para soportar simulación
function evaluar() {
    const filas = document.querySelectorAll('.requisito-row:not(.header-row)');
    let completados = 0;
    const total = filas.length;

    filas.forEach(fila => {
        const fileInput = fila.querySelector('.file-input');
        const selectEstado = fila.querySelector('.estado-select');
        const responsableInput = fila.querySelector('.responsable-input');
        
        // Verificar si hay archivo y estado completado
        const tieneArchivo = fileInput && fileInput.files && fileInput.files.length > 0;
        const estadoCompleto = selectEstado && selectEstado.value === 'completo';
        const tieneResponsable = responsableInput && responsableInput.value.trim() !== '';
        
        if (tieneArchivo && estadoCompleto && tieneResponsable) {
            completados++;
            if (fila) fila.classList.add('completado');
        } else if (fila) {
            fila.classList.remove('completado');
        }
    });

    const porcentaje = Math.round((completados / total) * 100);
    const barra = document.getElementById('barra');
    const semaforo = document.getElementById('semaforo');
    const textoEstado = document.getElementById('textoEstado');
    const porcentajeTxt = document.getElementById('porcentaje-txt');

    if (barra) {
        barra.style.width = porcentaje + "%";
    }
    
    if (porcentajeTxt) {
        porcentajeTxt.innerText = porcentaje + "%";
    }

    if (semaforo && textoEstado) {
        if (porcentaje === 0) {
            semaforo.className = "luz rojo";
            textoEstado.innerText = "Pendiente";
        } else if (porcentaje < 100) {
            semaforo.className = "luz naranja";
            textoEstado.innerText = `En proceso (${completados}/${total})`;
        } else {
            semaforo.className = "luz verde";
            textoEstado.innerText = "Completado";
        }
    }

    // Animación de la barra de progreso
    if (barra) {
        barra.style.transition = 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    }

    console.log(`📊 Evaluación completada: ${completados}/${total} requisitos (${porcentaje}%)`);
    
    return porcentaje;
}

// Función para simular el llenado de campos de responsable
function simularResponsables() {
    console.log('👥 Simulando responsables...');
    
    const responsables = [
        'Ana María Rodríguez',
        'Carlos Eduardo Méndez'
    ];
    
    const filas = document.querySelectorAll('.requisito-row:not(.header-row)');
    filas.forEach((fila, index) => {
        const responsableInput = fila.querySelector('.responsable-input');
        if (responsableInput && responsables[index]) {
            responsableInput.value = responsables[index];
            const changeEvent = new Event('change', { bubbles: true });
            responsableInput.dispatchEvent(changeEvent);
            console.log(`👤 Responsable asignado para requisito ${index + 1}: ${responsables[index]}`);
        }
    });
}

// Función para simular observaciones específicas
function simularObservacionesEspecificas() {
    console.log('📝 Generando observaciones específicas...');
    
    const observaciones = [
        'Acta firmada por todos los miembros del ca.',
        'Aval emitido por la autoridad tradicional, c.'
    ];
    
    const filas = document.querySelectorAll('.requisito-row:not(.header-row)');
    filas.forEach((fila, index) => {
        const obsInput = fila.querySelector('.obs-especifica');
        if (obsInput && observaciones[index]) {
            obsInput.value = observaciones[index];
            const changeEvent = new Event('change', { bubbles: true });
            obsInput.dispatchEvent(changeEvent);
            console.log(`📋 Observación para requisito ${index + 1}: ${observaciones[index]}`);
        }
    });
}

// Función para simular observaciones generales
function simularObservacionesGenerales() {
    const observacionesGenerales = document.getElementById('observaciones');
    if (observacionesGenerales) {
        const textoObservacion = `✅ TRÁMITE EVALUADO - ${new Date().toLocaleString()}\n` +
            `          .\n` ;
        
        observacionesGenerales.value = textoObservacion;
        const changeEvent = new Event('change', { bubbles: true });
        observacionesGenerales.dispatchEvent(changeEvent);
        console.log('📝 Observaciones generales agregadas');
    }
}

// Función principal de simulación (sin información general)
function ejecutarSimulacionCompleta() {
    console.log('🚀 INICIANDO SIMULACIÓN COMPLETA DE TRÁMITE');
    console.log('═══════════════════════════════════════════');
    
    // Simular responsables
    simularResponsables();
    
    setTimeout(() => {
        // Simular observaciones específicas
        simularObservacionesEspecificas();
        
        setTimeout(() => {
            // Simular carga de archivos
            simularCargaArchivos();
            
            setTimeout(() => {
                // Simular observaciones generales
                simularObservacionesGenerales();
                
                setTimeout(() => {
                    // Ejecutar evaluación final
                    const porcentaje = evaluar();
                    
                    console.log('═══════════════════════════════════════════');
                    console.log(`✅ BIENVENINO FUNCIONARIO - Progreso: ${porcentaje}%`);
                    console.log('═══════════════════════════════════════════');
                    
                    // Mostrar alerta de simulación completada
                    mostrarAlertaSimulacion(porcentaje);
                    
                }, 500);
            }, 500);
        }, 500);
    }, 500);
}

// Función para mostrar alerta de simulación
function mostrarAlertaSimulacion(porcentaje) {
    // Crear elemento de alerta personalizada
    const alerta = document.createElement('div');
    alerta.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #27ae60, #229954);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-family: 'Segoe UI', sans-serif;
        animation: slideIn 0.5s ease-out;
        cursor: pointer;
    `;
    
    alerta.innerHTML = `
        <strong>✅ BIENVENINO FUNCIONARIO </strong><br>
        Progreso del trámite: <strong>${porcentaje}%</strong><br>
        <small>Haz clic para cerrar</small>
    `;
    
    document.body.appendChild(alerta);
    
    // Agregar animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Cerrar alerta al hacer clic
    alerta.onclick = () => {
        alerta.style.animation = 'slideOut 0.5s ease-out forwards';
        setTimeout(() => alerta.remove(), 500);
    };
    
    // Auto-cerrar después de 5 segundos
    setTimeout(() => {
        if (alerta.parentNode) {
            alerta.style.animation = 'slideOut 0.5s ease-out forwards';
            setTimeout(() => alerta.remove(), 500);
        }
    }, 5000);
}

// Función para simular solo la carga de archivos (sin el resto)
function simularSoloArchivos() {
    console.log('🔄 Simulando solo carga de archivos...');
    simularCargaArchivos();
    setTimeout(() => {
        evaluar();
        console.log('✅ Simulación de archivos completada y evaluada');
    }, 100);
}

// Función para simular el llenado completo con un solo clic
function simulacionCompletaUnClic() {
    ejecutarSimulacionCompleta();
}

// Modificar el botón evaluar para que también pueda activar la simulación
function configurarBotonSimulacion() {
    const botonEvaluar = document.querySelector('.btn-evaluar');
    if (botonEvaluar) {
        // Modificar para que primero simule si es necesario
        botonEvaluar.onclick = function(e) {
            if (simulacionActiva && !window.simulacionYaEjecutada) {
                window.simulacionYaEjecutada = true;
                ejecutarSimulacionCompleta();
            } else {
                evaluar();
            }
        };
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔧 Inicializando sistema con simulación automática...');
    
    // Configurar botón de simulación
    configurarBotonSimulacion();
    
    // Ejecutar simulación automática después de 1 segundo
    setTimeout(() => {
        if (!window.simulacionYaEjecutada) {
            console.log('🔄 Ejecutando simulación automática...');
            ejecutarSimulacionCompleta();
        }
    }, 1000);
});

// Exponer funciones para uso en consola
window.simularCompleto = ejecutarSimulacionCompleta;
window.simularArchivos = simularSoloArchivos;
window.simularResponsables = simularResponsables;
window.evaluarManual = evaluar;

console.log('✨ Sistema listo - Funciones disponibles:');
console.log('  • simularCompleto() - Ejecuta simulación completa');
console.log('  • simularArchivos() - Solo simula carga de archivos');
console.log('  • evaluarManual() - Evalúa el estado actual');