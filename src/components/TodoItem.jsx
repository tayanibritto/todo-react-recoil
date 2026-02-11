import React from 'react'
import { useSetRecoilState } from 'recoil'
import { listState } from '../atoms/TodoAtoms.jsx'

import {
    Item,
    Label,
    Texto,
    Acoes,
    BotaoRemover,
} from './TodoItem.styles.jsx'

export default function TodoItem({ tarefa }) {
    const setLista = useSetRecoilState(listState)

    const altConcluida = () => {
        setLista((existente) =>
            existente.map((tar) => (tar.id === tarefa.id ? { ...tar, concluida: !tar.concluida } : tar))
        )
    }

    const removerTarefa = () => {
        setLista((existente) => existente.filter((tar) => tar.id !== tarefa.id))
    }

    return (
        <Item>
            <Label>
                <input
                    type="checkbox"
                    checked={tarefa.concluida}
                    onChange={altConcluida}
                    aria-label={`Marcar como ${tarefa.concluida ? 'pendente' : 'concluida'}`}
                />
                <Texto $concluida={tarefa.concluida}>
                    {tarefa.texto}
                </Texto>
            </Label>

            <Acoes>
                <BotaoRemover
                    onClick={removerTarefa}
                    aria-label={`Remover tarefa: ${tarefa.texto}`}
                >
                    X
                </BotaoRemover>
            </Acoes>
        </Item>
    )
}