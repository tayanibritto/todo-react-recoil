import styled from '@emotion/styled'

export const ContainerFiltros = styled.div`
    display: flex;
    gap: 8px;
    margin: 12px 0 20px 0;
    flex-wrap: wrap;
    justify-content: center;
`;

export const Button = styled.button`
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid #56ad56;
    background-color: ${({ $ativo }) => ($ativo ? '#56ad56' : 'transparent')};
    color: ${({ $ativo }) => ($ativo ? '#fff' : '#56ad56')};
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;

    &:hover {
        border-color: #144414;
        color: ${({ $ativo }) => ($ativo ? '#002500' : '#2e7d32')};
        background-color: ${({ $ativo }) => ($ativo ? '#88ffd7' : '#c7ffc9')};
    }
`;

