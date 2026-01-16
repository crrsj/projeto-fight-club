const API_BASE_URL = "http://localhost:8080/api"; // Ajuste para a porta da sua API

document.getElementById('formGeral').addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Capturar os dados do formulário
    const formData = new FormData(e.target);
    const dadosForm = Object.fromEntries(formData.entries());

    try {
        // --- PASSO 1: SALVAR O ALUNO ---
        const alunoPayload = {
            nome: dadosForm.nome,
            cpf: dadosForm.cpf,
            dataNascimento: dadosForm.dataNascimento,
            telefone: dadosForm.telefone,
            email: dadosForm.email
        };

        const alunoResponse = await fetch(`${API_BASE_URL}/alunos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alunoPayload)
        });

        if (!alunoResponse.ok) throw new Error('Erro ao cadastrar aluno');
        const alunoSalvo = await alunoResponse.json();
        const alunoId = alunoSalvo.id;

        // --- PASSO 2: SALVAR A MATRÍCULA ---
        const matriculaPayload = {
            dataMatricula: new Date().toISOString().split('T')[0], // Data de hoje
            tipoPagamento: dadosForm.tipoPagamento,
            meioPagamento: dadosForm.meioPagamento,
            valor: parseFloat(dadosForm.valor),
            status: dadosForm.status,
            demaisPagamentos: dadosForm.demaisPagamentos,
            obs: dadosForm.obs
        };

        const matriculaResp = await fetch(`${API_BASE_URL}/matriculas/${alunoId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(matriculaPayload)
        });

        // --- PASSO 3: SALVAR A MODALIDADE ---
        const modalidadePayload = {
            tipoModalidade: dadosForm.tipoModalidade
        };

        const modalidadeResp = await fetch(`${API_BASE_URL}/modalidades/${alunoId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(modalidadePayload)
        });

        if (matriculaResp.ok && modalidadeResp.ok) {
            alert('Lutador matriculado com sucesso no Aracaju Fight Club!');
            
            // Fechar o modal
            const modalElement = document.getElementById('modalMatricula');
            const modal = bootstrap.Modal.getInstance(modalElement);
            modal.hide();
            
            // Limpar formulário e recarregar lista
            e.target.reset();
            listarAlunos(); 
             renderizarCardsGestao();
        }

    } catch (error) {
        console.error('Erro na operação:', error);
        alert('Falha ao realizar matrícula. Verifique o console.');
    }
});

// Função para formatar data brasileira
function formatarData(data) {
    if(!data) return "-";
    return new Date(data).toLocaleDateString('pt-BR');
}

async function listarAlunos() {
    try {
        const response = await fetch(`${API_BASE_URL}/alunos`);
        
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();
        const corpoTabela = document.getElementById('tabelaCorpo');
        
        // Suporte para Pageable (data.content) ou Listagem direta (data)
        const alunos = data.content || data;

        if (!alunos || alunos.length === 0) {
            corpoTabela.innerHTML = `
                <tr>
                    <td colspan="5" class="empty-state">
                        <i class="bi bi-inbox fs-1 d-block mb-2 text-muted"></i>
                        Nenhum lutador encontrado no sistema.
                    </td>
                </tr>`;
            return;
        }

        corpoTabela.innerHTML = ""; 

        alunos.forEach(aluno => {
            // 1. Extração de dados (Matrícula e Modalidade)
            const matricula = (aluno.nmatriculas && aluno.nmatriculas.length > 0) ? aluno.nmatriculas[0] : null;
            const modalidade = (aluno.modalidades && aluno.modalidades.length > 0) ? aluno.modalidades[0] : null;

            // 2. Lógica de Vencimento (Mensal, Semestral, Anual)
            const dataMatricula = matricula?.dataMatricula ? new Date(matricula.dataMatricula) : new Date();
            const plano = matricula?.tipoPagamento || 'MENSAL';
            const dataVencimento = new Date(dataMatricula);

            if (plano === 'ANUAL') {
                dataVencimento.setFullYear(dataVencimento.getFullYear() + 1);
            } else if (plano === 'SEMESTRAL') {
                dataVencimento.setMonth(dataVencimento.getMonth() + 6);
            } else {
                dataVencimento.setMonth(dataVencimento.getMonth() + 1); // MENSAL
            }

            const hoje = new Date();
            const estaVencido = hoje > dataVencimento;

            // 3. Formatação Visual de Status
            const statusEnum = matricula?.status || 'PENDENTE';
            const classeStatus = statusEnum === 'MATRICULADO' ? 'status-matriculado' : 'status-pendente';
            const valorFormatado = matricula?.valor 
                ? `R$ ${matricula.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` 
                : "R$ 0,00";

            // 4. Montagem da Linha da Tabela com Botão EDITAR e EXCLUIR
            corpoTabela.innerHTML += `
                <tr>
                    <td>
                        <div class="fw-bold text-white mb-0" style="font-size: 1.1rem;">${aluno.nome.toUpperCase()}</div>
                        <div class="small text-muted"><i class="bi bi-card-text me-1"></i>${aluno.cpf || '---'}</div>
                    </td>
                    <td>
                        <span class="badge-modality">
                            <i class="bi bi-fire me-1"></i>${modalidade?.tipoModalidade || 'N/A'}
                        </span>
                    </td>
                    <td>
                        <span class="badge-status ${classeStatus}">
                            ${statusEnum}
                        </span>
                    </td>
                    <td>
                        <div class="highlight-gold">${valorFormatado}</div>
                        <div class="payment-info">
                            <span class="badge bg-dark text-warning border border-warning mb-1" style="font-size: 0.6rem;">PLANO ${plano}</span><br>
                            <span class="${estaVencido ? 'text-danger fw-bold' : 'text-white-50'}">
                                ${estaVencido ? '<i class="bi bi-exclamation-triangle-fill me-1"></i>' : ''}
                                Vencimento: ${dataVencimento.toLocaleDateString('pt-BR')}
                            </span>
                        </div>
                        <div class="small mt-1 text-white-50" style="font-size: 0.7rem;">
                            <i class="bi bi-plus-circle me-1"></i>EXTRAS: ${matricula?.demaisPagamentos || 'NENHUM'}
                        </div>
                    </td>
                    <td>
                        <div class="btn-group">
                            <button class="btn btn-sm btn-outline-warning" title="Detalhes" onclick="abrirDetalhes(${aluno.id})">
                                <i class="bi bi-eye"></i>
                            </button>
                            
                        <button class="btn btn-sm btn-outline-warning" title="Editar Aluno" onclick="prepararEdicao(${aluno.id})">
                        <i class="bi bi-pencil-square"></i>
                        </button>

                            <button class="btn btn-sm btn-outline-danger" title="Excluir" onclick="excluirAluno(${aluno.id})">
                                <i class="bi bi-trash3"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        console.error('Erro ao listar alunos:', error);
    }
}

/**
 * Remove um aluno do sistema Aracaju Fight Club
 * @param {number} id - O ID do aluno que será excluído
 */
async function excluirAluno(id) {
    // 1. Confirmação temática com o usuário
    const confirmacao = confirm("Deseja realmente remover este lutador do Aracaju Fight Club? Esta ação não pode ser desfeita.");

    if (confirmacao) {
        try {
            // 2. Chamada para o endpoint DELETE da sua API
            const response = await fetch(`${API_BASE_URL}/alunos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            // 3. Verificação de sucesso
            if (response.ok) {
                // Feedback visual de sucesso
                alert("O registro do lutador foi removido com sucesso!");
                
                // 4. Atualiza a tabela para refletir a remoção sem recarregar a página
                listarAlunos();
               
            } else {
                // Caso o servidor retorne um erro (ex: aluno não encontrado)
                const erro = await response.json();
                alert("Erro ao excluir: " + (erro.message || "O servidor recusou a operação."));
            }

        } catch (error) {
            // Caso ocorra falha na conexão com o servidor
            console.error("Erro na requisição DELETE:", error);
            alert("Não foi possível conectar ao servidor para excluir o registro.");
        }
    }
}

/**
 * Busca os detalhes de um aluno por ID e exibe no modal de detalhes.
 * @param {number} id - O ID do aluno a ser exibido.
 */


async function abrirDetalhes(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/alunos/${id}`);
        const aluno = await response.json();

        // Extração de dados aninhados com segurança
        const matricula = (aluno.nmatriculas && aluno.nmatriculas.length > 0) ? aluno.nmatriculas[0] : {};
        const modalidade = (aluno.modalidades && aluno.modalidades.length > 0) ? aluno.modalidades[0] : {};
        const professores = (modalidade.professores && modalidade.professores.length > 0) 
                            ? modalidade.professores.map(p => p.nome).join(', ') 
                            : 'Nenhum';

        // Preenche os campos do modal de detalhes
        document.getElementById('detalhesNome').innerText = aluno.nome || '---';
        document.getElementById('detalhesCpf').innerText = aluno.cpf || '---';
        document.getElementById('detalhesDataNascimento').innerText = aluno.dataNascimento ? new Date(aluno.dataNascimento).toLocaleDateString('pt-BR') : '---';
        document.getElementById('detalhesTelefone').innerText = aluno.telefone || '---';
        document.getElementById('detalhesEmail').innerText = aluno.email || '---';

        document.getElementById('detalhesTipoModalidade').innerText = modalidade.tipoModalidade || 'N/A';
        document.getElementById('detalhesTipoModalidade').className = `badge-modality ${modalidade.tipoModalidade ? '' : 'bg-secondary'}`; // Adiciona classe para estilização
        document.getElementById('detalhesProfessores').innerText = professores;

        document.getElementById('detalhesDataMatricula').innerText = matricula.dataMatricula ? new Date(matricula.dataMatricula).toLocaleDateString('pt-BR') : '---';
        document.getElementById('detalhesStatusMatricula').innerText = matricula.status || '---';
        document.getElementById('detalhesStatusMatricula').className = `badge-status ${matricula.status === 'MATRICULADO' ? 'status-matriculado' : 'status-pendente'}`;
        document.getElementById('detalhesTipoPagamento').innerText = matricula.tipoPagamento || '---';
        document.getElementById('detalhesValor').innerText = matricula.valor ? `R$ ${matricula.valor.toFixed(2)}` : 'R$ 0,00';
        document.getElementById('detalhesMeioPagamento').innerText = matricula.meioPagamento || '---';
        document.getElementById('detalhesDemaisPagamentos').innerText = matricula.demaisPagamentos || 'Nenhum';
        document.getElementById('detalhesObs').innerText = matricula.obs || 'Nenhuma';

        // Abre o modal
        const modal = new bootstrap.Modal(document.getElementById('modalDetalhesAluno'));
        modal.show();

    } catch (error) {
        console.error("Erro ao carregar detalhes do aluno:", error);
        alert("Não foi possível carregar os detalhes do lutador.");
    }
}



// --- SALVAR PROFESSOR ---
document.getElementById('formProfessor').addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target).entries());

    try {
        const res = await fetch(`${API_BASE_URL}/professores/${d.modalidadeId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nome: d.nomeProf,
                telefone: d.telProf,
                email: d.emailProf
            })
        });

        if (res.ok) {
            alert("Professor cadastrado com sucesso!");
            bootstrap.Modal.getInstance(document.getElementById('modalProfessor')).hide();
            e.target.reset();
            listarProfessores();
        }
    } catch (err) { console.error(err); }
});

// --- FUNÇÃO PARA CARREGAR MODALIDADES NO SELECT ---
async function carregarModalidadesParaProfessor() {
    try {
        const res = await fetch(`${API_BASE_URL}/modalidades`);
        const data = await res.json();
        const modalidades = data.content || data;
        const select = document.getElementById('selectModalidadesProf');

        select.innerHTML = '<option value="">Selecione a Modalidade...</option>';

        modalidades.forEach(m => {
            // Exibe o Tipo (Ex: JIUJITSU) e o nome do Aluno para facilitar a identificação
            const nomeAluno = m.aluno ? ` - Aluno: ${m.aluno.nome}` : "";
            select.innerHTML += `<option value="${m.id}">${m.tipoModalidade}${nomeAluno}</option>`;
        });
    } catch (err) {
        console.error("Erro ao carregar modalidades:", err);
    }
}

// --- AJUSTE NO LISTAR PROFESSORES (Exibir nome da modalidade) ---
async function listarProfessores() {
    try {
        const res = await fetch(`${API_BASE_URL}/professores`);
        const data = await res.json();
        const professores = data.content || data;
        const corpo = document.getElementById('tabelaProfessores');
        
        corpo.innerHTML = "";
        
        if (professores.length === 0) {
            corpo.innerHTML = `<tr><td colspan="4" class="text-center p-4 text-muted">Nenhum professor vinculado.</td></tr>`;
            return;
        }

        professores.forEach(p => {
            corpo.innerHTML += `
                <tr>
                    <td><div class="fw-bold text-white">${p.nome.toUpperCase()}</div></td>
                    <td>
                        <div class="small text-white-50"><i class="bi bi-telephone me-1"></i>${p.telefone || '---'}</div>
                        <div class="small text-white-50"><i class="bi bi-envelope me-1"></i>${p.email || '---'}</div>
                    </td>
                    <td><span class="badge-modality">${p.modalidade?.tipoModalidade || 'GERAL'}</span></td>
                    <td>                  

                      <div class="btn-group">
                           <button class="btn btn-sm btn-outline-info" title="Ver Perfil" onclick="abrirDetalhesProfessor(${p.id})">
                          <i class="bi bi-eye"></i>
                      </button>        


                      <button class="btn btn-sm btn-outline-warning" onclick="prepararEdicaoProfessor(${p.id})"><i class="bi bi-pencil-square"></i></button>

                      <button class="btn btn-sm btn-outline-danger" title="Excluir" onclick="excluirProfessor(${p.id})">
                       <i class="bi bi-trash"></i>
                  </button>
                  </div>

                    </td>
                </tr>
            `;
        });
    } catch (err) { console.error(err); }
}

// Chamar a carga do select quando o modal for aberto
document.getElementById('modalProfessor').addEventListener('show.bs.modal', carregarModalidadesParaProfessor);

async function abrirDetalhesProfessor(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/professores/${id}`);
        if (!response.ok) throw new Error("Professor não encontrado");
        
        const p = await response.json();

        // 1. Preenchimento Seguro dos Campos
        // Usamos o operador ?. para evitar erros caso algum ID seja digitado errado
        const campoNome = document.getElementById('detProfNome');
        const campoEspecialidade = document.getElementById('detProfEspecialidade');
        const campoTelefone = document.getElementById('detProfTelefone');
        const campoEmail = document.getElementById('detProfEmail');
        const campoModalidade = document.getElementById('detProfModalidadeNome');

        if (campoNome) campoNome.innerText = p.nome.toUpperCase();
        
        const nomeMod = p.modalidade?.tipoModalidade || 'NÃO VINCULADA';
        
        if (campoEspecialidade) campoEspecialidade.innerText = nomeMod;
        if (campoTelefone) campoTelefone.innerText = p.telefone || '---';
        if (campoEmail) campoEmail.innerText = p.email || '---';
        if (campoModalidade) campoModalidade.innerText = nomeMod.toUpperCase();

        // 2. Acionamento do Modal (Lógica para evitar erro de Backdrop)
        const modalElement = document.getElementById('modalDetalhesProfessor');
        
        if (!modalElement) {
            console.error("Erro: O elemento HTML 'modalDetalhesProfessor' não foi encontrado!");
            return;
        }

        // Tenta pegar uma instância existente ou cria uma nova
        let modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (!modalInstance) {
            modalInstance = new bootstrap.Modal(modalElement);
        }
        
        modalInstance.show();

    } catch (error) {
        console.error("Erro ao carregar detalhes:", error);
        alert("Não foi possível carregar o perfil do instrutor.");
    }
}


/**
 * Remove um professor do sistema
 * @param {number} id - O ID do professor a ser removido
 */
async function excluirProfessor(id) {
    // 1. Confirmação para evitar exclusões acidentais
    const confirmacao = confirm("Deseja realmente remover este instrutor? Esta ação desvinculará o professor da modalidade.");

    if (confirmacao) {
        try {
            // 2. Chamada DELETE para a API
            const response = await fetch(`${API_BASE_URL}/professores/${id}`, {
                method: 'DELETE'
            });

            // 3. Verificação de sucesso
            if (response.ok) {
                alert("Professor removido com sucesso!");
                
                // 4. Atualiza apenas a tabela de professores
                listarProfessores();
            } else {
                const erro = await response.json();
                alert("Erro ao excluir professor: " + (erro.message || "O servidor recusou a operação."));
            }

        } catch (error) {
            console.error("Erro na requisição DELETE:", error);
            alert("Não foi possível conectar ao servidor para excluir o professor.");
        }
    }
}

/**
 * Busca um aluno específico pelo CPF e exibe seus detalhes
 */
async function buscarPorCpf() {
    const inputBusca = document.getElementById('inputBuscaCPF');
    const cpfValue = inputBusca.value.trim();

    if (!cpfValue) {
        alert("Por favor, digite um CPF.");
        return;
    }

    try {
        // AJUSTE AQUI: Mudamos de /cpf/${cpf} para /cpf?cpf=${cpf}
        const urlBusca = `${API_BASE_URL}/alunos/cpf?cpf=${cpfValue}`;
        
        const response = await fetch(urlBusca, {
            method: 'GET',
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            const aluno = await response.json();
            
            // Verifique se o seu DTO de retorno (BuscarAlunosDTO) 
            // contém o ID do aluno para podermos abrir os detalhes
            if (aluno && aluno.id) {
                abrirDetalhes(aluno.id);
                inputBusca.value = ""; 
            } else {
                alert("Aluno encontrado, mas os dados estão incompletos.");
            }
        } else {
            alert("Lutador não encontrado (404). Verifique o CPF.");
        }
    } catch (error) {
        console.error("Erro na busca:", error);
        alert("Falha ao conectar com o servidor.");
    }
}


async function prepararEdicao(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/alunos/${id}`);
        if (!response.ok) throw new Error("Erro ao buscar aluno");
        
        const aluno = await response.json();

        // 1. Preenche os IDs do modal de edição (conforme o HTML anterior)
        document.getElementById('editAlunoId').value = aluno.id;
        document.getElementById('editAlunoNome').value = aluno.nome;
        document.getElementById('editAlunoEmail').value = aluno.email || '';
        document.getElementById('editAlunoTelefone').value = aluno.telefone || '';
        document.getElementById('editAlunoDataNasc').value = aluno.dataNascimento || '';

        // 2. Seleciona o elemento do modal
        const modalElement = document.getElementById('modalEditarAluno');
        
        // 3. Inicializa e abre o modal pelo Bootstrap
        let modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (!modalInstance) {
            modalInstance = new bootstrap.Modal(modalElement);
        }
        modalInstance.show();

    } catch (error) {
        console.error("Erro ao carregar edição:", error);
        alert("Não foi possível carregar os dados do lutador.");
    }
}


async function atualizarAluno() {
    const id = document.getElementById('editAlunoId').value;
    
    const dadosAtualizados = {
        nome: document.getElementById('editAlunoNome').value,
        email: document.getElementById('editAlunoEmail').value,
        telefone: document.getElementById('editAlunoTelefone').value,
        dataNascimento: document.getElementById('editAlunoDataNasc').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/alunos/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosAtualizados)
        });

        if (response.ok) {
            alert("Lutador atualizado com sucesso!");
            // Fecha o modal
            const modalElement = document.getElementById('modalEditarAluno');
            const modalInstance = bootstrap.Modal.getInstance(modalElement);
            modalInstance.hide();
            
            // Recarrega a lista para mostrar o nome novo na tabela
            listarAlunos();
        } else {
            alert("Erro ao atualizar. Verifique os dados.");
        }
    } catch (error) {
        console.error("Erro no PUT:", error);
        alert("Erro de conexão com o servidor.");
    }
}

async function prepararEdicaoProfessor(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/professores/${id}`);
        if (!response.ok) throw new Error("Erro ao buscar professor");
        
        const p = await response.json();

        // Preenchimento seguro conferindo os IDs do HTML
        const campoId = document.getElementById('editProfId');
        const campoNome = document.getElementById('editProfNome');
        const campoEmail = document.getElementById('editProfEmail');
        const campoTelefone = document.getElementById('editProfTelefone');

        if (campoId) campoId.value = p.id;
        if (campoNome) campoNome.value = p.nome || '';
        if (campoEmail) campoEmail.value = p.email || '';
        if (campoTelefone) campoTelefone.value = p.telefone || '';

        // Abre o modal
        const modalElement = document.getElementById('modalEditarProfessor');
        let modalInstance = bootstrap.Modal.getInstance(modalElement);
        if (!modalInstance) modalInstance = new bootstrap.Modal(modalElement);
        modalInstance.show();

    } catch (error) {
        console.error("Erro:", error);
        alert("Não foi possível carregar os dados do professor.");
    }
}


async function atualizarProfessor() {
    const id = document.getElementById('editProfId').value;
    
    const dadosProf = {
        nome: document.getElementById('editProfNome').value,
        email: document.getElementById('editProfEmail').value,
        telefone: document.getElementById('editProfTelefone').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/professores/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosProf)
        });

        if (response.ok) {
            alert("Dados do mestre atualizados!");
            bootstrap.Modal.getInstance(document.getElementById('modalEditarProfessor')).hide();
            listarProfessores(); // Atualiza a lista na tela
        } else {
            alert("Erro ao atualizar professor.");
        }
    } catch (error) {
        console.error("Erro no PATCH:", error);
    }
}


async function prepararEdicaoMatricula(idMatricula) {
    // Busca os dados da matrícula pelo ID dela
    const response = await fetch(`${API_BASE_URL}/matriculas/${idMatricula}`);
    const m = await response.json();

    document.getElementById('editMatriculaId').value = m.id;
    document.getElementById('editMatriculaValor').value = m.valor;
    document.getElementById('editMatriculaStatus').value = m.status;

    const modal = new bootstrap.Modal(document.getElementById('modalEditarMatricula'));
    modal.show();
}

async function salvarEdicaoMatricula() {
    const id = document.getElementById('editMatriculaId').value;
    const dados = {
        valor: document.getElementById('editMatriculaValor').value,
        status: document.getElementById('editMatriculaStatus').value
    };

    const response = await fetch(`${API_BASE_URL}/matriculas/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    });

    if (response.ok) {
        alert("Matrícula atualizada!");
        listarAlunos(); // Atualiza a tabela principal
        bootstrap.Modal.getInstance(document.getElementById('modalEditarMatricula')).hide();
    }
}

async function renderizarCardsGestao() {
    const container = document.getElementById('containerCardsGestao');
    if (!container) return; 

    try {
        const response = await fetch(`${API_BASE_URL}/alunos`);
        const alunos = await response.json();

        container.innerHTML = '';

        if (!alunos || alunos.length === 0) {
            container.innerHTML = '<p class="text-white-50 text-center">Nenhum aluno encontrado.</p>';
            return;
        }

        alunos.forEach(aluno => {
            // 1. Pega a modalidade da lista "modalidades"
            const modalidade = (aluno.modalidades && aluno.modalidades.length > 0) 
                               ? aluno.modalidades[0].tipoModalidade 
                               : 'Sem Modalidade';

            // 2. Pega o ID da matrícula da lista "nmatriculas"
            const matricula = (aluno.nmatriculas && aluno.nmatriculas.length > 0) 
                              ? aluno.nmatriculas[0] 
                              : null;
            
            const matriculaId = matricula ? matricula.id : null;
            const statusMatricula = matricula ? matricula.status : 'NÃO MATRICULADO';

            // 3. Define o botão Financeiro
            const botaoFinanceiro = matriculaId 
                ? `<button class="btn btn-sm btn-outline-success" onclick="prepararEdicaoMatricula(${matriculaId})">
                        <i class="bi bi-cash-stack"></i> Financeiro
                   </button>`
                : `<button class="btn btn-sm btn-outline-secondary" disabled>
                        <i class="bi bi-slash-circle"></i> Sem Matrícula
                   </button>`;

            container.innerHTML += `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card bg-dark border-secondary h-100 shadow-sm">
                        <div class="card-body text-center">
                            <h5 class="text-warning fw-bold mb-1">${aluno.nome}</h5>
                            
                            <p class="text-white mb-2">
                                <span class="badge bg-primary">${modalidade}</span>
                            </p>
                            
                            <p class="small text-white-50 mb-3">Status: ${statusMatricula}</p>
                            
                            <div class="d-grid gap-2">
                                ${botaoFinanceiro}
                                <button class="btn btn-sm btn-outline-info" onclick="prepararTrocaModalidadeAluno(${aluno.id})">
                                    <i class="bi bi-arrow-left-right"></i> Alterar Modalidade
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.error("Erro ao renderizar cards:", error);
    }
}


async function prepararTrocaModalidadeAluno(alunoId) {
    document.getElementById('trocaModalidadeAlunoId').value = alunoId;
    
    try {
        // 1. Busca a lista GLOBAL de modalidades da academia
        const response = await fetch(`${API_BASE_URL}/modalidades`); 
        const dados = await response.json();
        
        // 2. Extrai a lista (tratando se for Page ou Array)
        const listaModalidades = Array.isArray(dados) ? dados : (dados.content || []);

        const select = document.getElementById('selectNovaModalidade');
        select.innerHTML = ''; // Limpa antes de preencher

        if (listaModalidades.length === 0) {
            select.innerHTML = '<option value="">Nenhuma modalidade disponível no sistema</option>';
        } else {
            select.innerHTML = '<option value="">Selecione a nova luta...</option>';
            
            // 3. Adiciona TODAS as modalidades encontradas no banco ao Select
            listaModalidades.forEach(m => {
                const option = document.createElement('option');
                option.value = m.id;
                option.textContent = m.tipoModalidade;
                select.appendChild(option);
            });
        }

        const modal = new bootstrap.Modal(document.getElementById('modalTrocarModalidade'));
        modal.show();
    } catch (error) {
        console.error("Erro ao carregar lista total de modalidades:", error);
    }
}

async function confirmarTrocaModalidade() {
    const alunoId = document.getElementById('trocaModalidadeAlunoId').value;
    const modalidadeId = document.getElementById('selectNovaModalidade').value;
    
    // Pegamos também o texto da modalidade caso seu DTO exija o nome (tipoModalidade)
    const select = document.getElementById('selectNovaModalidade');
    const modalidadeTexto = select.options[select.selectedIndex].text;

    if (!modalidadeId) {
        alert("Por favor, selecione uma modalidade.");
        return;
    }

    // Criamos o objeto que o seu ModalidadeDTO espera no Java
    const modalidadeDTO = {
        id: parseInt(modalidadeId),
        tipoModalidade: modalidadeTexto
    };

    try {
        // Chamada para o seu endpoint @PatchMapping("/{id}")
        const response = await fetch(`${API_BASE_URL}/modalidades/${modalidadeId}`, {
            method: 'PATCH',
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(modalidadeDTO)
        });

        if (response.ok) {
            const modalElement = document.getElementById('modalTrocarModalidade');
            const modalInstance = bootstrap.Modal.getInstance(modalElement);
            modalInstance.hide();

            // Mensagem de sucesso e atualização da tela
            alert("Modalidade atualizada com sucesso!");
            renderizarCardsGestao(); // Atualiza os cards para mostrar a nova luta
            if (typeof listarAlunos === 'function') listarAlunos(); 
        } else {
            const erro = await response.text();
            alert("Erro ao atualizar modalidade: " + erro);
        }
    } catch (error) {
        console.error("Erro na requisição PATCH:", error);
        alert("Erro de conexão com o servidor.");
    }
}



document.addEventListener('DOMContentLoaded', () => {
    listarAlunos();          // Tabela inicial
    renderizarCardsGestao(); // Cards iniciais
});

// Chamar na inicialização
window.onload = () => {
    listarAlunos();
    listarProfessores();
     renderizarCardsGestao();
};

