// Agregando función autoinvocada
(() => {
  const itemsMenu = [
    {
      texto: "Inicio",
      url: "/",
    },
    {
      texto: "Input",
      url: "/input/",
    },
    {
      texto: "Checkbox",
      url: "/checkbox/",
    },
    {
      texto: "Select",
      url: "/select/",
    },
  ];
  const menus = document.getElementById("navMenus");
  itemsMenu.forEach((item) => {
    const a = document.createElement("a");
    a.href = item.url;
    a.textContent = item.texto;
    a.classList.add("item-menu");
    menus.appendChild(a);
  });
  //menus.innerHTML = "<p>Hola mundo</p> <strong>Es es un menu</strong>";
})();
