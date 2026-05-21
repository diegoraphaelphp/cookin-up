export function itensDeLista1EstaoEmLista2(
  lista1: any[],
  lista2: any[]
) {
  return lista1.every(itemLista1 =>
    lista2.some(itemLista2 =>
      itemLista2.id === itemLista1.id
    )
  );
}