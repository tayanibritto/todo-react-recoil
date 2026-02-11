import { atom } from 'recoil'
import { salvarLocalStorage } from '../utils/LocalStorage.jsx'

export const FILTROS = {
    todas: 'todas',
    completas: 'completas',
    pendentes: 'pendentes',
}

// Átomo para lista de tarefas
export const listState = atom({
    key: 'listState',
    default: [],
    effects_UNSTABLE: [salvarLocalStorage('tarefas:list')], // Configura o átomo para salvar/recuperar a lista em localStorage
})

// Átomo para filtro de farefas
export const filterState = atom({
    key: 'filterState',
    default: FILTROS.todas,
    effects_UNSTABLE: [salvarLocalStorage('tarefas:filter')], // Configura o átomo para salvar/recuperar o filtro em localStorage
})