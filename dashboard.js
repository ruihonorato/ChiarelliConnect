// CONTROLE DE NAVEGAÇÃO DA SIDEBAR
const menuItems = document.querySelectorAll('.menu-item');
const sections = document.querySelectorAll('.dashboard-section');

menuItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove estado ativo de todos
        menuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');

        // Mostra a seção clicada
        const target = this.getAttribute('data-target');
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === target) {
                section.classList.add('active');
            }
        });
    });
});

// GESTÃO DA CÂMERA FRONTAL (SECRETARIA)
const video = document.getElementById('webcam');
const canvas = document.getElementById('canvas');
const btnIniciarCamera = document.getElementById('btnIniciarCamera');
const btnCapturar = document.getElementById('btnCapturar');
const previewContainer = document.getElementById('previewContainer');
const capturedPhotoPreview = document.getElementById('capturedPhotoPreview');

if (btnIniciarCamera) {
    btnIniciarCamera.addEventListener('click', async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "user" },
                audio: false
            });
            video.srcObject = stream;
            btnCapturar.disabled = false;
            btnIniciarCamera.innerText = "Câmera Ativa";
            btnIniciarCamera.classList.replace('btn-primary', 'btn-success');
        } catch (err) {
            alert("Erro de permissão: Habilite sua câmera para capturar sua assinatura facial.");
        }
    });
}

if (btnCapturar) {
    btnCapturar.addEventListener('click', () => {
        const context = canvas.getContext('2d');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const dataUrl = canvas.toDataURL('image/jpeg');
        capturedPhotoPreview.src = dataUrl;
        previewContainer.classList.remove('d-none');
    });
}

// FORMULÁRIO DE ENVIO DE DOCUMENTOS
const docForm = document.getElementById('docUploadForm');
if (docForm) {
    docForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Arquivos enviados digitalmente para a Secretaria do Colégio Chiarelli!");
    });
}

// CHAT ESCOLAR LOCAL (Salva e mostra mensagens no navegador)
const chatForm = document.getElementById('dashboardChatForm');
const chatInput = document.getElementById('dashboardChatInput');
const chatMessages = document.getElementById('dashboardChatMessages');

function renderizarMensagens() {
    if (!chatMessages) return;
    const salvas = JSON.parse(localStorage.getItem('mensagensChat') || '[]');
    chatMessages.innerHTML = '';
    salvas.forEach(msg => {
        const div = document.createElement('div');
        div.className = "mb-2 p-2 rounded";
        div.style.background = "rgba(255,255,255,0.05)";
        div.innerHTML = `<strong class="text-info" style="font-size:0.85rem;">${msg.autor}</strong>: <span style="font-size:0.9rem;">${msg.texto}</span>`;
        chatMessages.appendChild(div);
    });
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msgTexto = chatInput.value.trim();
        const autor = localStorage.getItem('usuarioAtivo') || 'Estudante';
        
        if (!msgTexto) return;

        const salvas = JSON.parse(localStorage.getItem('mensagensChat') || '[]');
        salvas.push({ autor: autor.split('@')[0], texto: msgTexto });
        localStorage.setItem('mensagensChat', JSON.stringify(salvas));

        chatInput.value = '';
        renderizarMensagens();
    });
    
    // Inicia carregando as mensagens existentes
    renderizarMensagens();
}