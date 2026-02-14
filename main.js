// Seletores para renderização (output)
const renderizadorTitulo = document.querySelector('#renderizador-titulo');
const renderizadorConteudo = document.querySelector('#renderizador-conteudo');

// Seletores para o formulário (input)
const form = document.querySelector('#postForm');
const inputTitulo = document.querySelector('#titulo');
const inputConteudo = document.querySelector('#conteudo');

// Estado de carregamento
let isSubmitting = false;

// Classe para gerenciar as requisições (opcional - bônus)
class ApiService {
    static async createPost(data) {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {
                    'Content-type': 'application/json; charset=UTF-8'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Erro na requisição:', error);
            throw error;
        }
    }
}

// Função para mostrar estado de carregamento
function setLoadingState(loading) {
    isSubmitting = loading;
    const button = document.querySelector('#btnPublicar');
    
    if (loading) {
        button.disabled = true;
        button.innerHTML = '<span>⏳</span> Publicando...';
    } else {
        button.disabled = false;
        button.innerHTML = '<span>📤</span> Publicar post';
    }
}

// Função para validar os campos
function validateFields() {
    if (!inputTitulo.value.trim() || !inputConteudo.value.trim()) {
        alert('Por favor, preencha todos os campos!');
        return false;
    }
    return true;
}

// Função principal para lidar com o submit do formulário
async function handleSubmit(event) {
    // Previne o comportamento padrão do formulário
    event.preventDefault();
    
    // Evita múltiplos envios simultâneos
    if (isSubmitting) {
        console.log('Já existe uma publicação em andamento...');
        return;
    }
    
    // Valida os campos
    if (!validateFields()) {
        return;
    }
    
    try {
        // Ativa estado de carregamento
        setLoadingState(true);
        
        // Monta o objeto conforme especificação
        const postData = {
            title: inputTitulo.value.trim(),
            body: inputConteudo.value.trim(),
            userId: 1
        };
        
        console.log('Enviando post:', postData);
        
        // Faz a requisição POST usando a classe ApiService
        const response = await ApiService.createPost(postData);
        
        console.log('Resposta da API:', response);
        
        // Renderiza o resultado na tela
        renderizadorTitulo.innerHTML = response.title || 'Título não disponível';
        renderizadorConteudo.innerHTML = response.body || 'Conteúdo não disponível';
        
        // Limpa o formulário após sucesso
        inputTitulo.value = '';
        inputConteudo.value = '';
        
        // Feedback visual de sucesso
        renderizadorTitulo.style.color = '#28a745';
        setTimeout(() => {
            renderizadorTitulo.style.color = '#1a73e8';
        }, 1000);
        
    } catch (error) {
        console.error('Erro ao criar post:', error);
        
        // Mostra mensagem de erro amigável
        renderizadorTitulo.innerHTML = '❌ Erro ao publicar';
        renderizadorConteudo.innerHTML = 'Não foi possível publicar seu post. Por favor, tente novamente.';
        
        // Feedback visual de erro
        renderizadorTitulo.style.color = '#dc3545';
        setTimeout(() => {
            renderizadorTitulo.style.color = '#1a73e8';
        }, 3000);
        
    } finally {
        // Desativa estado de carregamento
        setLoadingState(false);
    }
}

// Adiciona o evento de submit ao formulário
if (form) {
    form.addEventListener('submit', handleSubmit);
} else {
    console.error('Formulário não encontrado!');
}

// Validação em tempo real (opcional)
inputTitulo?.addEventListener('input', function() {
    if (this.value.length > 100) {
        this.style.borderColor = '#ffc107';
        this.title = 'Título muito longo (máx. 100 caracteres)';
    } else {
        this.style.borderColor = '';
        this.title = '';
    }
});

// Mensagem inicial
console.log('🚀 Página de posts carregada! Pronta para publicar.');

// Prevenção contra perda de dados ao recarregar a página (opcional)
window.addEventListener('beforeunload', function(e) {
    if ((inputTitulo.value.trim() || inputConteudo.value.trim()) && !isSubmitting) {
        e.preventDefault();
        e.returnValue = 'Você tem alterações não salvas. Deseja realmente sair?';
    }
});