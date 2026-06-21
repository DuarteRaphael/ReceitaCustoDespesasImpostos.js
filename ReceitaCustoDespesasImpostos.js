const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calcular(receita, custo, despesas, impostos) {
    let lucroBruto = receita - custo;
    let margemBruta = (lucroBruto / receita) * 100;

    let lucroLiquido = receita - (custo + despesas + impostos);
    let margemLiquida = (lucroLiquido / receita) * 100;

    console.log("\n=== Resultado ===");
    console.log("Receita: R$ " + receita.toFixed(2));
    console.log("Lucro Bruto: R$ " + lucroBruto.toFixed(2));
    console.log("Margem Bruta: " + margemBruta.toFixed(2) + "%");
    console.log("Lucro Líquido: R$ " + lucroLiquido.toFixed(2));
    console.log("Margem Líquida: " + margemLiquida.toFixed(2) + "%");
}

rl.question("Digite a Receita Total: ", (receita) => {
    rl.question("Digite o Custo dos Produtos: ", (custo) => {
        rl.question("Digite as Despesas Operacionais: ", (despesas) => {
            rl.question("Digite os Impostos e Juros: ", (impostos) => {
                calcular(
                    parseFloat(receita),
                    parseFloat(custo),
                    parseFloat(despesas),
                    parseFloat(impostos)
                );
                rl.close();
            });
        });
    });
});
