import { ListaDeCompraService } from './lista-de-compra.service';

describe('ListaDeCompraService', () => {
  beforeEach(() => localStorage.clear());

  it('adiciona um item na lista', () => {
    const service = new ListaDeCompraService();
    service.adicionarItemNaLista('Café');
    const lista = service.getListaDeCompra();
    expect(lista).toHaveLength(1);
    expect(lista[0].nome).toBe('Café');
    expect(lista[0].comprado).toBe(false);
  });
});
