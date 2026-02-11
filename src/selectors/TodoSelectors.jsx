import { selector } from 'recoil'
import { listState, filterState, FILTROS } from '../atoms/TodoAtoms.jsx'

// Seletor para obter as tarefas filtradas
export const tarefasFiltradasState = selector({
    key: 'tarefasFiltradasState',
    get: ({ get }) => {
        const filtroAtual = get(filterState)
        const listaDeTarefas = get(listState)

        switch (filtroAtual) {
            case FILTROS.completas:
                return listaDeTarefas.filter((tarefa) => tarefa.concluida)
            case FILTROS.pendentes:
                return listaDeTarefas.filter((tarefa) => !tarefa.concluida)
            case FILTROS.todas:
                default:
                    return listaDeTarefas
        }
    },
})