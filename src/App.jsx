import { useState, useEffect } from 'react';
import axios from 'axios';
import { BookOpen, Users, Save, GraduationCap, Printer } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import { GlobalStyle } from './styles/GlobalStyles';
import { 
  Container, Sidebar, Logo, MenuButton, MainContent, Header, Avatar, 
  ContentArea, Card, CardHeader, SaveButton, Table, Input, ActionButton 
} from './styles';

function App() {
  const [turmas, setTurmas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alteracoes, setAlteracoes] = useState({});

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await axios.get('http://localhost:3333/turmas');
        setTurmas(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Erro ao buscar dados", error);
        setLoading(false);
      }
    }
    carregarDados();
  }, []);

  function aoDigitar(alunoId, campo, valor) {
    setAlteracoes(prev => ({
      ...prev,
      [alunoId]: { ...prev[alunoId], [campo]: valor }
    }));
  }

  function buscaNota(aluno, tipoNota) {
    // 1. Prioridade: O que está sendo digitado agora (na memória temporária)
    const alteracaoAtual = alteracoes[aluno.id]?.[tipoNota];
    if (alteracaoAtual !== undefined) return alteracaoAtual;

    // 2. Se não tiver nada digitado, pega do banco
    const notaBanco = aluno.notas.find(n => n.tipo === tipoNota);
    return notaBanco ? notaBanco.valor : '';
  }

  function gerarBoletim(aluno, nomeTurma) {
    const doc = new jsPDF();

    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("Boletim Escolar", 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text("Escola Tech - 2025", 105, 30, { align: 'center' });

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`Aluno: ${aluno.nome}`, 14, 50);
    doc.text(`Matrícula: ${aluno.matricula}`, 14, 56);
    doc.text(`Turma: ${nomeTurma}`, 14, 62);

    const nota1 = buscaNota(aluno, 'NOTA_1') || 0;
    const nota2 = buscaNota(aluno, 'NOTA_2') || 0;
    const faltas = buscaNota(aluno, 'FALTAS') || 0;
    
    const n1 = parseFloat(nota1);
    const n2 = parseFloat(nota2);
    const media = ((n1 + n2) / 2).toFixed(1);
    const situacao = media >= 6 ? 'APROVADO' : 'RECUPERAÇÃO';

    autoTable(doc, {
      startY: 70,
      head: [['Disciplina', 'Nota 1', 'Nota 2', 'Média', 'Faltas', 'Situação']],
      body: [
        ['Desenvolvimento Web', n1, n2, media, faltas, situacao],
      ],
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] },
    });

    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text("Documento gerado digitalmente pelo Sistema Escolar.", 14, doc.lastAutoTable.finalY + 10);

    doc.save(`boletim_${aluno.nome}.pdf`);
  }

  async function salvarDados() {
    try {
      for (const alunoId in alteracoes) {
        const dadosAluno = alteracoes[alunoId];
        
        // CORREÇÃO AQUI: Agora procuramos pelas chaves MAIÚSCULAS
        if (dadosAluno.NOTA_1) {
          await axios.post('http://localhost:3333/notas', {
            alunoId: alunoId, valor: parseFloat(dadosAluno.NOTA_1), tipo: 'NOTA_1'
          });
        }
        if (dadosAluno.NOTA_2) {
          await axios.post('http://localhost:3333/notas', {
            alunoId: alunoId, valor: parseFloat(dadosAluno.NOTA_2), tipo: 'NOTA_2'
          });
        }
        if (dadosAluno.FALTAS) {
           await axios.post('http://localhost:3333/notas', {
            alunoId: alunoId, valor: parseFloat(dadosAluno.FALTAS), tipo: 'FALTAS'
          });
        }
      }
      alert("✅ Dados salvos com sucesso!");
      setAlteracoes({}); 
      // Opcional: Recarregar a página para limpar a memória e puxar os dados frescos
      window.location.reload(); 
    } catch (error) {
      console.error(error);
      alert("❌ Erro ao salvar.");
    }
  }

  return (
    <>
      <GlobalStyle />
      <Container>
        <Sidebar>
          <Logo>
            <GraduationCap size={28} />
            Escola Tech
          </Logo>
         <nav>
            <MenuButton $active={true}>
              <BookOpen size={20} />
              Diário de Classe
            </MenuButton>
            <MenuButton $active={false}>
              <Users size={20} />
              Alunos
            </MenuButton>
          </nav>
        </Sidebar>

        <MainContent>
          <Header>
            <h1 style={{ margin: 0, fontSize: '24px', color: '#1f2937' }}>Diário Digital</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: '#6b7280', fontSize: '14px' }}>Prof. Luís Felipe</span>
              <Avatar>LF</Avatar>
            </div>
          </Header>

          <ContentArea>
            {loading ? <p>Carregando turmas...</p> : (
              <div>
                {turmas.map((turma) => (
                  <Card key={turma.id}>
                    <CardHeader>
                      <div>
                        <h2>{turma.nome}</h2>
                        <span style={{ fontSize: '12px', color: '#9ca3af' }}>ID: {turma.id}</span>
                      </div>
                      <SaveButton onClick={salvarDados}>
                        <Save size={18} />
                        Salvar Notas
                      </SaveButton>
                    </CardHeader>

                    <Table>
                      <thead>
                        <tr>
                          <th>Nome do Aluno</th>
                          <th style={{ width: '120px' }}>Nota 1</th>
                          <th style={{ width: '120px' }}>Nota 2</th>
                          <th style={{ width: '100px' }}>Faltas</th>
                        </tr>
                      </thead>
                      <tbody>
                        {turma.alunos.map((aluno) => (
                          <tr key={aluno.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <span style={{ fontWeight: 500 }}>{aluno.nome}</span>
                                <ActionButton 
                                  onClick={() => gerarBoletim(aluno, turma.nome)}
                                  title="Baixar Boletim"
                                >
                                  <Printer size={18} />
                                </ActionButton>
                              </div>
                            </td>
                            <td>
                              {/* CORREÇÃO NOS INPUTS: Note o uso de NOTA_1 maiúsculo no onChange */}
                              <Input 
                                type="number" 
                                placeholder="0.0"
                                value={buscaNota(aluno, 'NOTA_1')}
                                onChange={(e) => aoDigitar(aluno.id, 'NOTA_1', e.target.value)}
                              />
                            </td>
                            <td>
                              <Input 
                                type="number" 
                                placeholder="0.0"
                                value={buscaNota(aluno, 'NOTA_2')}
                                onChange={(e) => aoDigitar(aluno.id, 'NOTA_2', e.target.value)}
                              />
                            </td>
                            <td>
                              <Input 
                                $isFalta 
                                type="number" 
                                placeholder="0"
                                value={buscaNota(aluno, 'FALTAS')}
                                onChange={(e) => aoDigitar(aluno.id, 'FALTAS', e.target.value)}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card>
                ))}
              </div>
            )}
          </ContentArea>
        </MainContent>
      </Container>
    </>
  );
}

export default App;