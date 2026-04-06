const catalogoDoramas = [
    {
        titulo: "Pousando no Amor",
        genero: "Romance",
        ano: 2019,
        capa:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Dnmn_E6rgRCqJykhmw6qqLpirPLmN_KqiA&s"
    },
     {
        titulo: "Vincenzo",
        genero: "Crime/Comédia",
        ano: 2021,
        capa:"https://lh7-rt.googleusercontent.com/docsz/AD_4nXeoCxVCN6bnH5ADb12pHVrkoTmyS1MmhiskrqHTV4m1wsxmOkUVmMuc-sfvQS4IxsnOicgxUWrVN_BVJbe59L2PwaILp9_IqgA41BHcEA-cm_vmYdAOiWrQZ9-ysXQLYKYkIwQd1K73_OjgoY3-tmA?key=S_TI5tpNPznjXhroGXhZf5BF"
    },
     {
        titulo: "Beleza Verdadeira",
        genero: "Romance",
        ano: 2020,
        capa:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK9MJgI55kVUQT9VhSjT6Y1D9v3P4-yiBYtg&s"
    },
    {
        titulo: "Desgraça ao seu dispor",
        genero: "Romance",
        ano: 2021,
        capa:"https://br.web.img3.acsta.net/c_310_420/pictures/23/07/10/17/20/4666781.jpg"
    }
]

//Peguei o elemento do Front End
const container = document.getElementById ('container-doramas');

function rederizarDorama(lista){
let htmlContent = "";

    catalogoDoramas.forEach(dorama => {
        // Criando a estrutura de cada card acessando as propriedades do objeto
        htmlContent += `
            <div class="card-dorama">
                <img src="${dorama.capa}" alt="${dorama.titulo}" style="width:100%; border-radius:4px;">
                <h3>${dorama.titulo}</h3>
                <p>Ano: ${dorama.ano}</p>
                <span class="tag-genero">${dorama.genero}</span>
            </div>
        `;
    });

    container.innerHTML = htmlContent;
}

function buscarPorNome(termo){
    const encontrado = catalogoDoramas.find(
        item => item.titulo.toLocaleLowerCase().includes.
        (termo.toLocaleLowerCase())
    )
}

function atualizarLista() {
    const termo = inputBusca.value;
    const genero = filtroGenero.value;
    const ano = filtroAno.value;
    const criterio = ordenar.value;

    // Filtra
    let resultado = filtrarDoramas(termo, genero, ano);

    // Ordena
    resultado = ordenarDoramas(resultado, criterio);

    // Atualiza o texto de resultados
    const total = resultado.length;
    const textoFiltros = [
        termo ? `"${termo}"` : "",
        genero,
        ano ? `ano ${ano}` : "",
        criterio
    ].filter(Boolean).join(" | ");

    resultadoInfo.textContent = textoFiltros
        ? `${total} resultado(s): ${textoFiltros}`
        : `Todos os Doramas (${total})`;

    // Renderiza
    renderizar(resultado);

    // FIND: mostra no console o primeiro match
    if (termo.length >= 2) {
        const findResult = buscarPorNome(termo);
        console.log("=== FIND ===", findResult);
    }
}

rederizarDorama(catalogoDoramas);

inputBusca.addEventListener("input", atualizarLista)
filtroGenero.addEventListener("change",atualizarLista)
filtroAno.addEventListener("change",atualizarLista)
ordenar.addEventListener("change",atualizarLista)