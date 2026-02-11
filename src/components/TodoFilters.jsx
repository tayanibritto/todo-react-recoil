import React from 'react'
import { useRecoilState } from 'recoil'
import { filterState, FILTROS } from '../atoms/TodoAtoms.jsx'

import {
    ContainerFiltros,
    Button,
} from './TodoFilters.styles.jsx'

export default function TodoFilters() {
    const [filtro, setFiltro] = useRecoilState(filterState)

    return (
        <ContainerFiltros
            role="group"
            aria-label="Filtro de tarefas"
        >
            <Button
                type="button"
                $ativo={filtro === FILTROS.todas}
                onClick={() => setFiltro(FILTROS.todas)}
            >
                Todas
            </Button>
            <Button
                type="button"
                $ativo={filtro === FILTROS.completas}
                onClick={() => setFiltro(FILTROS.completas)}
            >
                Concluídas
            </Button>
            <Button
                type="button"
                $ativo={filtro === FILTROS.pendentes}
                onClick={() => setFiltro(FILTROS.pendentes)}
            >
                Pendentes
            </Button>
        </ContainerFiltros>
    )
}