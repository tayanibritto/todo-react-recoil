import React from 'react'
import { useState } from 'react'
import { useSetRecoilState } from 'recoil'
import { listState } from '../atoms/TodoAtoms.jsx'

import {
    Form,
    Input,
    Button,
} from './TodoForm.styles.jsx'


function criarId() {
    // Gera um ID único usando a data atual e um número aleatório
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
};

export default function TodoForm() {
    const [texto, setTexto] = useState('')
    const setTodoList = useSetRecoilState(listState)

    const handleSubmit = (ev) => {
        ev.preventDefault()
        const value = texto.trim()
        if (!value) return

        const novaTarefa = {
            id: criarId(),
            texto: value,
            concluida: false,
        }

        setTodoList((tarefasExistentes) => [...tarefasExistentes, novaTarefa])
        setTexto('')
    }

    return (
        <Form onSubmit={handleSubmit} aria-label="Adicionar nova tarefa">
            <Input
                type="text"
                value={texto}
                onChange={(ev) => setTexto(ev.target.value)}
                placeholder="Digite uma nova tarefa"
                autoFocus
            />

            <Button
                type="submit"
                aria-label="Adicionar tarefa"
                disabled={!texto.trim()}
            >
                +
            </Button>
        </Form>
    )
}

