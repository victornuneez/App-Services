const loadProviderDetail = async () => {
    
    // Esta linea toma los id desde la URL y los limpia para poder usarlos de manera sencilla
    const params = new URLSearchParams(window.location.search); 
    const id = params.get("id");

    // Seleccionamos el contenedor y mostramos el estado de carga.
    const container = document.getElementById("provider-detail");
    container.textContent = "Cargando proveedor...";
    const res = await fetch("data/providers.json");
    if (!res.ok) throw new Error("No se pudo cargar el catálogo");
    const providers = await res.json();
    if (!Array.isArray(providers)) throw new Error("Catálogo inválido");

    // Buscamos el proveedor con el id que tenemos dentro del objeto JSON de proveedores
    const provider = providers.find(p => p.id === Number(id));

    // Validamos si existe el proveedor
    if(!provider) {
        container.innerHTML = `
        <div class="card">
            <h2>Proveedor no encontrado</h2>
            <p>El ID que buscas no existe.</p>
        </div>
        `;
        return;
    }
    // Solo habilitamos WhatsApp si existe un numero de contacto real configurado.
    const phone = typeof provider.phone === 'string' ? provider.phone.replace(/[\s()+-]/g, '') : '';
    const contact = /^[1-9]\d{7,14}$/.test(phone)
        ? `<a href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer" class="btn-primary">WhatsApp</a>`
        : '<p class="provider-contact-note">Contacto no disponible en esta demostración.</p>';

    //CARD DEL PROVEEDOR
    const card = `
        <div class="provider-detail-card">

            <h2 class="provider-name">${escapeHTML(provider.name)}</h2>
            <p class="provider-service">${escapeHTML(provider.service)}</p>
            <p class="provider-rating">
            ${getStars(provider.rating)}
            (${escapeHTML(provider.reviews || 0)} reseñas)
            </p>
            <p class="provider-location">📍 ${escapeHTML(provider.location || "Sin ubicación")}</p>
            
            <p class="provider-description">
                ${escapeHTML(provider.description || "Sin descripción disponible")}
            </p>

            <div class="provider-info-grid">
                <div class="info-item">
                    <strong>Zonas de trabajo:</strong>
                    <p>${escapeHTML(Array.isArray(provider.zones) ? provider.zones.join(", ") : "Sin información")}</p>
                </div>

                <div class="info-item">
                    <strong>Métodos de pago:</strong>
                    <p>${escapeHTML(Array.isArray(provider.payments) ? provider.payments.join(", ") : "Sin información")}</p>
                </div>
                
                <div class="info-item">
                    <strong>Precio estimado:</strong>
                    <p>${escapeHTML(provider.price_estimate)}</p>
                </div>
            </div>

            ${contact}
        </div>
    `;

    container.innerHTML = card;
};

loadProviderDetail().catch(error => {
    console.error(error);
    const container = document.getElementById("provider-detail");
    container.textContent = "No se pudo cargar el detalle del proveedor. Intentá nuevamente.";
});