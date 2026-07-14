import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

// Configurações do Firebase em produção
// Dica: Se usar bundlers (como Vite), substitua por: apiKey: import.meta.env.VITE_FIREBASE_KEY, etc.
const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto-id",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "seu-sender-id",
  appId: "seu-app-id"
};

// Inicialização dos Serviços
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- ESTADO DA SESSÃO DO USUÁRIO ---
onAuthStateChanged(auth, (user) => {
  const loginSection = document.getElementById('login-section');
  const appSection = document.getElementById('app-content-section');

  if (user) {
    // Usuário autenticado: exibe painel principal e oculta login
    if (loginSection) loginSection.classList.add('hidden');
    if (appSection) appSection.classList.remove('hidden');
    carregarDadosUsuario(user.uid);
  } else {
    // Usuário deslogado: exibe login e oculta conteúdo privado
    if (loginSection) loginSection.classList.remove('hidden');
    if (appSection) appSection.classList.add('hidden');
  }
});

// --- FUNÇÕES DE AUTENTICAÇÃO (Sem alertas de teste) ---
export async function realizarLogin(email, senha) {
  const feedbackErro = document.getElementById('erro-login-mensagem');
  if (feedbackErro) feedbackErro.textContent = ""; // Limpa erros antigos

  try {
    await signInWithEmailAndPassword(auth, email, senha);
  } catch (error) {
    console.error("Erro na tentativa de autenticação:", error.code);
    if (feedbackErro) {
      feedbackErro.textContent = traduzirErroFirebase(error.code);
    }
  }
}

export async function realizarLogout() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Falha ao encerrar sessão:", error);
  }
}

// --- BANCO DE DADOS (Firestore) ---
async function carregarDadosUsuario(uid) {
  try {
    const userDocRef = doc(db, "usuarios", uid);
    const docSnap = await getDoc(userDocRef);

    if (docSnap.exists()) {
      renderizarInterface(docSnap.data());
    } else {
      // Cria um perfil padrão caso seja o primeiro acesso
      const dadosIniciais = { criadoEm: new Date().toISOString(), plano: "gratis" };
      await setDoc(userDocRef, dadosIniciais);
      renderizarInterface(dadosIniciais);
    }
  } catch (error) {
    console.error("Erro ao carregar dados do banco:", error);
  }
}

// --- FUNÇÕES AUXILIARES ---
function renderizarInterface(dados) {
  const statusPlano = document.getElementById('status-plano');
  if (statusPlano && dados.plano) {
    statusPlano.textContent = dados.plano.toUpperCase();
  }
}

function traduzirErroFirebase(codigo) {
  switch (codigo) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return "E-mail ou senha incorretos. Por favor, tente novamente.";
    case 'auth/invalid-email':
      return "O formato do e-mail inserido é inválido.";
    case 'auth/too-many-requests':
      return "Muitas tentativas malsucedidas. Tente novamente mais tarde.";
    default:
      return "Ocorreu um erro inesperado. Tente novamente.";
  }
}