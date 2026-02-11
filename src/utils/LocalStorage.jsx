export function salvarLocalStorage(key) {
    return ({ setSelf, onSet }) => {

        //Tenta recuperar o valor salvo em localStorage para a chave fornecida
        if (typeof window !== 'undefined') {
            try {
                const valorSalvo = window.localStorage.getItem(key)
                if (valorSalvo !== null) {
                    setSelf(JSON.parse(valorSalvo)) // Define o valor inicial do átomo com o valor salvo em localStorage, se existir
                }
            } catch (error) {
                console.error(`Erro ao acessar localStorage para "${key}":`, error)
            }
        }

        // Acompanha as mudanças no átomo e salva o novo valor em localStorage
        onSet((newValue, _oldValue, isReset) => {
            try {
                if (isReset) {
                    window.localStorage.removeItem(key) // Remove o valor antigo para evitar inconsistências
                } else {
                    window.localStorage.setItem(key, JSON.stringify(newValue)) // Salva o novo valor em localStorage
                }
            } catch (error) {
                console.error(`Erro ao salvar localStorage para "${key}":`, error)
            }
        })
    }
}