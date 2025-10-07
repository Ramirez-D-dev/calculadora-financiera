// Cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Configurar fechas por defecto
    const hoy = new Date();
    const en30Dias = new Date();
    en30Dias.setDate(hoy.getDate() + 30);
    
    document.getElementById('fecha-descuento').value = formatDate(hoy);
    document.getElementById('fecha-vencimiento').value = formatDate(en30Dias);
    
    // Configurar calculadora de interés
    configurarInteresSimple();
});

function formatDate(date) {
    return date.toISOString().split('T')[0];
}

function configurarInteresSimple() {
    const selector = document.getElementById('calcular-que');
    const grupoInteres = document.getElementById('grupo-interes');
    const grupoTasa = document.getElementById('grupo-tasa');
    const grupoTiempo = document.getElementById('grupo-tiempo');
    const grupoMonto = document.getElementById('grupo-monto');
    
    // Cambiar campos visibles según lo que se quiera calcular
    selector.addEventListener('change', function() {
        const opcion = this.value;
        
        // Mostrar/ocultar campos
        grupoInteres.style.display = (opcion === 'interes' || opcion === 'monto') ? 'none' : 'block';
        grupoTasa.style.display = opcion === 'tasa' ? 'none' : 'block';
        grupoTiempo.style.display = opcion === 'tiempo' ? 'none' : 'block';
        grupoMonto.style.display = opcion === 'monto' ? 'block' : 'none';
        
        // Ocultar resultado variable
        document.getElementById('resultado-variable').style.display = 'none';
    });
    
    // Calcular interés simple
    document.getElementById('form-interes').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const opcion = selector.value;
        const capital = parseFloat(document.getElementById('capital').value);
        
        if (!capital) {
            alert('Ingresa el capital inicial');
            return;
        }
        
        let interes, montoFinal, resultadoVariable;
        
        if (opcion === 'interes') {
            // Calcular INTERÉS
            const tasa = parseFloat(document.getElementById('tasa').value);
            const tiempo = parseFloat(document.getElementById('tiempo').value);
            const unidad = document.getElementById('unidad-tiempo').value;
            
            if (!tasa || !tiempo) {
                alert('Completa tasa y tiempo');
                return;
            }
            
            const tiempoAnios = convertirAAños(tiempo, unidad);
            interes = capital * (tasa / 100) * tiempoAnios;
            montoFinal = capital + interes;
            
        } else if (opcion === 'monto') {
            // Calcular MONTO
            const tasa = parseFloat(document.getElementById('tasa').value);
            const tiempo = parseFloat(document.getElementById('tiempo').value);
            const unidad = document.getElementById('unidad-tiempo').value;
            
            if (!tasa || !tiempo) {
                alert('Completa tasa y tiempo');
                return;
            }
            
            const tiempoAnios = convertirAAños(tiempo, unidad);
            interes = capital * (tasa / 100) * tiempoAnios;
            montoFinal = capital + interes;
            
        } else if (opcion === 'tiempo') {
            // Calcular TIEMPO
            const tasa = parseFloat(document.getElementById('tasa').value);
            const interesDeseado = parseFloat(document.getElementById('interes').value);
            
            if (!tasa || !interesDeseado) {
                alert('Completa tasa e interés deseado');
                return;
            }
            
            interes = interesDeseado;
            montoFinal = capital + interes;
            const tiempoAnios = interes / (capital * (tasa / 100));
            
            // Mostrar tiempo calculado
            document.getElementById('texto-variable').textContent = 'Tiempo requerido';
            document.getElementById('valor-variable').textContent = `${tiempoAnios.toFixed(2)} años`;
            document.getElementById('resultado-variable').style.display = 'flex';
            
        } else if (opcion === 'tasa') {
            // Calcular TASA
            const tiempo = parseFloat(document.getElementById('tiempo').value);
            const unidad = document.getElementById('unidad-tiempo').value;
            const interesDeseado = parseFloat(document.getElementById('interes').value);
            
            if (!tiempo || !interesDeseado) {
                alert('Completa tiempo e interés deseado');
                return;
            }
            
            interes = interesDeseado;
            montoFinal = capital + interes;
            const tiempoAnios = convertirAAños(tiempo, unidad);
            const tasaCalculada = (interes / (capital * tiempoAnios)) * 100;
            
            // Mostrar tasa calculada
            document.getElementById('texto-variable').textContent = 'Tasa requerida';
            document.getElementById('valor-variable').textContent = `${tasaCalculada.toFixed(2)}%`;
            document.getElementById('resultado-variable').style.display = 'flex';
        }
        
        // Mostrar resultados principales
        document.querySelector('.calculator-card:first-child .amount').textContent = `$${montoFinal.toFixed(2)}`;
        const resultados = document.querySelectorAll('.calculator-card:first-child .result-amount');
        resultados[0].textContent = `$${interes.toFixed(2)}`;
        resultados[1].textContent = `$${montoFinal.toFixed(2)}`;
    });
}

function convertirAAños(tiempo, unidad) {
    if (unidad === 'dias') return tiempo / 365;
    if (unidad === 'meses') return tiempo / 12;
    return tiempo;
}

// Calculadora de descuento (se mantiene igual)
document.getElementById('form-descuento').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const valorNominal = parseFloat(document.getElementById('valor-nominal').value);
    const tasa = parseFloat(document.getElementById('tasa-descuento').value);
    const fechaVenc = new Date(document.getElementById('fecha-vencimiento').value);
    const fechaDesc = new Date(document.getElementById('fecha-descuento').value);
    
    if (!valorNominal || !tasa) {
        alert('Completa todos los campos');
        return;
    }
    
    if (fechaDesc >= fechaVenc) {
        alert('La fecha de descuento debe ser ANTERIOR al vencimiento');
        return;
    }
    
    const dias = Math.round((fechaVenc - fechaDesc) / (24 * 60 * 60 * 1000));
    
    const descBancario = valorNominal * (tasa / 100) * (dias / 360);
    const valorBancario = valorNominal - descBancario;
    
    const descReal = valorNominal * (tasa / 100) * (dias / 365);
    const valorReal = valorNominal - descReal;
    
    // Actualizar resultados
    document.querySelector('.calculator-card:last-child .amount').textContent = `$${valorBancario.toFixed(2)}`;
    const resultados = document.querySelectorAll('.calculator-card:last-child .result-amount');
    resultados[0].textContent = `$${descBancario.toFixed(2)}`;
    resultados[1].textContent = `$${valorBancario.toFixed(2)}`;
    resultados[2].textContent = `$${descReal.toFixed(2)}`;
    resultados[3].textContent = `$${valorReal.toFixed(2)}`;
});