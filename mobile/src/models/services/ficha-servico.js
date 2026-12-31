import { solicitarApi } from './api';

export function salvarModelo(id, dados) {
    return solicitarApi('/modelos-treino/' + id, {
        method: 'PUT',
        body: JSON.stringify(dados),
    });
}
export function restaurarVersao(alunoId, id, revisao, versaoBase) {
    return solicitarApi('/equipe/alunos/' + alunoId + '/ficha/versoes/' + id + '/restaurar', {
        method: 'POST',
        body: JSON.stringify({
            revisao: revisao,
            versaoBase: versaoBase,
        }),
    });
}
