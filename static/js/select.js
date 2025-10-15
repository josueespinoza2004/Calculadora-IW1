(() => {
  const select = document.getElementById("sexo");
  const form = document.getElementById("formulario");
  const options = [
    {
      value: "",
      text: "Seleccione una opción",
    },
    {
      value: "masculino",
      text: "Masculino",
    },
    {
      value: "femenino",
      text: "Femenino",
    },
    {
      value: "otro",
      text: "Otro",
    },
  ];

  const renderOptions = () => {
    options.forEach((item) => {
      const option = document.createElement("option");
      if (item.value === "") {
        option.selected = true;
        option.disabled = true;
      }
      option.value = item.value;
      option.textContent = item.text;
      select.appendChild(option);
    });
  };
  renderOptions();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (select.value === "") {
      alert("Por favor, seleccione una opción.");
      return;
    }
    alert(`Has seleccionado: ${select.value}`);
  });
})();
