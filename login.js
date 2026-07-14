// ==========================================================================
// CHIARELLI CONNECT - CONFIGURAÇÃO E AUTENTICAÇÃO FIREBASE
// ==========================================================================

// Substitua estas credenciais pelas chaves geradas no console do seu Firebase:
const firebaseConfig = {
    apiKey: "SUA_API_KEY_AQUI",
    authDomain: "SEU_AUTH_DOMAIN_AQUI",
    projectId: "SEU_PROJECT_ID_AQUI",
    storageBucket: "SEU_STORAGE_BUCKET_AQUI",
    messagingSenderId: "SEU_MESSAGING_SENDER_ID_AQUI",
    appId: "SEU_APP_ID_AQUI"
};

// Inicializa o Firebase (Evita inicializar duplicado se houver recargas de página)
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    const loginAlert = document.getElementById('loginAlert');
    const alertMessage = document.getElementById('alertMessage');
    
    const btnLogin = document.getElementById('btnLogin');
    const btnText = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');

    // Manipula o envio do formulário de login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Ativa o estado de carregamento do botão
        setLoadingState(true);
        hideAlert();

        // Autentica o usuário com o Firebase Auth
        auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                // Login com sucesso! Redireciona para o painel principal do sistema
                window.location.href = "dashboard.html";
            })
            .catch((error) => {
                // Trata as falhas de autenticação com mensagens amigáveis
                console.error("Erro no login:", error);
                const errorMessage = translateAuthError(error.code);
                showAlert(errorMessage);
                setLoadingState(false);
            });
    });

    // Controla o visual do botão de login em carregamento
    function setLoadingState(isLoading) {
        if (isLoading) {
            btnLogin.disabled = true;
            btnText.classList.add('d-none');
            btnSpinner.classList.remove('d-none');
        } else {
            btnLogin.disabled = false;
            btnText.classList.remove('d-none');
            btnSpinner.classList.add('d-none');
        }
    }

    // Exibe a barra de alerta de erro
    function showAlert(message) {
        alertMessage.textContent = message;
        loginAlert.classList.remove('d-none');
    }

    // Oculta a barra de alerta
    function hideAlert() {
        loginAlert.classList.add('d-none');
    }

    // Tradutor de códigos de erro padrão do Firebase Auth
    function translateAuthError(code) {
        switch (code) {
            case 'auth/invalid-email':
                return 'O endereço de e-mail informado é inválido.';
            case 'auth/user-disabled':
                return 'Este usuário institucional foi desativado pela coordenação.';
            case 'auth/user-not-found':
                return 'Nenhum usuário cadastrado com este e-mail.';
            case 'auth/wrong-password':
                return 'Senha incorreta. Verifique suas credenciais.';
            case 'auth/invalid-credential':
                return 'Dados de acesso inválidos ou e-mail/senha incorretos.';
            case 'auth/too-many-requests':
                return 'Muitas tentativas malsucedidas. Tente novamente mais tarde.';
            case 'auth/network-request-failed':
                return 'Falha na conexão de rede. Verifique seu sinal de internet.';
            default:
                return 'Ocorreu um erro ao tentar acessar. Código: ' + code;
        }
    }
});