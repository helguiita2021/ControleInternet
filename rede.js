let contadorComputadores = 1;

document.addEventListener("DOMContentLoaded", carregarDadosSalvos);

function adicionarComputador() {
    contadorComputadores++;

    const divComputador = document.createElement('div');
    divComputador.classList.add('computador-item');
    divComputador.innerHTML = `
        <label for="mac${contadorComputadores}">MAC do Computador ${contadorComputadores}:</label>
        <input type="text" id="mac${contadorComputadores}" name="mac${contadorComputadores}">
        <label for="usuario${contadorComputadores}">Usuário:</label>
        <input type="text" id="usuario${contadorComputadores}" name="usuario${contadorComputadores}">
    `;

    document.getElementById('computadores-list').appendChild(divComputador);
}

function salvarDadosLocais() {
    const dados = {
        local: document.getElementById('local').value,
        velocidade: document.getElementById('velocidade').value,
        computadores: document.getElementById('computadores').value,
        ssid: document.getElementById('ssid').value,
        senha: document.getElementById('senha').value,
        macs: [],
        usuarios: []
    };

    for (let i = 1; i <= contadorComputadores; i++) {
        const mac = document.getElementById(`mac${i}`)?.value || "";
        const usuario = document.getElementById(`usuario${i}`)?.value || "";
        if (mac && usuario) {
            dados.macs.push(mac);
            dados.usuarios.push(usuario);
        }
    }

    localStorage.setItem("dadosCadastro", JSON.stringify(dados));
}

function carregarDadosSalvos() {
    const dadosSalvos = JSON.parse(localStorage.getItem("dadosCadastro"));
    if (dadosSalvos) {
        document.getElementById('local').value = dadosSalvos.local;
        document.getElementById('velocidade').value = dadosSalvos.velocidade;
        document.getElementById('computadores').value = dadosSalvos.computadores;
        document.getElementById('ssid').value = dadosSalvos.ssid;
        document.getElementById('senha').value = dadosSalvos.senha;

        for (let i = 0; i < dadosSalvos.macs.length; i++) {
            if (i > 0) adicionarComputador();
            document.getElementById(`mac${i + 1}`).value = dadosSalvos.macs[i];
            document.getElementById(`usuario${i + 1}`).value = dadosSalvos.usuarios[i];
        }
    }
}

function gerarTabelaRelatorio() {
    const tabela = document.createElement("table");
    tabela.innerHTML = `
        <tr>
            <th>Local</th>
            <td>${document.getElementById('local').value}</td>
        </tr>
        <tr>
            <th>Velocidade (Mbps)</th>
            <td>${document.getElementById('velocidade').value}</td>
        </tr>
        <tr>
            <th>Computadores</th>
            <td>${document.getElementById('computadores').value}</td>
        </tr>
        <tr>
            <th>SSID</th>
            <td>${document.getElementById('ssid').value}</td>
        </tr>
        <tr>
            <th>Senha</th>
            <td>${document.getElementById('senha').value}</td>
        </tr>
        <tr>
            <th colspan="2">Computadores Cadastrados</th>
        </tr>
    `;
    
    for (let i = 1; i <= contadorComputadores; i++) {
        const mac = document.getElementById(`mac${i}`)?.value || "";
        const usuario = document.getElementById(`usuario${i}`)?.value || "";
        if (mac && usuario) {
            const row = document.createElement("tr");
            row.innerHTML = `<td>MAC: ${mac}</td><td>Usuário: ${usuario}</td>`;
            tabela.appendChild(row);
        }
    }
    
    const relatorioDiv = document.getElementById("relatorio");
    relatorioDiv.innerHTML = "";
    relatorioDiv.appendChild(tabela);
}

function baixarCSV() {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Local,Velocidade (Mbps),Computadores,SSID,Senha\n";
    csvContent += `${document.getElementById('local').value},${document.getElementById('velocidade').value},${document.getElementById('computadores').value},${document.getElementById('ssid').value},${document.getElementById('senha').value}\n`;
    csvContent += "MAC,Usuário\n";
    
    for (let i = 1; i <= contadorComputadores; i++) {
        const mac = document.getElementById(`mac${i}`)?.value || "";
        const usuario = document.getElementById(`usuario${i}`)?.value || "";
        if (mac && usuario) {
            csvContent += `${mac},${usuario}\n`;
        }
    }
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "relatorio_ponto_internet.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
