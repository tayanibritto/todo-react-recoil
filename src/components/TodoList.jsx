import React from 'react'
import { useRecoilValue } from "recoil"
import { tarefasFiltradasState } from "../selectors/TodoSelectors.jsx"
import TodoItem from "./TodoItem.jsx"

import {
    List,
    MsgVazio,
    Info,
} from "./TodoList.styles.jsx"

export default function TodoList() {
    const tarefas = useRecoilValue(tarefasFiltradasState)

    if (tarefas.length === 0) {
        return <MsgVazio>Nenhuma tarefa cadastrada.</MsgVazio>
    }

    return (
        <>
            <Info>Para marcar uma tarefa como concluída, clique no checkbox ao lado da tarefa.</Info>
            <List>
                {tarefas.map((tar) => (
                    <TodoItem key={tar.id} tarefa={tar} />
                ))}
            </List>
        </>
    )
}