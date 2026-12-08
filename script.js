// equipamentos cadastrados na fábrica
let equipamentos = [
    {
        id: "R-01",
        nome: "Robô Solda Ponto KUKA KR-210",
        setor: "Solda Ponto",
        estado: "Falha",
        temperatura: 94,
        corrente: 48.5,
        ciclos: 142890,
        vibracao: 4.2,
        oee: 61.5,
        descricao: "Célula principal de ponteamento estrutural do chassi — Linha Automotiva A.",
        fabricante: "KUKA Robotics KR 210 R2700",
        carga: "210 kg / Alcance 2.700 mm",
        controlador: "KR C4 Industrial Ethernet",
        protocolo: "OPC-UA / MQTT Broker Planta 01",
        preventiva: "12/10/2026",
        historico: [
            {tipo: "falha", texto: "Alarme E-402: Temperatura do transformador excedeu 90°C.", hora: "Hoje, 19:42"},
            {tipo: "atencao", texto: "Pré-alarme térmico: 82°C detectado durante pico de ciclo.", hora: "Hoje, 18:15"},
            {tipo: "ok", texto: "Calibração de eletrodos concluída sem desvios.", hora: "Ontem, 14:10"}
        ]
    },
    {
        id: "R-02",
        nome: "Robô Solda MIG ABB IRB-2600",
        setor: "Solda MIG",
        estado: "Atenção",
        temperatura: 76,
        corrente: 32,
        ciclos: 98700,
        vibracao: 3.1,
        oee: 85,
        descricao: "Robô utilizado na soldagem MIG.",
        fabricante: "ABB IRB-2600",
        carga: "20 kg",
        controlador: "IRC5",
        protocolo: "MQTT",
        preventiva: "20/11/2026",
        historico: [
            {tipo: "atencao", texto: "Verificar proteção e temperatura do equipamento.", hora: "Hoje, 18:30"}
        ]
    },
    {
        id: "P-04",
        nome: "Prensa Hidráulica Schuler 800T",
        setor: "Estamparia",
        estado: "Falha",
        temperatura: 88,
        corrente: 52,
        ciclos: 65400,
        vibracao: 6.8,
        oee: 54,
        descricao: "Prensa hidráulica da linha de estampagem.",
        fabricante: "Schuler 800T",
        carga: "800 toneladas",
        controlador: "IHM Industrial",
        protocolo: "OPC-UA",
        preventiva: "05/11/2026",
        historico: [
            {tipo: "falha", texto: "Pressão abaixo do esperado no circuito hidráulico.", hora: "Hoje, 19:20"}
        ]
    },
    {
        id: "R-05",
        nome: "Robô Solda Ponto FANUC R-2000iC",
        setor: "Solda Ponto",
        estado: "Ok",
        temperatura: 58,
        corrente: 25,
        ciclos: 120000,
        vibracao: 1.4,
        oee: 94.8,
        descricao: "Robô de solda em funcionamento normal.",
        fabricante: "FANUC R-2000iC",
        carga: "200 kg",
        controlador: "R-30iB",
        protocolo: "Ethernet",
        preventiva: "15/12/2026",
        historico: [
            {tipo: "ok", texto: "Equipamento funcionando normalmente.", hora: "Hoje, 17:30"}
        ]
    },
    {
        id: "PT-02",
        nome: "Cabine Pintura Eletrostática Dürr",
        setor: "Pintura",
        estado: "Ok",
        temperatura: 26,
        corrente: 18,
        ciclos: 45000,
        vibracao: 0.9,
        oee: 91.5,
        descricao: "Cabine de pintura industrial.",
        fabricante: "Dürr",
        carga: "Sistema de pintura",
        controlador: "EcoScreen",
        protocolo: "Ethernet",
        preventiva: "18/12/2026",
        historico: [
            {tipo: "ok", texto: "Sistema de pintura estável.", hora: "Hoje, 16:40"}
        ]
    },
    {
        id: "R-08",
        nome: "Robô Solda MIG Yaskawa Motoman",
        setor: "Solda MIG",
        estado: "Atenção",
        temperatura: 71,
        corrente: 29,
        ciclos: 110000,
        vibracao: 2.7,
        oee: 85.4,
        descricao: "Robô de soldagem MIG.",
        fabricante: "Yaskawa Motoman",
        carga: "180 kg",
        controlador: "YRC1000",
        protocolo: "MQTT",
        preventiva: "22/12/2026",
        historico: [
            {tipo: "atencao", texto: "Verificar redutor do eixo.", hora: "Hoje, 17:15"}
        ]
    }
];

// os exemplos aparecem só quando ainda não existe nada salvo
let ordensIniciais = [
    {
        numero: "OS-2026-089",
        equipamento: "P-04",
        prioridade: "Crítica (Linha Parada)",
        nome: "Marcos Oliveira (Mat. 3104)",
        email: "marcos@metalurgica.com.br",
        telefone: "(49) 99988-7766",
        diagnostico: "Vazamento identificado no bloco distribuidor hidráulico B. Necessária substituição de vedação.",
        data: "Hoje, 19:35"
    }
];

let comunicadosIniciais = [
    {
        titulo: "Redirecionamento Temporário de Lote — Célula R-01 para R-05",
        categoria: "Decisão de Engenharia",
        responsavel: "Eng. Rodrigo Rabenhorst",
        texto: "Devido ao sobreaquecimento do transformador no Robô R-01, o lote #442 de chassis deve ser absorvido pela célula FANUC R-05 até a conclusão da Ordem de Serviço.",
        data: "Hoje, 19:45"
    },
    {
        titulo: "Inspeção Obrigatória de Cortinas de Luz NR-12 (Estamparia)",
        categoria: "Segurança / NR-12",
        responsavel: "Segurança do Trabalho",
        texto: "Antes de rearmar qualquer prensa hidráulica após manutenção corretiva, validar o teste de intertravamento óptico junto ao líder de turno.",
        data: "Hoje, 14:00"
    }
];

// evita que um dado salvo errado impeça o sistema de abrir
function carregarDados(chave, dadosIniciais) {
    try {
        let dados = localStorage.getItem(chave);

        if (dados === null) {
            return dadosIniciais;
        }

        let lista = JSON.parse(dados);
        return Array.isArray(lista) ? lista : dadosIniciais;
    } catch (erro) {
        return dadosIniciais;
    }
}

let ordens = carregarDados("ordens", ordensIniciais);
let comunicados = carregarDados("comunicados", comunicadosIniciais);
let equipamentoAtual = equipamentos[0];
let estadoFiltro = "";
let perfilAtual = "tecnico";
document.body.classList.add("modo-tecnico");

let botoesMenu = document.querySelectorAll("[data-view]");
let telas = document.querySelectorAll(".view");

// troca a tela e atualiza o menu que está selecionado
function mudarTela(nome) {
    telas.forEach(function(tela) {
        tela.classList.remove("ativa");
    });

    let telaEscolhida = document.getElementById(nome);

    if (!telaEscolhida) {
        return;
    }

    telaEscolhida.classList.add("ativa");

    botoesMenu.forEach(function(botao) {
        botao.classList.remove("ativo");

        if (botao.dataset.view === nome) {
            botao.classList.add("ativo");
        }
    });

    if (nome === "detalhe") {
        mostrarDetalhes();
    }

    if (nome === "ordens") {
        mostrarOrdens();
    }

    if (nome === "comunicados") {
        mostrarComunicados();
    }
}

botoesMenu.forEach(function(botao) {
    botao.addEventListener("click", function() {
        mudarTela(botao.dataset.view);
    });
});

// muda a ordem dos cartões conforme o tipo de usuário
function ordenarEquipamentos(lista) {
    let copia = lista.slice();

    if (perfilAtual === "engenheiro") {
        copia.sort(function(a, b) {
            return a.oee - b.oee;
        });
    } else {
        let ordemEstado = {"Falha": 1, "Atenção": 2, "Ok": 3};

        copia.sort(function(a, b) {
            return ordemEstado[a.estado] - ordemEstado[b.estado];
        });
    }

    return copia;
}

// muda a tela conforme o perfil escolhido
function mudarPerfil(perfil) {
    perfilAtual = perfil;

    let tecnico = document.getElementById("perfil-tecnico");
    let engenheiro = document.getElementById("perfil-engenheiro");
    let titulo = document.getElementById("perfil-titulo");
    let texto = document.getElementById("perfil-texto");

    if (perfil === "tecnico") {
        titulo.textContent = "Visão: Técnico de Manutenção (Tablet Chão de Fábrica)";
        texto.textContent = "Falhas em primeiro lugar, alertas em destaque e acesso rápido às ordens de serviço.";

        tecnico.classList.add("selecionado");
        engenheiro.classList.remove("selecionado");

        tecnico.setAttribute("aria-pressed", "true");
        engenheiro.setAttribute("aria-pressed", "false");

        document.body.classList.remove("modo-engenheiro");
        document.body.classList.add("modo-tecnico");
    } else {
        titulo.textContent = "Visão: Engenheiro de Produção (Gestão)";
        texto.textContent = "Indicadores de eficiência em destaque e equipamentos organizados pelo menor OEE.";

        engenheiro.classList.add("selecionado");
        tecnico.classList.remove("selecionado");

        engenheiro.setAttribute("aria-pressed", "true");
        tecnico.setAttribute("aria-pressed", "false");

        document.body.classList.remove("modo-tecnico");
        document.body.classList.add("modo-engenheiro");
    }

    filtrarEquipamentos();
}

document.getElementById("perfil-tecnico").addEventListener("click", function() {
    mudarPerfil("tecnico");
});

document.getElementById("perfil-engenheiro").addEventListener("click", function() {
    mudarPerfil("engenheiro");
});

// cria os cartões dos equipamentos
function mostrarEquipamentos(lista) {
    let grade = document.getElementById("asset-grid");
    let vazio = document.getElementById("empty-assets");

    grade.innerHTML = "";

    if (lista.length === 0) {
        vazio.style.display = "block";
        return;
    }

    vazio.style.display = "none";

    ordenarEquipamentos(lista).forEach(function(equipamento) {
        let cartao = document.createElement("div");
        cartao.className = "cartao-equipamento estado-" + equipamento.estado.toLowerCase();

        let topo = document.createElement("div");
        topo.className = "cartao-topo";

        let codigo = document.createElement("span");
        codigo.className = "codigo";
        codigo.textContent = equipamento.id;

        let estado = document.createElement("span");
        estado.className = "estado";
        estado.textContent = equipamento.estado;
        topo.append(codigo, estado);

        let titulo = document.createElement("h3");
        titulo.textContent = equipamento.nome;

        let setor = document.createElement("p");
        setor.textContent = "Setor: " + equipamento.setor;

        let dados = document.createElement("div");
        dados.className = "dados-cartao";

        let temperatura = document.createElement("div");
        let nomeTemperatura = document.createElement("small");
        nomeTemperatura.textContent = "TEMP.";
        let valorTemperatura = document.createElement("strong");
        valorTemperatura.textContent = equipamento.temperatura + "°C";
        temperatura.append(nomeTemperatura, valorTemperatura);

        let oee = document.createElement("div");
        let nomeOee = document.createElement("small");
        nomeOee.textContent = "OEE";
        let valorOee = document.createElement("strong");
        valorOee.textContent = equipamento.oee + "%";
        oee.append(nomeOee, valorOee);

        let vibracao = document.createElement("div");
        let nomeVibracao = document.createElement("small");
        nomeVibracao.textContent = "VIBRAÇÃO";
        let valorVibracao = document.createElement("strong");
        valorVibracao.textContent = equipamento.vibracao;
        vibracao.append(nomeVibracao, valorVibracao);

        dados.append(temperatura, oee, vibracao);

        let acoes = document.createElement("div");
        acoes.className = "acoes";

        let detalhes = document.createElement("button");
        detalhes.className = "botao-claro";
        detalhes.textContent = "◉ Detalhes";
        detalhes.addEventListener("click", function() {
            selecionarEquipamento(equipamento.id);
            mudarTela("detalhe");
        });

        let abrirOS = document.createElement("button");
        abrirOS.textContent = "🔧 Abrir OS";
        abrirOS.addEventListener("click", function() {
            selecionarEquipamento(equipamento.id);
            mudarTela("ordens");
            document.getElementById("os-asset").value = equipamento.id;
        });

        acoes.append(detalhes, abrirOS);
        cartao.append(topo, titulo, setor, dados, acoes);
        grade.appendChild(cartao);
    });
}

// conta quantos equipamentos estão em cada estado
function atualizarIndicadores() {
    let ok = 0;
    let atencao = 0;
    let falha = 0;

    equipamentos.forEach(function(equipamento) {
        if (equipamento.estado === "Ok") {
            ok++;
        } else if (equipamento.estado === "Atenção") {
            atencao++;
        } else if (equipamento.estado === "Falha") {
            falha++;
        }
    });

    document.getElementById("ok-count").textContent = ok;
    document.getElementById("attention-count").textContent = atencao;
    document.getElementById("failure-count").textContent = falha;
    document.getElementById("menu-alertas").textContent = atencao + falha;
    document.getElementById("menu-ordens").textContent = ordens.length;
}

// junta a busca com os dois filtros
function filtrarEquipamentos() {
    let busca = document.getElementById("search-assets").value.toLowerCase().trim();
    let setor = document.getElementById("sector-filter").value;

    let resultado = equipamentos.filter(function(equipamento) {
        let nome = equipamento.nome.toLowerCase();
        let codigo = equipamento.id.toLowerCase();

        return (nome.includes(busca) || codigo.includes(busca)) &&
            (setor === "" || equipamento.setor === setor) &&
            (estadoFiltro === "" || equipamento.estado === estadoFiltro);
    });

    mostrarEquipamentos(resultado);
}

document.getElementById("search-assets").addEventListener("input", filtrarEquipamentos);
document.getElementById("sector-filter").addEventListener("change", filtrarEquipamentos);

document.querySelectorAll(".filtro").forEach(function(botao) {
    botao.addEventListener("click", function() {
        document.querySelectorAll(".filtro").forEach(function(item) {
            item.classList.remove("ativo");
        });

        this.classList.add("ativo");
        estadoFiltro = this.dataset.status;
        filtrarEquipamentos();
    });
});

// volta todos os filtros para o começo
function limparFiltros() {
    document.getElementById("search-assets").value = "";
    document.getElementById("sector-filter").value = "";
    estadoFiltro = "";

    document.querySelectorAll(".filtro").forEach(function(botao) {
        botao.classList.remove("ativo");

        if (botao.dataset.status === "") {
            botao.classList.add("ativo");
        }
    });

    filtrarEquipamentos();
}

document.getElementById("clear-filters").addEventListener("click", limparFiltros);
document.getElementById("empty-reset").addEventListener("click", limparFiltros);

// procura o equipamento pelo código escolhido
function selecionarEquipamento(id) {
    let encontrado = equipamentos.find(function(equipamento) {
        return equipamento.id === id;
    });

    if (encontrado) {
        equipamentoAtual = encontrado;
        mostrarDetalhes();
    }
}

// coloca os equipamentos nos dois campos de seleção
function preencherEquipamentos() {
    let seletores = [
        document.getElementById("detail-asset-select"),
        document.getElementById("os-asset")
    ];

    seletores.forEach(function(seletor) {
        seletor.innerHTML = "";

        equipamentos.forEach(function(equipamento) {
            let opcao = document.createElement("option");
            opcao.value = equipamento.id;
            opcao.textContent = "[" + equipamento.id + "] " + equipamento.nome;
            seletor.appendChild(opcao);
        });
    });
}

// atualiza os dados da tela de detalhes
function mostrarDetalhes() {
    let equipamento = equipamentoAtual;

    document.getElementById("detail-code").textContent = equipamento.id;
    document.getElementById("detail-status").textContent = equipamento.estado;
    document.getElementById("detail-status").className = "estado estado-" + equipamento.estado.toLowerCase();
    document.getElementById("detail-title").textContent = equipamento.nome;
    document.getElementById("detail-description").textContent = equipamento.descricao;
    document.getElementById("detail-sector").textContent = "Setor: " + equipamento.setor;
    document.getElementById("detail-asset-select").value = equipamento.id;

    let telemetria = document.getElementById("telemetry-grid");
    telemetria.innerHTML = "";

    let dados = [
        ["🌡 TEMPERATURA", equipamento.temperatura + " °C"],
        ["ϟ CORRENTE ELÉTRICA", equipamento.corrente + " A"],
        ["⟳ CICLOS OPERADOS", equipamento.ciclos.toLocaleString("pt-BR")],
        ["〽 VIBRAÇÃO EIXO", equipamento.vibracao + " mm/s"]
    ];

    dados.forEach(function(item) {
        let cartao = document.createElement("div");
        cartao.className = "cartao";

        let nome = document.createElement("p");
        nome.textContent = item[0];
        let valor = document.createElement("h3");
        valor.textContent = item[1];

        cartao.append(nome, valor);
        telemetria.appendChild(cartao);
    });

    // monta as linhas da ficha técnica
    let tabela = document.getElementById("spec-table");
    tabela.innerHTML = "";

    let especificacoes = [
        ["Fabricante / Modelo", equipamento.fabricante],
        ["Carga Útil Máxima", equipamento.carga],
        ["Controlador IHM", equipamento.controlador],
        ["Protocolo IoT", equipamento.protocolo],
        ["Última Preventiva", equipamento.preventiva]
    ];

    especificacoes.forEach(function(item) {
        let linha = document.createElement("tr");
        let nome = document.createElement("td");
        let valor = document.createElement("td");
        nome.textContent = item[0];
        valor.textContent = item[1];
        linha.append(nome, valor);
        tabela.appendChild(linha);
    });

    // mostra o histórico do equipamento selecionado
    let historico = document.getElementById("event-list");
    historico.innerHTML = "";

    equipamento.historico.forEach(function(evento) {
        let cartao = document.createElement("div");
        cartao.className = "evento " + evento.tipo;
        let titulo = document.createElement("strong");
        titulo.textContent = evento.tipo.toUpperCase() + " • " + evento.hora;
        let texto = document.createElement("p");
        texto.textContent = evento.texto;
        cartao.append(titulo, texto);
        historico.appendChild(cartao);
    });
}

document.getElementById("detail-asset-select").addEventListener("change", function() {
    selecionarEquipamento(this.value);
});

document.getElementById("detail-open-os").addEventListener("click", function() {
    mudarTela("ordens");
    document.getElementById("os-asset").value = equipamentoAtual.id;
});

document.getElementById("inspecionar").addEventListener("click", function() {
    selecionarEquipamento("R-01");
    mudarTela("detalhe");
});

document.getElementById("alerta-os").addEventListener("click", function() {
    selecionarEquipamento("R-01");
    mudarTela("ordens");
    document.getElementById("os-asset").value = "R-01";
    document.getElementById("os-priority").value = "Crítica (Linha Parada)";
});

// guarda os campos preenchidos para continuar depois
function salvarRascunho() {
    let dados = {
        equipamento: document.getElementById("os-asset").value,
        prioridade: document.getElementById("os-priority").value,
        nome: document.getElementById("os-requester").value,
        email: document.getElementById("os-email").value,
        telefone: document.getElementById("os-phone").value,
        diagnostico: document.getElementById("os-diagnosis").value
    };

    localStorage.setItem("rascunho", JSON.stringify(dados));
    document.getElementById("form-feedback").textContent = "Rascunho salvo com sucesso!";
}

// preenche o formulário com o último rascunho salvo
function recuperarRascunho() {
    try {
        let rascunho = localStorage.getItem("rascunho");

        if (!rascunho) {
            return;
        }

        let dados = JSON.parse(rascunho);
        document.getElementById("os-asset").value = dados.equipamento || equipamentos[0].id;
        document.getElementById("os-priority").value = dados.prioridade || "";
        document.getElementById("os-requester").value = dados.nome || "";
        document.getElementById("os-email").value = dados.email || "";
        document.getElementById("os-phone").value = dados.telefone || "";
        document.getElementById("os-diagnosis").value = dados.diagnostico || "";
    } catch (erro) {
        localStorage.removeItem("rascunho");
    }
}

document.getElementById("save-draft").addEventListener("click", salvarRascunho);

// limpa o formulário e também apaga o rascunho antigo
 document.getElementById("clear-os").addEventListener("click", function() {
    document.getElementById("os-form").reset();
    localStorage.removeItem("rascunho");
    document.getElementById("form-feedback").textContent = "";
    atualizarValidacao();
});

// confere os campos enquanto eles são preenchidos
function atualizarValidacao() {
    let telefone = document.getElementById("os-phone");
    let diagnostico = document.getElementById("os-diagnosis");
    let email = document.getElementById("os-email");
    let numeros = telefone.value.replace(/\D/g, "");

    if (telefone.value.trim() !== "" && numeros.length < 10) {
        telefone.setCustomValidity("O telefone precisa ter pelo menos 10 números.");
    } else {
        telefone.setCustomValidity("");
    }

    if (diagnostico.value.trim() !== "" && diagnostico.value.trim().length < 15) {
        diagnostico.setCustomValidity("O diagnóstico precisa ter pelo menos 15 caracteres.");
    } else {
        diagnostico.setCustomValidity("");
    }

    if (email.value.trim() !== "" && email.validity.typeMismatch) {
        email.setCustomValidity("Digite um e-mail válido.");
    } else {
        email.setCustomValidity("");
    }
}

document.getElementById("os-phone").addEventListener("input", atualizarValidacao);
document.getElementById("os-diagnosis").addEventListener("input", atualizarValidacao);
document.getElementById("os-email").addEventListener("input", atualizarValidacao);

// confere tudo antes de criar a ordem
function validarOS() {
    let formulario = document.getElementById("os-form");
    atualizarValidacao();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return false;
    }

    return true;
}

// cria a ordem e salva no navegador
 document.getElementById("os-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validarOS()) {
        return;
    }

    let agora = new Date();
    let novaOrdem = {
        numero: "OS-" + agora.getFullYear() + "-" + String(Date.now()).slice(-6),
        equipamento: document.getElementById("os-asset").value,
        prioridade: document.getElementById("os-priority").value,
        nome: document.getElementById("os-requester").value.trim(),
        email: document.getElementById("os-email").value.trim(),
        telefone: document.getElementById("os-phone").value.trim(),
        diagnostico: document.getElementById("os-diagnosis").value.trim(),
        data: agora.toLocaleString("pt-BR")
    };

    ordens.push(novaOrdem);
    localStorage.setItem("ordens", JSON.stringify(ordens));
    localStorage.removeItem("rascunho");

    this.reset();
    atualizarValidacao();
    document.getElementById("form-feedback").textContent = "Ordem de serviço emitida com sucesso!";

    mostrarOrdens();
    atualizarIndicadores();
});

// mostra as ordens que já foram abertas
function mostrarOrdens() {
    let lista = document.getElementById("os-list");
    lista.innerHTML = "";

    document.getElementById("os-count").textContent = ordens.length + " ativa(s)";

    ordens.forEach(function(ordem) {
        let cartao = document.createElement("div");
        cartao.className = "cartao-ordem";

        let numero = document.createElement("strong");
        numero.textContent = ordem.numero;

        let prioridade = document.createElement("span");
        prioridade.className = "prioridade";
        prioridade.textContent = ordem.prioridade;

        let equipamento = equipamentos.find(function(item) {
            return item.id === ordem.equipamento;
        });

        let titulo = document.createElement("h4");
        titulo.textContent = "[" + ordem.equipamento + "] " +
            (equipamento ? equipamento.nome : "Equipamento não encontrado");

        let diagnostico = document.createElement("p");
        diagnostico.textContent = ordem.diagnostico;

        let solicitante = document.createElement("p");
        solicitante.textContent = "Solicitante: " + ordem.nome;

        let data = document.createElement("p");
        data.textContent = ordem.data || "";

        cartao.append(numero, prioridade, titulo, diagnostico, solicitante, data);
        lista.appendChild(cartao);
    });

    if (ordens.length === 0) {
        lista.textContent = "Nenhuma ordem de serviço emitida.";
    }
}

// publica um aviso no mural da fábrica
 document.getElementById("notice-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (!this.checkValidity()) {
        this.reportValidity();
        return;
    }

    let novoComunicado = {
        titulo: document.getElementById("notice-title").value.trim(),
        categoria: document.getElementById("notice-category").value,
        responsavel: document.getElementById("notice-author").value.trim(),
        texto: document.getElementById("notice-body").value.trim(),
        data: new Date().toLocaleString("pt-BR")
    };

    comunicados.push(novoComunicado);
    localStorage.setItem("comunicados", JSON.stringify(comunicados));
    this.reset();

    document.getElementById("notice-feedback").textContent = "Comunicado publicado com sucesso!";
    mostrarComunicados();
});

// atualiza a lista de comunicados na tela
function mostrarComunicados() {
    let lista = document.getElementById("notice-list");
    lista.innerHTML = "";

    comunicados.forEach(function(comunicado) {
        let cartao = document.createElement("div");
        cartao.className = "cartao-comunicado";

        let categoria = document.createElement("span");
        categoria.className = "categoria";
        categoria.textContent = comunicado.categoria;

        let titulo = document.createElement("h3");
        titulo.textContent = comunicado.titulo;

        let texto = document.createElement("p");
        texto.textContent = comunicado.texto;

        let responsavel = document.createElement("small");
        responsavel.textContent = "◉ Publicado por: " + comunicado.responsavel;

        let data = document.createElement("small");
        data.textContent = comunicado.data;

        cartao.append(categoria, data, titulo, texto, responsavel);
        lista.appendChild(cartao);
    });

    if (comunicados.length === 0) {
        lista.textContent = "Nenhum comunicado publicado.";
    }
}

// atualiza o horário que aparece no topo
function atualizarRelogio() {
    let agora = new Date();
    let hora = String(agora.getHours()).padStart(2, "0");
    let minuto = String(agora.getMinutes()).padStart(2, "0");

    document.getElementById("relogio").textContent = "Turno 02 • " + hora + ":" + minuto;
}

// carrega as informações quando a página abre
preencherEquipamentos();
recuperarRascunho();
atualizarIndicadores();
mostrarEquipamentos(equipamentos);
mostrarDetalhes();
mostrarOrdens();
mostrarComunicados();
atualizarRelogio();
setInterval(atualizarRelogio, 60000);
mudarTela("monitoramento");