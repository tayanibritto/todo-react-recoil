import styled from '@emotion/styled'

export const Item = styled.li`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 12px;
    border: 1px solid #e6e6e6;
    border-radius: 8px;
    background-color: #fff;
`;

export const Label = styled.label`
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    cursor: pointer;
`;

export const Texto = styled.span`
    color: ${({ $concluida }) => $concluida ? '#8b8b8b' : '#191f25'};
    text-decoration: ${({ $concluida }) => $concluida ? 'line-through' : 'none'};
`;

export const Acoes = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const BotaoRemover = styled.button`
    border: none;
    background: #ff4b4b;
    color: #fff;
    padding: 6px 10px;
    border-radius: 6px;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
        background: #ff1a1a;
    }
`;