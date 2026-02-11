import React from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoFilters from './components/TodoFilters.jsx'
import TodoList from './components/TodoList.jsx'
import Estatisticas from './components/Estatisticas.jsx'

import {
  Container,
  Header,
  Section,
} from './App.styles.jsx'

export default function App() {
  return (
    <Container>
      <Header>
        <h1>To-Do List - Lista de Tarefas</h1>
        <p>Gerencie suas tarefas diárias de forma prática.</p>
      </Header>

      <Section>
        <TodoForm />
        <TodoFilters />
        <Estatisticas />
        <TodoList />
      </Section>
    </Container>
  )
}
