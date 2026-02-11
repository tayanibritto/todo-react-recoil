import React from 'react'
import { useRecoilValue } from 'recoil'
import { qtdeTarefasState } from '../selectors/TodoStats.jsx'

import { TextoEstatisticas } from './Estatisticas.styles.jsx'

function formatarQtde(qtde) {
    if (qtde === 0) return ''
    if (qtde === 1) return '1 tarefa'
    return `${qtde} tarefas`
}

export default function Estatisticas() {
    const qtdeTarefas = useRecoilValue(qtdeTarefasState)

    return (
        <TextoEstatisticas>
            {formatarQtde(qtdeTarefas)}
        </TextoEstatisticas>
    )
}