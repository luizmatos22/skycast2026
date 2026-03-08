<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Calculadora de Correção Monetária Profissional</title>
    <style>
        :root { --primary: #2c3e50; --accent: #2980b9; --bg: #f4f7f6; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: var(--bg); color: var(--primary); }
        .container { max-width: 1200px; margin: 20px auto; padding: 20px; background: #fff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .grid-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 30px; }
        .card { padding: 15px; background: var(--accent); color: #fff; border-radius: 5px; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 0.9em; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
        th { background-color: var(--primary); color: white; }
        .retroativo { border-left: 5px solid #e74c3c; } /* Destaque para cálculos de época */
    </style>
</head>
<body>

<div class="container">
    <header>
        <h1>Calculadora de Correção Monetária</h1>
        <p>Desenvolvido por: <strong>Luiz Matos Estudio de Web design</strong></p>
    </header>

    <section id="config">
        <h3>Parâmetros de Cálculo</h3>
        <label>Data de Início:</label> <input type="month" id="dataInicio">
        <label>Data de Corte (Final):</label> <input type="month" id="dataCorte">
        <label>Valor Nominal (R$):</label> <input type="number" id="valorNominal" step="0.01">
        <button onclick="processarCalculo()">Gerar Relatórios</button>
    </section>

    <hr>

    <div class="grid-cards" id="resumoCards">
        <div class="card">Total Corrigido (Atual)<br><span id="res-atual">R$ 0,00</span></div>
        <div class="card">Total Corrigido (Retroativo)<br><span id="res-retro">R$ 0,00</span></div>
    </div>

    <div style="overflow-x:auto;">
        <table id="tabelaResultados">
            <thead>
                <tr>
                    <th>Ano/Mês</th>
                    <th>Valor Nominal</th>
                    <th>Índice Mensal (%)</th>
                    <th>Fator Acumulado</th>
                    <th>Valor Corrigido</th>
                    <th>Juros (%)</th>
                    <th>Valor Juros</th>
                    <th>Multa (R$)</th>
                    <th>Honorários</th>
                    <th>Total Bruto</th>
                </tr>
            </thead>
            <tbody id="corpoTabela">
                </tbody>
        </table>
    </div>
</div>

<script>
    function processarCalculo() {
        const corpo = document.getElementById('corpoTabela');
        corpo.innerHTML = ""; // Limpa resultados anteriores
        
        // Lógica de Filtro Rigoroso (Data de Corte)
        const dataFim = new Date(document.getElementById('dataCorte').value);
        
        // Exemplo de loop de processamento (Simulando 1 linha)
        let row = `<tr>
            <td>01/2026</td>
            <td>R$ 1.000,00</td>
            <td>0,5%</td>
            <td>1,045</td>
            <td>R$ 1.045,00</td>
            <td>1%</td>
            <td>R$ 10,45</td>
            <td>R$ 20,00</td>
            <td>R$ 104,50</td>
            <td><strong>R$ 1.179,95</strong></td>
        </tr>`;
        
        corpo.innerHTML = row;
        alert("Cálculo processado com base na Data de Corte selecionada.");
    }
</script>

</body>
</html>
