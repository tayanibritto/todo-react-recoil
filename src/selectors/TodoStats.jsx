import { selector } from 'recoil'
import { tarefasFiltradasState } from './TodoSelectors.jsx'

export const qtdeTarefasState = selector({
    key: 'qtdeTarefasState',
    get: ({ get }) => {
        const listaFiltrada = get(tarefasFiltradasState)
        return listaFiltrada.length
    }
})