document.addEventListener('DOMContentLoaded', () => {
    
    // Identifica se estamos na página de detalhes
    const tituloEl = document.getElementById('detalhe-titulo');

    if (tituloEl) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');
        const dados = INFO_CURSOS[id];

        if (dados) {
            // Cabeçalho colorido dinâmico
            const headerSection = document.querySelector('.curso-header');
            // Vamos aplicar um fundo suave com a cor do curso
            headerSection.style.background = `linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(255,255,255,1)), ${dados.tema}`;
            headerSection.style.backgroundSize = "cover"; // Truque visual

            // Preenchimento Básico
            tituloEl.innerText = dados.titulo;
            document.getElementById('detalhe-img').src = dados.imagem;
            document.getElementById('detalhe-resumo').innerText = dados.resumo;
            document.getElementById('detalhe-desc').innerText = dados.descricao;
            document.getElementById('detalhe-mercado').innerText = dados.mercado;

            // Preenchendo a lista "O que vou aprender"
            const listaAprender = document.getElementById('lista-aprender');
            listaAprender.innerHTML = ''; // Limpa
            dados.aprender.forEach(item => {
                // Cria um item de lista com um ícone de "check"
                const li = document.createElement('li');
                li.style.marginBottom = "10px";
                li.innerHTML = `<strong>✓</strong> ${item}`;
                listaAprender.appendChild(li);
            });

            // Colorir as bordas das caixas de info
            document.querySelectorAll('.info-box').forEach(box => {
                box.style.borderLeftColor = dados.corBorda;
            });

            // Equipe
            const containerEquipe = document.getElementById('container-equipe');
            containerEquipe.innerHTML = '';
            dados.equipe.forEach(prof => {
                const div = document.createElement('div');
                div.className = 'membro-equipe';
                div.innerHTML = `
                    <img src="${prof.foto}" class="membro-foto" style="border-color: ${dados.corBorda}">
                    <h4>${prof.nome}</h4>
                    <p style="color: #666; font-size: 0.9rem">${prof.cargo}</p>
                `;
                containerEquipe.appendChild(div);
            });
        }
    }
});