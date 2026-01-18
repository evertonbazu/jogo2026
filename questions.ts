
import { Question } from './types';
import { SUPORTE_1_ROUPAS_HTML, SUPORTE_2_CARDAPIO_HTML, SUPORTE_3_TRIANGULO_HTML, SUPORTE_4_QUADRILATERO_HTML, SUPORTE_5_CUBINHOS_HTML, SUPORTE_6_CINEMA_HTML } from './constants';

export const questions: Question[] = [
    // --- Questões Objetivas de Matemática ---
    {
        question: 'Usando o Suporte 1, qual o número total de maneiras diferentes que Sandra pode se vestir combinando uma blusa, uma calça e um óculos de sol?',
        options: ['10 combinações', '16 combinações', '32 combinações', '8 combinações'],
        answer: '32 combinações',
        visual: SUPORTE_1_ROUPAS_HTML,
        visualName: 'Ver Suporte 1: Roupas',
        hints: ['Lembre-se da "Regra de Ouro": multiplique a quantidade de opções em cada grupo.', 'Conte com atenção quantos grupos de peças (blusa, calça, óculos) existem e a quantidade de itens em cada um.'],
        feedbacks: {
            '10 combinações': 'Incorreto. Para encontrar as combinações, você deve multiplicar o número de opções de cada tipo de peça, não somar (4+4+2).',
            '16 combinações': 'Incorreto. Você multiplicou apenas as blusas pelas calças, mas se esqueceu de incluir os óculos de sol.',
            '32 combinações': 'Correto. O princípio multiplicativo exige a multiplicação: 4 blusas x 4 calças x 2 óculos = 32 combinações.',
            '8 combinações': 'Incorreto. Você multiplicou apenas as calças pelos óculos de sol, esquecendo das blusas.'
        }
    },
    {
        question: 'Usando o Suporte 2, se você escolher exatamente um salgado, uma bebida e uma guloseima, quantas combinações de lanche diferentes podem ser formadas?',
        options: ['10 combinações', '36 combinações', '12 combinações', '9 combinações'],
        answer: '36 combinações',
        visual: SUPORTE_2_CARDAPIO_HTML,
        visualName: 'Ver Suporte 2: Cardápio',
        hints: ['Identifique a quantidade de opções em cada uma das três colunas do cardápio.', 'Use o Princípio Multiplicativo: Salgados x Bebidas x Guloseimas.'],
        feedbacks: {
            '10 combinações': 'Incorreto. A matemática de combinação usa a multiplicação e não a soma dos itens (3+4+3).',
            '36 combinações': 'Correto. Há 3 salgados, 4 bebidas e 3 guloseimas. Multiplicando: 3 x 4 x 3 = 36 combinações.',
            '12 combinações': 'Incorreto. Você multiplicou apenas o salgado pela bebida, mas se esqueceu da guloseima.',
            '9 combinações': 'Incorreto. Verifique se você multiplicou corretamente o número de salgados (3), de bebidas (4) e de guloseimas (3).'
        }
    },
    {
        question: 'No Suporte 1, Sandra percebeu que a blusa laranja e a calça preta estavam estragadas. Quantas opções de blusas e calças restaram para a combinação? (Não considere os óculos neste momento).',
        options: ['6 combinações', '16 combinações', '8 combinações', '9 combinações'],
        answer: '9 combinações',
        visual: SUPORTE_1_ROUPAS_HTML,
        visualName: 'Ver Suporte 1: Roupas',
        hints: ['Diminua 1 blusa e 1 calça do total antes de começar a multiplicação.', 'A "Atenção aos Detalhes" diz para diminuir a opção indisponível da contagem.'],
        feedbacks: {
            '6 combinações': 'Incorreto. Para saber as combinações, a regra é multiplicar as opções (3 blusas e 3 calças), não somá-las.',
            '16 combinações': 'Incorreto. Lembre-se de descontar as opções que não podem mais ser usadas antes de multiplicar.',
            '8 combinações': 'Incorreto. Esse seria o total de peças disponíveis (4+4), mas a questão pede o número de combinações.',
            '9 combinações': 'Correto. Das 4 blusas, sobrou 3. Das 4 calças, sobrou 3. Multiplicando: 3 x 3 = 9.'
        }
    },
    {
        question: 'Ana foi à lanchonete (veja o Suporte 2), mas a coxinha, o refrigerante e o chiclete acabaram. Quantas combinações diferentes de lanche (salgado, bebida e guloseima) Ana pode fazer agora?',
        options: ['7 combinações', '12 combinações', '36 combinações', '18 combinações'],
        answer: '12 combinações',
        visual: SUPORTE_2_CARDAPIO_HTML,
        visualName: 'Ver Suporte 2: Cardápio',
        hints: ['Calcule quantos salgados, quantas bebidas e quantas guloseimas restaram depois do que acabou.', 'Lembre-se de que se a coxinha, o refrigerante e o chiclete acabaram, cada grupo perdeu apenas 1 item.'],
        feedbacks: {
            '7 combinações': 'Incorreto. Você somou as quantidades restantes (2+3+2) em vez de multiplicar.',
            '12 combinações': 'Correto. Salgados (3-1=2), Bebidas (4-1=3), Guloseimas (3-1=2). Combinação: 2 x 3 x 2 = 12.',
            '36 combinações': 'Incorreto. Este era o total de combinações antes de qualquer item acabar.',
            '18 combinações': 'Incorreto. Verifique novamente a quantidade de itens que restaram em cada categoria antes de multiplicar.'
        }
    },
    {
        question: 'Para calcular o número de combinações de roupas, a Regra de Ouro da Análise Combinatória sugere:',
        options: ['Somar a quantidade total de peças disponíveis na mala de viagem.', 'Subtrair as peças estragadas e depois somar as peças restantes.', 'Multiplicar a quantidade de opções que existe em cada grupo ou categoria.', 'Contar quantas opções sobram no grupo que possui a maior quantidade de itens.'],
        answer: 'Multiplicar a quantidade de opções que existe em cada grupo ou categoria.',
        hints: ['A "Regra de Ouro" fala claramente sobre o que fazer com os grupos de opções.', 'O cálculo sempre envolve uma multiplicação entre as diferentes categorias.'],
        feedbacks: {
            'Somar a quantidade total de peças disponíveis na mala de viagem.': 'Incorreto. A soma indica o número de peças, não o número de combinações de looks.',
            'Subtrair as peças estragadas e depois somar as peças restantes.': 'Incorreto. A subtração é feita, mas a combinação final é por multiplicação.',
            'Multiplicar a quantidade de opções que existe em cada grupo ou categoria.': 'Correto. O Princípio Multiplicativo, ou Regra de Ouro, é a multiplicação das opções.',
            'Contar quantas opções sobram no grupo que possui a maior quantidade de itens.': 'Incorreto. Isso seria útil para probabilidade (chance), mas não para combinações.'
        }
    },
     {
        question: 'Rachel colocou na mala as 4 blusas, 4 calças e 2 óculos do Suporte 1. Qual tipo de item tem a MENOR chance de ser retirado da mala sem que ela olhe?',
        options: ['Blusa', 'Calça', 'Óculos', 'Qualquer um, a chance é igual.'],
        answer: 'Óculos',
        visual: SUPORTE_1_ROUPAS_HTML,
        visualName: 'Ver Suporte 1: Roupas',
        hints: ['A menor chance está sempre ligada ao grupo que aparece em menor número.', 'Conte a quantidade de cada peça para saber qual é o número menor.'],
        feedbacks: {
            'Blusa': 'Incorreto. Há 4 blusas, que é a maior quantidade junto com as calças.',
            'Calça': 'Incorreto. Há 4 calças, que é a maior quantidade junto com as blusas.',
            'Óculos': 'Correto. O item que tem menor quantidade (2 óculos) tem a menor chance de ser escolhido.',
            'Qualquer um, a chance é igual.': 'Incorreto. As quantidades de itens são diferentes (4, 4 e 2), então as chances não são iguais.'
        }
    },
    {
        question: 'Em um pote há 5 borrachas azuis, 2 borrachas verdes e 8 borrachas vermelhas. Se você pegar uma borracha sem olhar, qual é o grupo com a menor chance de ser escolhido?',
        options: ['Borrachas azuis', 'Borrachas vermelhas', 'Borrachas verdes', 'Borrachas amarelas'],
        answer: 'Borrachas verdes',
        hints: ['Para achar a menor chance, procure o grupo que tem o menor número de itens.', 'A probabilidade é a sorte ligada à quantidade: o grupo menor sempre tem a menor chance.'],
        feedbacks: {
            'Borrachas azuis': 'Incorreto. O número 5 é maior que o número de borrachas verdes.',
            'Borrachas vermelhas': 'Incorreto. O número 8 representa a maior chance, não a menor.',
            'Borrachas verdes': 'Correto. Há apenas 2 borrachas verdes, sendo a menor quantidade, o que representa a menor chance.',
            'Borrachas amarelas': 'Incorreto. Borrachas amarelas nem sequer estão no pote, a chance é zero.'
        }
    },
     {
        question: 'Qual é o nome do ângulo que é mais "aberto" que o ângulo reto, mas não chega a ser uma linha reta?',
        options: ['Ângulo Agudo', 'Ângulo Raso', 'Ângulo Reto', 'Ângulo Obtuso'],
        answer: 'Ângulo Obtuso',
        hints: ['Lembre-se que ele é descrito como um ângulo "bem aberto".', 'Pense na medida: ele tem que ser maior que 90°, mas menor que 180°.'],
        feedbacks: {
            'Ângulo Agudo': 'Incorreto. O ângulo agudo é mais "fechado" que o reto, ou seja, tem menos que 90°.',
            'Ângulo Raso': 'Incorreto. O ângulo raso é uma linha reta e mede exatamente 180°.',
            'Ângulo Reto': 'Incorreto. O ângulo reto mede exatamente 90°, como o canto de uma folha.',
            'Ângulo Obtuso': 'Correto. O ângulo obtuso é bem aberto, medindo mais de 90° e menos de 180°.'
        }
    },
    {
        question: 'Se um ângulo mede exatamente 90 graus, ele é chamado de:',
        options: ['Obtuso', 'Agudo', 'Raso', 'Reto'],
        answer: 'Reto',
        hints: ['O ângulo reto é aquele que possui um pequeno quadrado no seu vértice.', 'Ele é comparado ao canto de uma folha de papel.'],
        feedbacks: {
            'Obtuso': 'Incorreto. O obtuso é maior que 90 graus.',
            'Agudo': 'Incorreto. O agudo é menor que 90 graus.',
            'Raso': 'Incorreto. O raso forma uma linha reta e mede 180 graus.',
            'Reto': 'Correto. O ângulo reto mede exatamente 90 graus e se parece com um esquadro.'
        }
    },
    {
        question: 'Observando o Suporte 3, onde os ângulos B e C medem 70° cada, como podemos classificar o ângulo que está no vértice A (marcado com ?)?',
        options: ['Reto', 'Obtuso', 'Agudo', 'Raso'],
        answer: 'Agudo',
        visual: SUPORTE_3_TRIANGULO_HTML,
        visualName: 'Ver Suporte 3: Triângulo',
        hints: ['Lembre-se que a soma dos ângulos de qualquer triângulo é sempre 180°.', 'Calcule: 70° + 70°. Depois, subtraia este resultado de 180°. Se o resultado for menor que 90°, ele é agudo.'],
        feedbacks: {
            'Reto': 'Incorreto. A soma dos ângulos internos de um triângulo é 180º. Se A fosse 90°, a soma seria maior que 180° (70+70+90 = 230).',
            'Obtuso': 'Incorreto. Para A ser obtuso, ele teria que ser maior que 90°, o que não acontece, pois 70+70 = 140, e 180-140 = 40°.',
            'Agudo': 'Correto. O ângulo A mede 40° (180° - 140°), e 40° é menor que 90°, classificando-o como agudo.',
            'Raso': 'Incorreto. O ângulo raso é de 180º, e A é muito menor que isso.'
        }
    },
    {
        question: 'Se um triângulo possui todos os seus três ângulos internos menores que 90 graus (agudos), ele é classificado como:',
        options: ['Triângulo Obtusângulo', 'Triângulo Retângulo', 'Triângulo Acutângulo', 'Triângulo Raso'],
        answer: 'Triângulo Acutângulo',
        hints: ['A palavra acutângulo lembra a palavra agudo.', 'Pense na regra: se todos são pontudos (agudos), o nome se relaciona a isso.'],
        feedbacks: {
            'Triângulo Obtusângulo': 'Incorreto. O obtusângulo possui um ângulo maior que 90 graus.',
            'Triângulo Retângulo': 'Incorreto. O retângulo possui um ângulo que mede 90 graus.',
            'Triângulo Acutângulo': 'Correto. Um triângulo onde todos os ângulos são agudos é chamado acutângulo.',
            'Triângulo Raso': 'Incorreto. Não existe triângulo raso, pois a soma dos ângulos seria 180 graus.'
        }
    },
    {
        question: 'Analisando o Suporte 3, e sabendo que o ângulo A mede 40º, qual é a classificação correta desse triângulo quanto aos seus ângulos?',
        options: ['Triângulo Retângulo', 'Triângulo Obtusângulo', 'Triângulo Acutângulo', 'Quadrilátero'],
        answer: 'Triângulo Acutângulo',
        visual: SUPORTE_3_TRIANGULO_HTML,
        visualName: 'Ver Suporte 3: Triângulo',
        hints: ['Verifique a medida dos três ângulos: 70°, 70º e 40°. Todos são menores que 90°?', 'Um triângulo é acutângulo quando todos os três ângulos são pontudos.'],
        feedbacks: {
            'Triângulo Retângulo': 'Incorreto. O triângulo retângulo precisa de um ângulo de 90°, o que não é o caso.',
            'Triângulo Obtusângulo': 'Incorreto. O triângulo obtusângulo precisa de um ângulo maior que 90°.',
            'Triângulo Acutângulo': 'Correto. Todos os ângulos são menores que 90° (70°, 70° e 40°), portanto, ele é acutângulo.',
            'Quadrilátero': 'Incorreto. A figura tem apenas 3 lados e 3 ângulos, não é um quadrilátero.'
        }
    },
    {
        question: 'Qual tipo de triângulo parece um esquadro, pois possui um ângulo interno que mede exatamente 90 graus?',
        options: ['Triângulo Acutângulo', 'Triângulo Retângulo', 'Triângulo Obtusângulo', 'Triângulo de 180 graus'],
        answer: 'Triângulo Retângulo',
        hints: ['O nome se relaciona com o tipo de ângulo que ele tem: o ângulo de 90 graus.', 'Ângulos que medem 90º são chamados de ângulos retos.'],
        feedbacks: {
            'Triângulo Acutângulo': 'Incorreto. O acutângulo tem todos os ângulos agudos (menores que 90°).',
            'Triângulo Retângulo': 'Correto. O triângulo retângulo possui um ângulo reto (90°).',
            'Triângulo Obtusângulo': 'Incorreto. O obtusângulo tem um ângulo bem aberto (maior que 90°).',
            'Triângulo de 180 graus': 'Incorreto. Todos os triângulos têm soma interna de 180 graus.'
        }
    },
     {
        question: 'Qual é a soma total dos ângulos internos de qualquer quadrilátero (uma figura com 4 lados)?',
        options: ['90 graus', '180 graus', '360 graus', '270 graus'],
        answer: '360 graus',
        hints: ['O valor é o dobro da soma dos ângulos internos de um triângulo.', 'O valor total é 360 graus, um círculo completo.'],
        feedbacks: {
            '90 graus': 'Incorreto. 90 graus é a medida de um único ângulo reto.',
            '180 graus': 'Incorreto. 180 graus é a soma dos ângulos internos de um triângulo.',
            '360 graus': 'Correto. A soma dos 4 ângulos internos de um quadrilátero é sempre 360 graus.',
            '270 graus': 'Incorreto. Lembre-se da regra do "Desafio do Ângulo Desconhecido".'
        }
    },
    {
        question: 'Observando o Suporte 4, que possui os ângulos 100°, 85º e 80°, qual é a medida do ângulo desconhecido (?)?',
        options: ['85 graus', '95 graus', '360 graus', '265 graus'],
        answer: '95 graus',
        visual: SUPORTE_4_QUADRILATERO_HTML,
        visualName: 'Ver Suporte 4: Quadrilátero',
        hints: ['Primeiro, some os três ângulos que você já conhece.', 'Depois, subtraia o resultado dessa soma do valor total, que é 360 graus.'],
        feedbacks: {
            '85 graus': 'Incorreto. Você apenas repetiu um dos ângulos já conhecidos.',
            '95 graus': 'Correto. A soma é 100+85+80 = 265. O total é 360. Então, 360 - 265 = 95 graus.',
            '360 graus': 'Incorreto. 360 graus é a soma de todos os ângulos, não apenas do desconhecido.',
            '265 graus': 'Incorreto. 265 graus é a soma dos três ângulos que já são conhecidos.'
        }
    },
    {
        question: 'Para calcular o volume de uma figura formada por cubinhos empilhados, o que é preciso fazer?',
        options: ['Somar apenas os cubinhos que estão visíveis na parte da frente do sólido.', 'Multiplicar a Base pela Altura do sólido.', 'Multiplicar o comprimento, a largura e a altura do sólido.', 'Somar todos os lados do sólido para ver o contorno total.'],
        answer: 'Multiplicar o comprimento, a largura e a altura do sólido.',
        hints: ['Volume é o espaço interno e exige três medidas para ser calculado.', 'Pense em quantos cubinhos cabem na figura total.'],
        feedbacks: {
            'Somar apenas os cubinhos que estão visíveis na parte da frente do sólido.': 'Incorreto. O volume precisa contar todos os cubinhos, mesmo os que estão escondidos.',
            'Multiplicar a Base pela Altura do sólido.': 'Incorreto. Multiplicar base pela altura geralmente calcula a área, não o volume.',
            'Multiplicar o comprimento, a largura e a altura do sólido.': 'Correto. O volume é encontrado multiplicando as três dimensões: Comprimento x Largura x Altura.',
            'Somar todos os lados do sólido para ver o contorno total.': 'Incorreto. A soma dos lados calcula o perímetro, não o volume.'
        }
    },
    {
        question: 'Com base no Suporte 5, que tem 3 cubinhos de largura, 3 cubinhos de profundidade e 3 cubinhos de altura, qual é o volume total da figura?',
        options: ['9 cubinhos', '27 cubinhos', '6 cubinhos', '18 cubinhos'],
        answer: '27 cubinhos',
        visual: SUPORTE_5_CUBINHOS_HTML,
        visualName: 'Ver Suporte 5: Cubinhos',
        hints: ['Multiplique as três dimensões dadas: Comprimento x Largura x Altura.', 'Conte o número de cubinhos que cabem na camada de baixo e depois multiplique pelo número de camadas.'],
        feedbacks: {
            '9 cubinhos': 'Incorreto. 9 seria o resultado se a altura fosse apenas 1 ou se você multiplicasse apenas duas dimensões.',
            '27 cubinhos': 'Correto. Volume é 3 x 3 x 3 = 27 cubinhos.',
            '6 cubinhos': 'Incorreto. Você pode ter somado as dimensões em vez de multiplicar.',
            '18 cubinhos': 'Incorreto. Verifique novamente a multiplicação das três dimensões.'
        }
    },
    {
        question: 'Qual conceito de medida representa a superfície, ou o espaço de dentro, de uma figura retangular (como o chão de uma sala)?',
        options: ['Volume', 'Perímetro', 'Área', 'Comprimento'],
        answer: 'Área',
        hints: ['Para calcular essa medida em retângulos, você multiplica a Base pela Altura.', 'Imagine que você está pintando a parte de dentro da tela.'],
        feedbacks: {
            'Volume': 'Incorreto. Volume mede o espaço em 3D (Comprimento x Largura x Altura).',
            'Perímetro': 'Incorreto. Perímetro mede o contorno ou a volta da figura.',
            'Área': 'Correto. A Área é o espaço de dentro da figura, a superfície.',
            'Comprimento': 'Incorreto. Comprimento é apenas uma das dimensões da figura.'
        }
    },
    {
        question: 'Se um arquiteto precisa colocar uma fita decorativa em volta de um projeto retangular, qual medida ele deve calcular?',
        options: ['A Área', 'O Volume', 'O Perímetro', 'A Base e a Altura'],
        answer: 'O Perímetro',
        hints: ['Essa medida é descrita como "O Contorno" da figura.', 'Lembre-se de que a conta a ser feita é "Lado + Lado + Lado + Lado".'],
        feedbacks: {
            'A Área': 'Incorreto. A área mede o espaço interno, a superfície.',
            'O Volume': 'Incorreto. O volume só se aplica a figuras 3D.',
            'O Perímetro': 'Correto. O Perímetro é a soma de todos os lados do contorno.',
            'A Base e a Altura': 'Incorreto. Essas são as dimensões, mas não o total do contorno.'
        }
    },
    {
        question: 'Com base no Suporte 6, que tem 15m de largura e 9m de altura, qual é a área total da tela do cinema?',
        options: ['24 metros quadrados', '48 metros quadrados', '135 metros quadrados', '135 metros'],
        answer: '135 metros quadrados',
        visual: SUPORTE_6_CINEMA_HTML,
        visualName: 'Ver Suporte 6: Cinema',
        hints: ['Use a fórmula: Área = Largura x Altura.', 'Multiplique 15 por 9 para encontrar a superfície total.'],
        feedbacks: {
            '24 metros quadrados': 'Incorreto. Você somou as dimensões (15 + 9), mas a área exige multiplicação.',
            '48 metros quadrados': 'Incorreto. 48 metros seria o perímetro da tela (contorno).',
            '135 metros quadrados': 'Correto. A Área é a multiplicação da Base pela Altura: 15m x 9m = 135 m².',
            '135 metros': 'Incorreto. O valor está correto, mas a unidade de medida para a área deve ser ao quadrado (m²).'
        }
    },
    {
        question: 'Qual o perímetro da tela de cinema mostrada no Suporte 6 (15m de largura e 9m de altura)?',
        options: ['135 metros', '24 metros', '48 metros', '50 metros'],
        answer: '48 metros',
        visual: SUPORTE_6_CINEMA_HTML,
        visualName: 'Ver Suporte 6: Cinema',
        hints: ['Lembre-se que um retângulo tem dois lados iguais (15m) e outros dois lados iguais (9m).', 'Use a fórmula do contorno: Lado + Lado + Lado + Lado.'],
        feedbacks: {
            '135 metros': 'Incorreto. 135 é a área, você precisa somar todos os lados.',
            '24 metros': 'Incorreto. Você somou apenas a largura e a altura, mas o retângulo tem 4 lados.',
            '48 metros': 'Correto. Perímetro = 15 + 15 + 9 + 9 = 48 metros.',
            '50 metros': 'Incorreto. Verifique a soma dos quatro lados.'
        }
    },
    // --- Dissertativas Convertidas ---
    {
        question: 'Usando o Suporte 1, calcule de quantas maneiras diferentes Sandra pode se vestir combinando apenas blusa e calça (desconsidere os óculos). Qual é o resultado?',
        type: 'input',
        visual: SUPORTE_1_ROUPAS_HTML,
        visualName: 'Ver Suporte 1: Roupas',
        answer: '16',
        hints: ['Lembre-se de multiplicar o número de opções de blusas pelo número de opções de calças.', 'A "Regra de Ouro" orienta a multiplicar as quantidades de cada grupo de itens.']
    },
    {
        question: 'Com base no Suporte 3, onde os ângulos B e C medem 70° cada, calcule e digite a medida do ângulo A (marcado com ?).',
        type: 'input',
        visual: SUPORTE_3_TRIANGULO_HTML,
        visualName: 'Ver Suporte 3: Triângulo',
        answer: '40',
        hints: ['A soma dos ângulos internos de um triângulo é sempre 180 graus.', 'Some 70 + 70 e subtraia o resultado de 180.']
    },
    {
        question: 'Um arquiteto projeta um quarto com 7m de comprimento e 4m de largura. Ele precisa comprar rodapé (contorno) e piso (espaço interno). Qual o valor do PERÍMETRO em metros?',
        type: 'input',
        answer: '22',
        hints: ['Lembre-se que o rodapé é o contorno (Perímetro: soma).', 'Some todos os quatro lados: 7 + 7 + 4 + 4.']
    },
    {
        question: 'Um arquiteto projeta um quarto com 7m de comprimento e 4m de largura. Ele precisa comprar rodapé (contorno) e piso (espaço interno). Qual o valor da ÁREA em metros quadrados?',
        type: 'input',
        answer: '28',
        hints: ['O piso é o espaço interno (Área: multiplicação).', 'Multiplique o comprimento pela largura: 7 x 4.']
    },
    {
        question: 'Se você tem uma caixa com volume de 60 cubinhos, dê um exemplo de Comprimento, Largura e Altura (L x C x A) que resultaria nesse volume. Digite os 3 números separados por "x" (ex: 3x4x5).',
        type: 'input',
        answer: '3x4x5', // O validador da AI aceitará outras respostas corretas como 2x5x6, 1x6x10, etc.
        hints: ['Pense em três números que, multiplicados, resultam em 60.', 'Use a multiplicação de três dimensões para montar a sua resposta (ex: 3 x 4 x 5).']
    }
];
