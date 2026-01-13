// Array de objetos com os itens do menu
const menu = [
    {
        id: 1,
        title: "Sopa do Mar",
        category: "entradas",
        price: 8.50,
        desc: "Sopa rica de peixes e mariscos frescos com coentros."
    },
    {
        id: 2,
        title: "Bife à Portuguesa",
        category: "principais",
        price: 18.00,
        desc: "Bife do lombo com molho de vinho e batatas fritas caseiras."
    }
];

// Função para carregar os itens (vamos completá-la a seguir)
window.addEventListener("DOMContentLoaded", () => {
    console.log("O menu está pronto para ser carregado!");
});




const sidebar = document.getElementById("sidebar");
const openBtn = document.getElementById("open-sidebar");
const closeBtn = document.getElementById("close-sidebar");
const overlay = document.getElementById("sidebar-overlay");

// Abrir o menu
openBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
});

// Fechar o menu
const closeSidebar = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
};

closeBtn.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);