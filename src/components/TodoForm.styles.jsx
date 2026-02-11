import styled from '@emotion/styled'

export const Form = styled.form`
    display: flex;
    gap: 8px;
    margin: 16px 0;
`;

export const Input = styled.input`
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #d0d7de;
    border-radius: 8px;
    font-size: 16px;
    outline: none;

    &:focus {
        border-color: #5699ad;
        box-shadow: 0 0 0 3px rgba(66, 66, 66, 0.2);
    }
`;

export const Button = styled.button`
    padding: 10px 14px;
    background-color: #56ad56;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover:not(:disabled) {
        background: #5699ad;}

    &:disabled {
        background-color: #c6c6c6;
        cursor: not-allowed;
    }
`;