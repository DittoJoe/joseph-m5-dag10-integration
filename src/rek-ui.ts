// Dag 10: visa rekommendationen i sidan.

// Lägger klassen "rekommenderad" på de rättkort (article) i container vars data-id finns i listan ids,
// och tar bort den från alla andra. Anropas om och om igen, så den ska alltid ge rätt slutresultat.
// Tips: kort.dataset.id är en sträng. ids innehåller tal.
export function markeraRekommenderade(container: HTMLElement, ids: number[]): void {
  const targetIds = new Set(ids.map(String));
  const kortLista = container.querySelectorAll<HTMLElement>("article");

  for (const kort of kortLista) {
    const id = kort.dataset.id;
    const arRekommenderad = id !== undefined && targetIds.has(id);
    kort.classList.toggle("rekommenderad", arRekommenderad);
  }
}

// Lägger till ett <p class="rekommendation"> med texten rubrik sist i container.
// Tömmer INTE container, och tar bort eventuell gammal .rekommendation först så att det aldrig blir två.
export function visaRekommendation(container: HTMLElement, rubrik: string): void {
  const gammalRekommendation = container.querySelector("p.rekommendation");
  if (gammalRekommendation) {
    gammalRekommendation.remove();
  }

  const p = document.createElement("p");
  p.className = "rekommendation";
  p.textContent = rubrik;
  container.appendChild(p);
}
