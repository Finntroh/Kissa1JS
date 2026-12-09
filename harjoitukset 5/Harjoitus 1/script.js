const nappi = document.querySelector("#nappi");
const laskuri = document.querySelector("#laskuri");
const nappi2 = document.querySelector("#nappi2");
const nappi3 = document.querySelector("#nappi3");
const nappi4 = document.querySelector("#nappi4");
const syöte = document.querySelector("#syote");
const merkkikentta = document.querySelector("#merkkikentta");
const merkkimaara = document.querySelector("#merkkimaara");
const lista = document.querySelector("#lista");
const valittuHedelma = document.querySelector("#valittuHedelma");
let klikkaukset = 0;

nappi.addEventListener("click", () => {
  klikkaukset++;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

syöte.addEventListener("input", () => {
  const syöteArvo = syöte.value;
  laskuri.textContent = `Syötetty arvo: ${syöteArvo}`;
});

nappi2.addEventListener("click", () => {
  if (klikkaukset > 0) {
    klikkaukset--;
    laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
  };
});

nappi3.addEventListener("click", () => {
  klikkaukset = 0;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

nappi4.addEventListener("click", () => {
    if (document.body.classList.contains("Harmaa")) {
        document.body.classList.remove("Harmaa");
    } else {
        document.body.classList.add("Harmaa");
    }
});

merkkikentta.addEventListener("input", () => {
  const pituus = merkkikentta.value.length;
  merkkimaara.textContent = `${pituus} / 50 merkkiä`;
  merkkimaara.classList.toggle("ylittynyt", pituus > 50);
});

lista.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  document.querySelectorAll("#lista li").forEach((hedelma) => {
    hedelma.classList.remove("valittu");
  });

  li.classList.add("valittu");
  valittuHedelma.textContent = `Valittu hedelmä: ${li.textContent}`;
});
