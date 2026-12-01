"use strict";

const menu = document.getElementById("menu");
const menuButton = document.querySelector(".menu-button");
const compactNavigation = window.matchMedia("(max-width: 52rem)");

function setMenuOpen(open) {
  menu.hidden = compactNavigation.matches && !open;
  menuButton.setAttribute("aria-expanded", String(compactNavigation.matches && open));
}

function syncNavigation() {
  menuButton.hidden = !compactNavigation.matches;
  setMenuOpen(false);
}

menuButton.closest(".nav-bar").classList.add("is-enhanced");
menuButton.addEventListener("click", () => setMenuOpen(menu.hidden));
menu.addEventListener("click", (event) => {
  const link = event.target.closest("a");

  if (link && compactNavigation.matches) {
    setMenuOpen(false);
    const target = document.getElementById(link.hash.slice(1));
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});
compactNavigation.addEventListener("change", syncNavigation);
syncNavigation();

const quoteForm = document.getElementById("quote-form");
const quoteStatus = document.getElementById("quote-status");

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(quoteForm);
  const summary = [
    "Solicitação de orçamento — Munk Caieiras",
    "",
    "Serviço: " + fields.get("servico"),
    "Local da operação: " + fields.get("local").trim(),
    "",
    "Detalhes da carga e da operação:",
    fields.get("detalhes").trim()
  ].join("\r\n");

  const file = new Blob(["\uFEFF", summary], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "orcamento-munk-caieiras.txt";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  quoteStatus.textContent = "Resumo gerado para download.";
});
