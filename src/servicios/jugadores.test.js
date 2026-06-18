import { describe, test, expect } from 'vitest';
import { filtrarJugadoresPorPosicion } from './jugadores';

describe('Pruebas unitarias - Filtro de Jugadores', () => {

  // Simulamos una lista de jugadores como la que vendría de tu Supabase
  const listaMock = [
    { id: 1, name: 'Lionel Messi', posicion: 'ST' },
    { id: 2, name: 'Dibu', posicion: 'GK' },
    { id: 3, name: 'Cuti', posicion: 'CB' }
  ];

  // Test 1: Caso exitoso (Filtrar correctamente)
  test('Debería filtrar correctamente los jugadores por la posición GK', () => {
    const resultado = filtrarJugadoresPorPosicion(listaMock, 'GK');
    
    expect(resultado).toHaveLength(1);
    expect(resultado[0].name).toBe('Dibu');
  });

  // Test 2: Caso de borde / Control de errores
  test('Debería devolver una lista vacía si le pasamos un valor inválido o nulo', () => {
    const resultado = filtrarJugadoresPorPosicion(null, 'ST');
    
    expect(resultado).toEqual([]);
  });

});