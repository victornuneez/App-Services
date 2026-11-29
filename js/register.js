const providerRegister = () => {
    //Busca en el HTML el formulario con este ID y lo guardamos
    const form = document.getElementById("register-form");

    // Esperamos a que el usuario haga click en enviar para activar las sig funciones
    // Guardamos el evento para poder usarlo
    form.addEventListener("submit", (event) => {
        // evitamos que la pagina se recargue para no perder los datos ingresados en el formulario
        event.preventDefault();

        // Validamos los campos requeridos sin almacenar ni enviar datos personales.
        const requiredFields = ["name", "service", "phone", "location"];
        for (const id of requiredFields) {
            const field = document.getElementById(id);
            if (!field.value.trim()) {
                field.focus();
                document.getElementById("register-message").textContent = "Completá los campos obligatorios.";
                return;
            }
        }
        const phone = document.getElementById("phone").value.replace(/[\s()+-]/g, "");
        if (!/^\d{8,15}$/.test(phone)) {
            document.getElementById("phone").focus();
            document.getElementById("register-message").textContent = "Ingresá un teléfono válido (8 a 15 dígitos).";
            return;
        }
        document.getElementById("register-message").textContent = "Formulario validado. Esta es una demostración: los datos no se guardaron ni se enviaron.";
    });

};

providerRegister();