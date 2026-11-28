import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Fluxos Interativos do Trilha SI', () => {
  it('renderiza a trilha sinuosa inicial com 7 unidades, orientações e os 5 integrantes nos créditos', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Trilha SI/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Gestão de Projetos de TI/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Impactos Sociais da Tecnologia/i })).toBeInTheDocument();

    expect(screen.getByText('Gabriel Sanches de Souza')).toBeInTheDocument();
    expect(screen.getByText('Heitor Barreto Campos dos Santos')).toBeInTheDocument();
    expect(screen.getByText('Higor Silva Monteiro de Souza')).toBeInTheDocument();
    expect(screen.getByText('Luiza de Paulo Araújo')).toBeInTheDocument();
    expect(screen.getByText('Rafael Da Felicidade Barbosa')).toBeInTheDocument();
  });

  it('abre a primeira estação da trilha, revela dica da Capy, confirma acerto e soma +20 XP', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Clica em "Iniciar trilha" -> abre primeira questão da Unidade 01 (ENADE 2017 Q10, gabarito E)
    await user.click(screen.getByRole('button', { name: /Iniciar trilha/i }));

    await user.click(screen.getByRole('button', { name: /Pedir dica conceitual/i }));
    expect(screen.getByText(/Dica · Capy/i)).toBeInTheDocument();

    const radioButtons = screen.getAllByRole('radio');
    await user.click(radioButtons[4]); // Letra E
    await user.click(screen.getByRole('button', { name: /Confirmar Resposta/i }));

    expect(screen.getByText(/Resposta correta\./i)).toBeInTheDocument();
    expect(screen.getByText(/\+20 XP/i)).toBeInTheDocument();
    expect(screen.getByText(/Fonte Oficial:/i)).toBeInTheDocument();
  });

  it('navega para Flashcards, oferece download e prévia do PDF no Catálogo e registra feedback na aba Sobre', async () => {
    const user = userEvent.setup();

    render(<App />);
    const sidebar = within(screen.getByRole('complementary', { name: /Navegação principal/i }));

    // Flashcards (navegação via sidebar desktop)
    await user.click(sidebar.getByRole('button', { name: /Flashcards/i }));
    expect(screen.getByRole('heading', { name: /Flashcards Interativos 3D/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Revelar Resposta/i }));
    expect(screen.getByText(/1\/14 revisados/i)).toBeInTheDocument();

    // Catálogo: link HTTP real de download do PDF + modal de visualização integrada
    await user.click(sidebar.getByRole('button', { name: /Catálogo/i }));
    expect(screen.getByRole('heading', { name: /Catálogo Oficial de Questões e Fontes/i })).toBeInTheDocument();
    expect(screen.getByText(/Excluída por Anulação Oficial/i)).toBeInTheDocument();

    const pdfDownloadLink = screen.getByRole('link', { name: /Baixar PDF Oficial/i });
    expect(pdfDownloadLink).toHaveAttribute('href', './Trilha_SI_Catalogo_Oficial_AEC.pdf');
    expect(pdfDownloadLink).toHaveAttribute('download', 'Trilha_SI_Catalogo_Oficial_AEC.pdf');

    await user.click(screen.getByRole('button', { name: /Visualizar PDF/i }));
    expect(screen.getByRole('dialog', { name: /Visualização do Catálogo em PDF/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Fechar visualização do PDF/i }));

    // Aba Sobre & Extensão
    await user.click(sidebar.getByRole('button', { name: /Sobre/i }));
    await user.type(screen.getByLabelText(/Nome \(opcional\)/i), 'Estudante Teste');
    await user.type(
      screen.getByLabelText(/Comentário ou sugestão/i),
      'Visual minimalista, Capy com fantasias criativas e ótimo para revisar o ENADE.',
    );
    await user.click(screen.getByRole('button', { name: /Registrar avaliação/i }));

    expect(screen.getByText(/Avaliação registrada com sucesso/i)).toBeInTheDocument();
    expect(screen.getByText('Estudante Teste')).toBeInTheDocument();
  });
});
