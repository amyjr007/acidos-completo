/* AS LEGENDAS DAS NARRAÇÕES — cada uma: [início, fim, texto], em segundos do áudio.
   Chave = nome do arquivo em audios/, sem o .mp3. Feitas a partir das transcrições
   (alinhamento do ElevenLabs nos áudios _v2; Whisper nos outros). Pode corrigir o texto à mão. */
var LEGENDAS = {
  "dialogo1.9T0": [
    [0.0, 4.68, "Certo, antes de seguirmos, vamos revisar a tabela de NOX pros ácidos."],
    [4.88, 7.12, "Ela é a base pra nossa nomenclatura."],
    [8.16, 13.76, "Vou colocar aqui duas bolinhas que você vai poder mudar a carga arrastando elas, assim:"]
  ],
  "dialogo1.9T1_v2": [
    [0.0, 6.24, "Tá, lá vai a primeira: Pra dar nome aos ácidos, precisamos do NOX do elemento central."],
    [6.95, 10.8, "O NOX do elemento central varia de quanto até quanto?"]
  ],
  "dialogo1.9T1W": [
    [0.0, 7.36, "Quase! O NOX do elemento central nos oxiácidos vai de +1 até +7. Tenta de novo!"]
  ],
  "dialogo1.9T2": [
    [0.0, 3.92, "Agora mova a bolinha até um NOX considerado baixo."]
  ],
  "dialogo1.9T2W": [
    [0.0, 5.92, "Calma: de +1 a +4, o NOX é considerado baixo. Tenta de novo!"]
  ],
  "dialogo1.9T3_v2": [
    [0.0, 6.16, "No caso do NOX do elemento central em ácidos, quais são os NOX mais baixos possíveis?"]
  ],
  "dialogo1.9T3W": [
    [0.0, 6.16, "Pensa bem: os menores NOX possíveis são +1 e +2. Tenta de novo!"]
  ],
  "dialogo1.9T3R": [
    [0.0, 8.08, "Isso, +1 e +2 são os menores NOX possíveis. Nesse caso, no nome, teremos um prefixo…"]
  ],
  "dialogo1.9T3RW": [
    [0.0, 7.76, "Não… quando o NOX é um dos menores, +1 ou +2, o prefixo é HIPO. Tenta de novo!"]
  ],
  "dialogo1.9T4": [
    [0.0, 3.92, "Agora arraste a bolinha pra um NOX considerado alto."]
  ],
  "dialogo1.9T4W": [
    [0.0, 5.84, "Calma: de +5 a +7, o NOX é considerado alto. Tenta de novo!"]
  ],
  "dialogo1.9T4R": [
    [0.0, 4.48, "Certo, quando o NOX é alto, a terminação do nome vai ser…"]
  ],
  "dialogo1.9T4RW": [
    [0.0, 5.2, "Não… quando o NOX é alto, a terminação é ICO. Tenta de novo!"]
  ],
  "dialogo1.9T5": [
    [0.0, 4.32, "Agora, tem um NOX que é o máximo possível no caso dos ácidos."],
    [4.72, 7.2, "Arraste a bolinha até esse NOX."]
  ],
  "dialogo1.9T5W": [
    [0.0, 5.92, "Lembra: o maior NOX possível nos oxiácidos é +7. Tenta de novo!"]
  ],
  "dialogo1.9T5R": [
    [0.0, 4.32, "Isso! Quando é o máximo, o prefixo usado no nome é…"]
  ],
  "dialogo1.9T5RW": [
    [0.0, 6.4, "Não… quando o NOX é o máximo, o prefixo é HIPER, ou PER, que é o mais usado."],
    [6.44, 7.36, "Tenta de novo!"]
  ],
  "dialogo1.9T6": [
    [0.0, 6.08, "Perfeito. Pra fechar, coloque uma bolinha num NOX baixo e a outra num NOX alto."]
  ],
  "dialogo1.9T6W": [
    [0.0, 7.36, "Lembra: de +1 a +4 é baixo, e de +5 a +7 é alto. Tenta de novo!"]
  ],
  "dialogo1.9T7": [
    [0.0, 4.76, "Muito bem! Agora você está mais preparado pra dar nome aos oxiácidos."],
    [4.96, 6.96, "Vamos treinar com mais exemplos."]
  ],
  "quiz5-fim-ot": [
    [0.0, 1.0, "Parabéns!"],
    [1.12, 6.32, "Você mandou muito bem no quiz e já tá dando nome aos ácidos como um profissional!"],
    [6.36, 7.52, "Tá craque, hein?!"]
  ],
  "quiz5-fim-hi": [
    [0.0, 2.8, "Muito bem, você chegou até o fim!"],
    [2.88, 6.72, "Mas ó, a nomenclatura dos hidrácidos ainda pode melhorar."],
    [6.76, 9.44, "Que tal voltar no sumário e revisar essa parte?"],
    [9.52, 12.64, "Depois, refaz o quiz pra ver como você evoluiu!"]
  ],
  "quiz5-fim-nx": [
    [0.0, 2.32, "Muito bem, você chegou até o fim!"],
    [2.72, 7.28, "Mas ó, o cálculo do NOX do elemento central ainda pode melhorar."],
    [7.52, 12.72, "Que tal voltar no sumário e revisar o exemplo do HClO e o atalho do NOX?"],
    [12.84, 16.08, "Depois, refaz o quiz pra ver como você evoluiu!"]
  ],
  "quiz5-fim-ox": [
    [0.0, 2.68, "Muito bem, você chegou até o fim!"],
    [2.88, 7.12, "Mas ó, a nomenclatura dos oxiácidos ainda pode melhorar."],
    [7.16, 11.28, "Que tal voltar no sumário e revisar a tabela do NOX e os exemplos?"],
    [11.4, 14.64, "Depois, refaz o quiz pra ver como você evoluiu!"]
  ],
  "quiz5-4Ec": [
    [0.0, 5.92, "Ei, calma, essa é uma das exceções à regra. O nome é ácido carbônico."]
  ],
  "dialogo3F": [
    [0.0, 4.64, "Pra fechar, vamos fazer mais um exemplo: o HClO₄."],
    [5.6, 7.68, "Vamos usar o atalho do NOX de novo."],
    [8.0, 13.36, "Aqui tem 4 oxigênios. 4… vezes 2… dá… 8!"],
    [14.08, 17.6, "Agora, subtrai o número de hidrogênios: aqui só tem um."],
    [18.08, 24.0, "8… menos 1… dá… 7! Pronto, o NOX do cloro é +7."],
    [24.72, 26.32, "Agora, vamos pro nome."]
  ],
  "dialogo3G": [
    [0.0, 5.04, "O NOX do cloro é +7. Esse NOX é alto ou baixo?"]
  ],
  "dialogo3GR": [
    [0.0, 3.52, "Isso! Se é alto, a terminação é ICO."]
  ],
  "dialogo3GW": [
    [0.0, 5.76, "Calma, vamos lembrar: de +5 em diante, o NOX é considerado alto."],
    [5.88, 9.44, "E, se o NOX é alto, a terminação é ICO, não é?"]
  ],
  "dialogo3H": [
    [0.0, 3.68, "E, além de alto, é o maior NOX possível?"]
  ],
  "dialogo3HR": [
    [0.0, 4.88, "Perfeito! Se é o maior NOX possível, usamos o prefixo PER,"],
    [5.0, 8.16, "que, lembra, é o mais usado no lugar de HIPER."],
    [9.07, 14.48, "Prooonto… Já temos tudo pra dar nome ao ácido: prefixo PER e terminação ICO!"],
    [15.25, 21.76, "Então o nome dele é ácido… per… cloro… ico… Ácido perclórico! Tá aí!"]
  ],
  "dialogo3HW": [
    [0.24, 6.56, "Não, pensa bem: o NOX do cloro é +7, e esse é o maior NOX possível!"],
    [6.68, 8.72, "Então tem o prefixo PER, né?"],
    [8.97, 14.48, "Muito bem… Já temos tudo pra dar nome ao ácido: prefixo PER e terminação ICO!"],
    [14.56, 20.64, "Então o nome dele é ácido… per… cloro… ico… Ácido perclórico! Tá aí!"]
  ],
  "dialogo3C_v2": [
    [0.0, 4.72, "Vamo fazer mais um exemplo? Que tal o H₂SO₃ aqui?"],
    [4.96, 7.68, "A gente pode usar o atalho do NOX pra ser mais rápido."],
    [8.23, 14.4, "Vamo lá! Aqui tem 3 oxigênios. 3… vezes 2… dá… 6!"],
    [15.02, 18.8, "Agora, subtrai o número de hidrogênios: aqui tem 2."],
    [18.88, 25.04, "6… menos 2… dá… 4! Pronto, o NOX do enxofre é +4."],
    [25.66, 27.2, "Agora, vamos pro nome."]
  ],
  "dialogo3D": [
    [0.0, 5.2, "O NOX do enxofre é +4. Esse NOX é alto ou baixo?"]
  ],
  "dialogo3DR": [
    [0.0, 4.56, "Isso! Se é baixo, lembre-se: a terminação é OSO."]
  ],
  "dialogo3DW": [
    [0.0, 5.96, "Calma, vamos lembrar: de +1 a +4, o NOX é considerado baixo."],
    [6.16, 9.92, "E, se o NOX é baixo, a terminação é OSO, não é?"]
  ],
  "dialogo3E": [
    [0.0, 4.0, "E, além de baixo, é um dos menores NOX possíveis?"]
  ],
  "dialogo3ER": [
    [0.0, 5.2, "Perfeito! O +4 não é um dos menores, então não tem o prefixo HIPO."],
    [6.11, 12.24, "Prooonto… Já temos tudo pra dar nome ao ácido: sem prefixo e com a terminação OSO!"],
    [12.64, 16.96, "Só lembra que, pro enxofre, a gente usa o nome em latim, sulfur,"],
    [17.08, 18.48, "como no ácido sulfídrico."],
    [19.17, 25.28, "Então o nome dele é ácido… sulfur… oso… Ácido sulfuroso! Tá aí!"]
  ],
  "dialogo3EW": [
    [0.16, 7.2, "Não, pensa bem: os menores NOX são +1 e +2, e o do enxofre é +4."],
    [7.44, 9.36, "Então não tem o prefixo HIPO, né?"],
    [10.12, 15.6, "Muito bem… Já temos tudo pra dar nome ao ácido: sem prefixo e com a terminação OSO!"],
    [16.23, 20.4, "Só lembra que, pro enxofre, a gente usa o nome em latim, sulfur,"],
    [20.48, 21.84, "como no ácido sulfídrico."],
    [22.32, 28.24, "Então o nome dele é ácido… sulfur… oso… Ácido sulfuroso! Tá aí!"]
  ],
  "dialogo4_v4": [
    [0.0, 3.36, "Certo, amigos. Pra encerrar o app, falta só eu te mostrar"],
    [3.52, 7.92, "quais são os oxiácidos que são exceções à regra de nomenclatura."],
    [7.96, 11.92, "Ou seja, quando eles aparecerem, nem precisa calcular nada,"],
    [12.04, 14.96, "é só colocar o nome direto, sem pensar muito."],
    [15.04, 20.08, "Não terá prefixo, e a terminação sempre será ICO. São eles:"],
    [20.64, 26.56, "Ácido carbônico. Ácido bórico. E ácido silícico."]
  ],
  "dialogo4.1": [
    [0.00, 5.20, "Então, galera… chegamos ao fim do nosso aplicativo sobre ácidos inorgânicos!"],
    [5.28, 7.56, "Espero muito que você tenha gostado."],
    [8.14, 12.72, "Faça o último quiz aí pra ver o que você aprendeu sobre a nomenclatura dos ácidos,"],
    [12.80, 17.04, "e a gente se vê na próxima aula audiovisual interativa. Valeu!"],
  ],
  "quiz5-6": [
    [0.00, 6.00, "Aproveitando que você calculou o NOX do elemento central em alguns oxiácidos, vamos dar nome a eles?"],
    [6.32, 9.28, "Vou deixar o NOX que você já calculou pra te ajudar."],
    [10.48, 11.60, "Lá vai o primeiro."],
  ],
  "quiz5-4E": [
    [0.00, 2.76, "Calma, olha a tabela aí embaixo da pergunta."],
    [3.04, 8.76, "Se o NOX vai de +1 a +4, ele é baixo, e a terminação é OSO."],
    [9.04, 13.20, "Se for +1 ou +2, ainda tem o prefixo HIPO."],
    [13.52, 18.64, "Se vai de +5 a +7, ele é alto, e a terminação é ICO."],
    [18.72, 22.80, "E, se for +7, tem o prefixo PER. Tenta de novo."],
  ],
  "quiz5-1E": [
    [0.00, 7.44, "Quase! Lembra da regra dos hidrácidos: ácido, mais o nome do elemento ligado ao H, mais ídrico."],
    [7.48, 10.96, "E alguns elementos usam o nome em latim. Tenta de novo."],
  ],
  "quiz5-2E": [
    [0.00, 6.48, "Pera. Se o nome termina em ídrico, é um hidrácido, e hidrácido não tem oxigênio na fórmula."],
    [6.96, 10.00, "Confere também o símbolo do elemento. Tenta de novo."],
  ],
  "quiz5-3E": [
    [0.00, 7.76, "Calma. Usa o atalho: número de oxigênios vezes 2, menos o número de hidrogênios. Tenta de novo."],
  ],
  "quiz4-1_v5": [
    [0.00, 1.12, "Vamo pra questão 1:"],
    [2.08, 7.84, "Organize os ácidos das prateleiras abaixo de acordo com a presença ou não de oxigênio."]
  ],
  "dialogo1.7B_v4": [
    [0, 2.24, "Muito bem, vamos ver se você entendeu."],
    [2.88, 6.16, "Questão 1: esse ácido aqui é…"]
  ],
  "dialogo1.6A_v4": [
    [0, 1.36, "Vamos ver se você entendeu."],
    [2.27, 5.28, "Questão 1: esse ácido aqui é…"]
  ],
  "quizg-4_v4": [
    [0, 1.2, "E, pra fechar…"],
    [1.97, 4.56, "Questão 4. Clique nos sais."]
  ],
  "quizg-3_v4": [
    [0, 1.52, "Boa! Agora…"],
    [2.44, 5.28, "Questão 3. Clique nos óxidos."]
  ],
  "quizg-2_v4": [
    [0, 1.6, "Certo, agora…"],
    [2.43, 4.88, "Questão 2. Clique nas bases."]
  ],
  "quizg-1_v4": [
    [0, 4.16, "Certo, vamo praticar essas regrinhas básicas pra gente ficar craque."],
    [5.22, 9.04, "Questão 1. Qual desses frascos tem um ácido?"]
  ],
  "quiz5-5_v4": [
    [0, 4.32, "Questão 3: vamos trabalhar com os oxiácidos agora."],
    [4.4, 8.08, "Qual o NOX do elemento central dos oxiácidos a seguir?"]
  ],
  "quiz5-2_v4": [
    [0, 5.04, "Questão 2: agora vou te dar o nome e você marca a fórmula do hidrácido."],
    [5.99, 8.48, "O primeiro é ácido iodídrico."]
  ],
  "quiz5-1_v4": [
    [0, 3.68, "Questão 1: qual o nome dos hidrácidos a seguir?"]
  ],
  "quiz4-5_v4": [
    [0, 4.8, "Questão 5: o professor Amauri Júnior testou a condutibilidade elétrica"],
    [4.88, 10.08, "de três ácidos diferentes, na mesma concentração, e montou a imagem a seguir."],
    [10.72, 16.24, "Considerando seu conhecimento sobre força dos ácidos, qual deles é o ácido fraco?"]
  ],
  "quiz4-4_v4": [
    [0, 3.52, "Questão 4: analisando os béqueres a seguir,"],
    [3.6, 6.96, "com três ácidos diferentes na mesma concentração,"],
    [7.0, 11.12, "você vai tocar neles, organizando em ordem crescente de força."]
  ],
  "quiz4-3_v4": [
    [0, 4.88, "Questão 3: considerando o que você aprendeu sobre a força dos ácidos,"],
    [5.0, 7.44, "essa grandeza está relacionada a…"]
  ],
  "quiz4-2_v4": [
    [0, 3.44, "Questão 2: agora você vai organizar os ácidos"],
    [3.52, 6.4, "quanto ao número de hidrogênios ionizáveis."],
    [6.48, 7.92, "As categorias são essas."],
    [8.94, 10.24, "Agora é sua vez."],
    [10.36, 13.12, "Arraste um por um para o quadro corretamente."]
  ],
  "quiz3_v4": [
    [0, 5.44, "Questão 4: observando a molécula do ácido bromídrico, HBr,"],
    [5.56, 9.76, "qual alternativa contém os íons que essa molécula produz em solução?"]
  ],
  "quiz2_v4": [
    [0, 4.24, "Questão 3: usando papel de tornassol azul aí embaixo,"],
    [4.28, 7.68, "diga qual substância contém um ácido de Arrhenius."]
  ],
  "quiz1_v4": [
    [0, 3.04, "Questão 1: observe os frascos a seguir"],
    [3.28, 6.4, "e marque aquele que contém um ácido de Arrhenius."]
  ],
  "dicaQ5b_v2": [
    [0.0, 7.68, "O H₂S tem dois hidrogênios, e cada um sai como H⁺. Então, quantos H⁺ se formam?"]
  ],
  "quiz2_extra_v4": [
    [0, 1.73, "Questão 2:"],
    [1.73, 7.12, "use a pipeta aí pra tirar um pouco de cada substância e misture na água à esquerda."],
    [7.12, 10.08, "Veja na lupa mágica os íons que elas produzem"],
    [10.08, 13.36, "e marque a alternativa que contém uma substância ácida."]
  ],
  "dicaQ5e": [
    [0.0, 6.48, "Faça o caminho de volta: quatro H⁺ e um SiO₄⁴⁻ formam um ácido só."],
    [6.48, 9.12, "Quantos hidrogênios ele precisa ter na fórmula?"]
  ],
  "dicaQ5d": [
    [0.0, 5.2, "Faça o caminho de volta: junte os dois H⁺ com o CO₃²⁻."],
    [5.2, 9.76, "A fórmula do ácido tem dois hidrogênios e o CO₃, sem carga."]
  ],
  "dicaQ5c": [
    [0.0, 3.76, "Os dois H⁺ levaram duas cargas positivas."],
    [3.76, 8.96, "Então, o que sobra, o SO₄, fica com duas cargas negativas."]
  ],
  "dicaQ5a": [
    [0.0, 4.52, "O hidrogênio sai do ácido sempre como um cátion de carga +1."],
    [4.52, 6.8, "E o HI só tem um hidrogênio."]
  ],
  "dicaQ2": [
    [0.0, 3.88, "Pegue cada substância com a pipeta e pingue na água."],
    [3.88, 9.76, "Observe os íons que aparecem: o ácido de Arrhenius é o que libera cátions H⁺ na água."]
  ],
  "quizg-1b_v3": [
    [0, 2.24, "Quais desses frascos têm ácidos?"]
  ],
  "dicag-falta_v3": [
    [0.0, 3.68, "Tá quase! Ainda falta marcar algum. Olha de novo."]
  ],
  "dicag-sa3_v3": [
    [0.0, 1.2, "Calma aí…"],
    [1.2, 6.8, "Lembra que, pra achar os sais, é só eliminar os ácidos, as bases e os óxidos."]
  ],
  "dicag-sa2_v3": [
    [0.0, 6.8, "Péra, pros sais, a gente usa a regra de exclusão: não é ácido, não é base e não é óxido."],
    [6.8, 7.6, "Olha de novo."]
  ],
  "dicag-sa1_v3": [
    [0.0, 7.04, "Não, calma. Os sais não começam com H, não terminam em OH e não são óxidos, lembra?"]
  ],
  "dicag-ox3_v3": [
    [0.0, 4.56, "Calma aí… Lembra que os óxidos só têm dois elementos."],
    [4.56, 6.64, "Conta de novo os elementos da fórmula."]
  ],
  "dicag-ox2_v3": [
    [0.0, 6.16, "Péra, nos óxidos, um dos dois elementos é o oxigênio, do lado direito da fórmula."],
    [6.16, 6.96, "Olha de novo."]
  ],
  "dicag-ox1_v3": [
    [0.0, 6.16, "Não, calma. Os óxidos têm só dois elementos, com o oxigênio do lado direito, lembra?"]
  ],
  "dicag-nh3_v3": [
    [0.0, 7.6, "Tá quase! Lembra da exceção: a amônia, NH₃, é uma base, mesmo sem ter OH na fórmula."]
  ],
  "dicag-nh2_v3": [
    [0.0, 8.48, "Péra, as bases terminam com OH, mas tem uma exceção: a amônia, NH₃, que também é base."],
    [8.48, 9.28, "Olha de novo."]
  ],
  "dicag-nh1_v3": [
    [0.0, 4.68, "Não, calma. As bases terminam com OH na fórmula, lembra?"],
    [4.68, 10.24, "E a amônia, NH₃, é a exceção: ela é base, mesmo sem ter OH."]
  ],
  "dicag-ba3_v3": [
    [0.0, 5.04, "Calma aí… Lembra que o OH fica no final da fórmula das bases."]
  ],
  "dicag-ba2_v3": [
    [0.0, 4.88, "Péra, as bases têm o OH do lado direito da fórmula. Olha de novo."]
  ],
  "dicag-ba1_v3": [
    [0.0, 4.72, "Não, calma. As bases terminam com OH na fórmula, lembra?"]
  ],
  "dicag-agua_v3": [
    [0.0, 5.84, "Péra, a água começa com H, mas é uma das exceções, lembra? Ela não é um ácido."]
  ],
  "dicag-ac3_v3": [
    [0.0, 4.72, "Calma aí… Lembra que a fórmula dos ácidos sempre começa com H."]
  ],
  "dicag-ac2_v3": [
    [0.0, 4.72, "Péra, os ácidos têm o H bem no começo da fórmula. Olha de novo."]
  ],
  "dicag-ac1_v3": [
    [0.0, 5.04, "Não, calma. Os ácidos começam com H na frente da fórmula, lembra?"]
  ],
  "quiz5-4_v3": [
    [0, 2.64, "Mais um: ácido cianídrico."]
  ],
  "dialogo1.7WH3PO2.H3BO3_v3": [
    [0, 2.08, "Caramba, você errou!"],
    [2.08, 4.48, "Esse ácido aí é uma exceção, tá bom?"],
    [4.48, 10.85, "Tem três H na fórmula, mas só um H⁺ é liberado na água, por isso é um monoácido."],
    [10.85, 12.16, "Pode olhar na equação aí."]
  ],
  "dialogo1.7WH3PO3_v3": [
    [0, 1.84, "Poxa, você errou!"],
    [1.84, 7.32, "Esse ácido tem três H na fórmula, mas só dois ionizam, por isso é um diácido."],
    [7.32, 8.56, "Pode olhar na equação aí."]
  ],
  "dialogo1.7R4_v3": [
    [0, 2.24, "Que pena, você errou."],
    [2.24, 7.2, "Nesse ácido tem quatro H ionizáveis, então só pode ser um tetrácido."]
  ],
  "dialogo1.7R3_v3": [
    [0, 2.16, "Que pena, você errou."],
    [2.16, 6.96, "Nesse ácido tem três H ionizáveis, então só pode ser um triácido."]
  ],
  "dialogo1.7R2_v3": [
    [0, 2.28, "Que pena! Você errou."],
    [2.28, 6.88, "Nesse ácido tem dois H ionizáveis, então é um diácido."]
  ],
  "dialogo1.7R1_v3": [
    [0, 2.32, "Que pena, você errou."],
    [2.32, 5.76, "Se só tem um H ionizável, é um monoácido."]
  ],
  "dialogo1.6R_v3": [
    [0, 5.12, "Não, calma aí. Se tem oxigênio na molécula, é oxiácido, não é?"]
  ],
  "dialogo1.6W_v3": [
    [0, 4.24, "Não, calma aí. Se não tem oxigênio, é hidrácido, não é?"]
  ],
  "quiz4-3E": [
    [0.0, 2.16, "Hmm, não é bem isso."],
    [2.48, 7.28, "Lembra o que acontece com um ácido quando ele ioniza na água… Tenta de novo."]
  ],
  "quiz4-4E": [
    [0.0, 5.92, "Quase! Lembra: quanto mais íons H⁺ na solução, mais forte é o ácido."],
    [6.32, 8.96, "Começa pelo mais fraco e tenta de novo."]
  ],
  "quiz4-5E": [
    [0.0, 5.6, "Calma. Um ácido fraco produz poucos íons, e aí passa pouca corrente elétrica."],
    [6.08, 8.8, "Olha o brilho das lâmpadas e tenta de novo."]
  ],
  "quiz4-6E": [
    [0.0, 2.96, "Calma. Lembra da lista dos hidrácidos:"],
    [3.0, 8.64, "quais eram os fortes, qual era o moderado e quais eram os fracos? Tenta de novo."]
  ],
  "quiz4-7E": [
    [0.0, 6.44, "Usa o macete dos oxiácidos: número de oxigênios menos número de hidrogênios ionizáveis."],
    [6.64, 8.8, "Faz a conta e tenta de novo."]
  ],
  "quiz4-8E": [
    [0.0, 4.64, "Faz a conta de novo: oxigênios menos hidrogênios ionizáveis."],
    [5.12, 9.76, "Depois, vê na tabela o que esse resultado quer dizer. Tenta de novo."]
  ],
  "quiz4-2Ea": [
    [0.0, 5.84, "Quase! Conta quantos hidrogênios ionizáveis tem na fórmula. Tenta de novo."]
  ],
  "quiz4-2Eb": [
    [0.0, 7.12, "Opa, cuidado: esse ácido é uma exceção! Nem todo hidrogênio dele é ionizável. Tenta de novo."]
  ],
  "quiz4-1Eh": [
    [0.0, 5.28, "Pera. Lembra que hidrácido não tem oxigênio na fórmula. Tenta de novo."]
  ],
  "quiz4-1Eo_v2": [
    [0.0, 5.44, "Não, calma. Oxiácidos têm oxigênio na fórmula, lembra? Tenta de novo."]
  ],
  "dica3_v3": [
    [0, 3.84, "O íon liberado pelos ácidos é sempre o H⁺."],
    [3.84, 9.2, "Já o ânion será formado com o que sobra da molécula, ou seja, Br⁻."]
  ],
  "dica2_v3": [
    [0, 6.08, "Para saber qual frasco contém o ácido, basta mergulhar o tornassol azul em cada solução."],
    [6.08, 8.64, "Na presença de ácido, ele fica vermelho."]
  ],
  "Ex. essaémaisdificil": [
    [0.0, 2.22, "Essa é um pouco mais difícil."]
  ],
  "Ex. lávaia1a": [
    [0.0, 1.54, "Lá vai a primeira."]
  ],
  "agoraesse": [
    [0.0, 1.38, "Agora esse."]
  ],
  "boa!": [
    [0.0, 1.2, "Boa!"]
  ],
  "dialofo1.8M": [
    [0.0, 4.8, "Agora vamos para o último exemplo, ácido hipocloroso aqui."],
    [4.8, 9.9, "Certo, repare que ele tem só um oxigênio aqui e só um hidrogênio ionizável,"],
    [9.9, 13.04, "ou seja, 1 menos 1."],
    [13.04, 19.02, "Isso dá zero. Pronto, quando a diferença é zero, o ácido é..."]
  ],
  "dialogo0.1": [
    [0.0, 4.08, "Assim, para facilitar a organização desse audiobook interativo,"],
    [4.08, 6.92, "coloquei uma barra de navegação rápida aqui embaixo,"],
    [6.92, 11.14, "caso você queira pular para uma parte específica do assunto ou ir direto para o"],
    [11.14, 12.44, "exercício, tá bom?"],
    [12.66, 16.46, "No mais, é isso. Dá o play ali para a gente começar."]
  ],
  "dialogo0": [
    [0.0, 5.76, "Olá! Seja bem -vindo a mais um aplicativo desenvolvido pelo professor Amauri Júnior."],
    [5.76, 7.82, "E o assunto da vez é..."],
    [7.82, 11.54, "Ácidos. Na verdade, ácidos inorgânicos."],
    [12.34, 16.62, "Só para deixar claro, o meu objetivo aqui não é abordar esse tema de forma"],
    [16.62, 21.94, "aprofundada. O foco mesmo será o geralzão sobre os ácidos segundo a definição do"],
    [21.94, 24.02, "químico Svante Arrhenius."],
    [24.3, 27.9, "Também abordarei alguns critérios de classificação e,"],
    [27.98, 31.36, "principalmente, as regras de nomenclatura para esse grupo de substâncias,"],
    [31.36, 35.8, "tá bom? É o tipo de coisa que se aprende no 1º ano do ensino médio."]
  ],
  "dialogo1.1": [
    [0.0, 4.76, "Dentro do universo inorgânico, as substâncias são organizadas em categorias de"],
    [4.76, 7.1, "acordo com as suas propriedades."],
    [7.1, 11.32, "No ensino médio, então, estudamos principalmente quatro grandes grupos de"],
    [11.32, 17.52, "substâncias inorgânicas, os ácidos, as bases, os sais e os óxidos."],
    [17.52, 22.68, "Porém, como já dito aqui, este app vai focar exclusivamente no grupo dos ácidos,"],
    [22.68, 27.82, "mas, por uma questão puramente didática, eu quero te mostrar primeiro como que a"],
    [27.82, 32.02, "gente diferencia os grupos de substâncias só olhando para a fórmula química,"],
    [32.02, 35.98, "tá bom? Só preciso deixar uma coisa muito clara antes."],
    [35.98, 40.28, "Essa diferenciação visual pela fórmula é só para ajudar a gente mesmo,"],
    [40.28, 44.86, "mas do ponto de vista químico, cada grupo é identificado através de uma análise"],
    [44.86, 47.6, "química que a gente vai ver depois, ok?"],
    [47.68, 49.88, "Então é isso. Vamos começar?"]
  ],
  "dialogo1.1A": [
    [0.0, 3.4, "Muito bem, vamos começar com os ácidos, então."],
    [3.52, 6.84, "Eles são fáceis de identificar pela fórmula, quer ver?"],
    [6.84, 12.28, "Tirando a água e a água oxigenada, todos os ácidos começam com H na frente da"],
    [12.28, 15.3, "fórmula. Olha só, facinho, né?"],
    [15.3, 19.92, "Então, não esquece, se tiver H na frente, não sendo as exceções que mencionei,"],
    [19.92, 22.68, "a substância deve ser um ácido, sacou?"],
    [22.74, 26.58, "Olhe direitinho para os exemplos aí e vamos para o próximo grupo."]
  ],
  "dialogo1.1B": [
    [0.0, 1.86, "Vamos para as bases agora."],
    [1.86, 3.84, "A regra geral é simples."],
    [3.84, 7.88, "Todas as bases terminam com o grupo OH na fórmula química."],
    [7.88, 10.78, "Dá uma olhada em todos esses exemplos de bases."],
    [10.8, 13.28, "Percebe que todos terminam em OH?"],
    [13.4, 18.44, "Então já sabe, se a fórmula terminar em OH, a substância é básica."]
  ],
  "dialogo1.1C": [
    [0.0, 2.38, "Agora vamos ver os óxidos."],
    [2.38, 5.84, "É bem facinho. A regra geral é a seguinte."],
    [5.84, 10.56, "Se o composto tiver só dois elementos e o oxigênio tiver do lado direito,"],
    [10.56, 12.46, "pronto, é um óxido."],
    [12.46, 15.24, "Dá uma olhada bem de perto nesses exemplos."],
    [15.24, 19.68, "Não esquece, tem que ter só dois elementos e o oxigênio tem que estar do lado"],
    [19.68, 21.76, "direito da fórmula, tá bom?"],
    [22.12, 25.7, "Para fechar, vamos para o último grupo, os sais."]
  ],
  "dialogo1.1D": [
    [0.0, 3.7, "Para os sais, a gente vai usar a regra de exclusão, ou seja,"],
    [3.7, 9.0, "se não tiver H na frente ou OH no final, nem for binário com oxigênio,"],
    [9.0, 13.88, "pronto, é um sal. Olha aqui esses exemplos."],
    [13.88, 18.52, "Perceba que nenhum deles começa com H, nem terminam em OH."],
    [18.76, 22.32, "Alguns podem até ter oxigênio, mas eles não são binários,"],
    [22.32, 24.82, "ou seja, não tem só dois elementos."],
    [24.82, 27.32, "Por isso, todos aí são sais."]
  ],
  "dialogo1.1E": [
    [0.0, 3.9, "Certo, vamos ver se você entendeu através de um joguinho."],
    [4.04, 7.82, "Essa aqui é nossa prateleira de substâncias inorgânicas."],
    [7.84, 9.48, "O jogo é bem simples."],
    [9.48, 11.56, "Vou colocar uns frascos na tela."],
    [11.56, 15.32, "Você vai olhar para a fórmula e arrastar para a prateleira correta,"],
    [15.32, 17.72, "de acordo com o que você aprendeu, tá bom?"],
    [17.86, 19.84, "Aperta o Play ali para começar."]
  ],
  "dialogo1.2": [
    [0.0, 5.18, "Pronto! Agora que você já sabe diferenciar as principais substâncias inorgânicas,"],
    [5.18, 7.58, "vamos voltar pro foco do aplicativo."],
    [7.7, 10.66, "Vamos falar sobre os ácidos."],
    [10.66, 14.22, "Historicamente, a palavra ácido quer dizer azedo."],
    [14.22, 18.66, "Então, no dia a dia, substâncias azedas costumam ter algum caráter ácido,"],
    [18.66, 24.04, "sacou? Porém, você sabe que não é nada seguro ficar provando produtos químicos por"],
    [24.04, 25.7, "aí para saber se são azedos, né?"],
    [25.7, 30.9, "Ainda mais que alguns ácidos são extremamente corrosivos e perigosos."],
    [30.9, 34.56, "Para resolver isso, os químicos usam a definição clássica,"],
    [34.56, 37.6, "criada pelo químico sueco Svante -Arrhenius."],
    [37.76, 41.06, "Arrhenius criou uma definição muito mais prática e segura,"],
    [41.06, 44.26, "para que a gente não precise provar nenhum reagente no laboratório,"],
    [44.26, 47.8, "entende? Deixe -me te mostrar logo essa definição."]
  ],
  "dialogo1.3": [
    [0.0, 3.84, "Segundo Arrhenius, ácidos são substâncias moleculares que,"],
    [3.84, 10.46, "quando dissolvidas em água, liberam como o único cátion o íon H⁺."],
    [10.46, 13.28, "Ok, parece complicado, mas não é não."],
    [13.28, 15.9, "O mecanismo é bem simples, na verdade."],
    [15.96, 18.92, "Tudo o que a gente precisa é de um pouco de água."],
    [18.92, 23.5, "Está aqui. Certo, agora vamos pegar uma substância como exemplo."],
    [23.5, 28.76, "Essa aqui. Para saber se essa substância é um ácido de Arrhenius,"],
    [28.76, 31.32, "a gente pega uma porção dela, assim,"],
    [32.06, 34.54, "e joga na água, bem assim."],
    [35.24, 39.5, "Agora, vamos ver se aparece o cátion H⁺ na solução."],
    [40.02, 46.76, "Está aí, o H⁺. Então sim, se liberou H⁺, então a substância é um ácido de Arrhenius."],
    [46.76, 48.24, "Bem simples, né?"]
  ],
  "dialogo1.3A": [
    [0.0, 2.24, "Olha essa outra substância aqui."],
    [2.24, 3.68, "Será que é um ácido?"],
    [3.74, 5.96, "Só tenho um jeito de saber."],
    [6.78, 8.02, "Enche,"],
    [8.4, 12.28, "agora joga na água e pronto."],
    [12.96, 17.88, "Olha só, tem vários íons aí dentro, mas nenhum é H⁺."],
    [18.66, 22.66, "A conclusão mais óbvia é que esse becker não contém nenhum ácido,"],
    [22.66, 25.16, "certo? É isso mesmo."],
    [25.16, 28.94, "Se tivesse algum ácido, deveria aparecer íons H⁺."],
    [28.94, 30.56, "Simples assim."]
  ],
  "dialogo1.3B": [
    [0.0, 2.42, "Olha essa outra substância agora."],
    [2.46, 3.92, "Será que é um ácido?"],
    [4.16, 7.62, "Só tem um jeito de saber, testando na água."],
    [7.8, 10.66, "Mas agora quem vai fazer o teste é você, tá bom?"],
    [11.34, 16.54, "Vamos lá. Primeiro arraste a pipeta para dentro da substância desconhecida e aperte"],
    [16.54, 19.56, "na ponta dela para sugar um pouco da solução."]
  ],
  "dialogo1.3B1": [
    [0.0, 4.8, "Pronto. Agora, rache a pipeta para a água e aperte de novo na ponta para espelir no"],
    [4.8, 5.72, "becker."]
  ],
  "dialogo1.3B2": [
    [0.0, 7.24, "Isso! Agora olha aqui, também libera H +, ou seja, essa substância também é um ácido"],
    [7.24, 9.58, "de arrênios. Deu para entender?"],
    [9.9, 14.0, "Vou colocar a etiqueta aqui só para você saber que ácido é esse."],
    [14.08, 17.4, "Olha aí, esse é o ácido fosfórico."],
    [17.52, 22.06, "Um detalhe legal sobre esse ácido é que, enquanto a maioria dos refrigerantes usa o"],
    [22.06, 26.72, "ácido carbônico para dar acidez, as bebidas de cola utilizam o ácido fosfórico."],
    [26.72, 30.8, "Ele confere aquele sabor azedo mais marcante e picante,"],
    [30.8, 34.38, "que consegue equilibrar a quantidade enorme de açúcar que esses refrigerantes"],
    [34.38, 36.56, "possuem. Bacana, né?"]
  ],
  "dialogo1.3R": [
    [0.0, 3.76, "Só para você saber, esse ácido é o ácido clorídrico,"],
    [3.76, 6.52, "de fórmula química HCl."],
    [6.72, 9.86, "Só por curiosidade, ele é encontrado em nosso estômago,"],
    [9.86, 12.08, "na forma de suco gástrico."],
    [12.16, 17.64, "O HCl ajuda na digestão do bolo alimentar, por ser um ácido bastante forte e"],
    [17.64, 18.78, "corrosivo."]
  ],
  "dialogo1.4": [
    [0.0, 4.3, "Perfeito! Está explicado, então, como a rênios identificava ácidos."],
    [4.42, 6.62, "Agora, deixa eu esclarecer uma coisa."],
    [6.62, 10.22, "É claro que não dá para ver os íons H⁺ numa solução ácida,"],
    [10.22, 13.22, "já que eles são da ordem de grandeza dos átomos."],
    [13.24, 17.56, "Isso aqui é um recurso didático, só para facilitar o entendimento mesmo."],
    [17.64, 21.38, "Então, para saber se, de fato, uma mistura libera H⁺,"],
    [21.38, 25.52, "a gente usa substâncias que interagem com esse íon, acusando a presença dele."],
    [25.52, 29.4, "São os chamados indicadores ácido -base."]
  ],
  "dialogo1.4A": [
    [0.0, 5.56, "Então, existem vários indicadores, mas um dos mais comuns usados em laboratório é o"],
    [5.56, 7.18, "papel de torna -sol."],
    [7.18, 9.48, "Um papelzinho como esse bem aqui."],
    [11.1, 13.34, "Esse é o papel de torna -sol azul."],
    [13.4, 15.54, "Basta encostá -lo na mistura."],
    [15.56, 19.6, "Quando em contato com um ácido, essa versão do torna -sol fica vermelha."],
    [19.6, 21.58, "Quer ver? Testa aí!"]
  ],
  "dialogo1.4B": [
    [0.0, 5.5, "Pronto! O vermelho aí indica a presença de íons H⁺ na solução."],
    [5.52, 10.76, "E se tem H⁺, pela definição de Arrhenius, é porque a solução é ácida."],
    [11.14, 14.44, "Se precisar de outro papel, é só puxar do bloquinho."],
    [14.44, 18.06, "Se não, quando quiser, aperta no Play para continuar."]
  ],
  "dialogo1.5": [
    [0.0, 3.46, "Muito bem. Jogar ácidos em água libera H⁺."],
    [3.46, 5.32, "Certo. Já sabemos."],
    [5.32, 9.72, "Agora a gente precisa saber representar isso através de equações químicas."],
    [10.14, 14.7, "Mas, assim, a gente vai fazer a forma simplificada da equação,"],
    [14.7, 18.76, "que é a mesma usada por Arrhenius lá no finalzinho do século XIX."],
    [19.2, 22.24, "Existe, sim, uma versão moderna dessa representação,"],
    [22.24, 25.8, "mas como estamos falando de Arrhenius, ela não cabe nesse contexto,"],
    [25.8, 26.62, "tá bom?"]
  ],
  "dialogo1.5A": [
    [0.0, 3.14, "Certo. Deixe -me te mostrar como monta essa equação."],
    [3.14, 4.82, "É bem fácil, quer ver?"],
    [4.82, 7.34, "Vamos pegar os mesmos ácidos de antes."],
    [7.34, 8.22, "Então,"],
    [8.92, 11.32, "vamos começar com o HCl aqui."],
    [11.32, 12.82, "Vamos lá."],
    [14.94, 23.0, "HCl dissolve na água, e o resultado é 1H⁺, aqui, e um ânion Cl⁻,"],
    [23.0, 26.04, "aqui. Pronto. Simples assim."],
    [26.48, 29.1, "Antes de continuar, dois detalhes importantes."],
    [29.1, 33.34, "O primeiro é simples, o HCl é uma molécula, certo?"],
    [33.34, 36.86, "Mas quando dissolveu na água, a molécula se transformou em íons,"],
    [36.86, 38.58, "um cátion e um ânion."],
    [38.58, 42.48, "Então, a gente chama esse tipo de transformação de ionização."],
    [42.48, 47.08, "Essa aí é, portanto, a equação de ionização do ácido clorídrico."],
    [47.68, 52.6, "O segundo detalhe é o seguinte, as cargas positivas em solução sempre são iguais em"],
    [52.6, 55.1, "quantidades as cargas negativas, tá bom?"],
    [55.1, 58.54, "Como tem uma carga positiva aqui, tem que ter uma negativa aqui."],
    [58.54, 62.44, "A gente chama isso de equilíbrio de cargas, ou seja,"],
    [62.44, 67.4, "na ionização, as cargas positivas e negativas sempre estarão em igual quantidade na"],
    [67.4, 68.42, "solução."]
  ],
  "dialogo1.5B": [
    [0.0, 1.86, "Vejamos mais um exemplo."],
    [1.88, 3.84, "O ácido carbônico aqui."],
    [3.84, 6.5, "Como é que fica a equação de ionização dele?"],
    [6.5, 10.32, "É fácil. Joga ele na água e libera..."],
    [10.32, 14.66, "Hum, peraí. Tem dois hidrogênios na molécula do ácido."],
    [14.74, 19.02, "Se os dois hidrogênios do ácido saírem, teremos dois H⁺ liberados,"],
    [19.02, 24.9, "concorda? É isso. Só toma cuidado para não colocar no lugar do H⁺ um H²⁺,"],
    [24.9, 26.56, "como se fosse um composto."],
    [26.56, 28.32, "Esse íon nem existe."],
    [28.46, 31.5, "Lembre -se que Arrhenius falava em H⁺."],
    [31.56, 36.52, "Então, são dois hidrogênios aqui, então libera dois H⁺ aqui."],
    [36.56, 38.32, "Agora vamos para o ânion."],
    [38.32, 42.22, "Tirando o H da molécula, todo o resto da fórmula vira o ânion."],
    [42.22, 43.28, "Assim."],
    [43.94, 45.48, "Agora falta carga."],
    [45.6, 47.4, "Lembre -se do que falei antes."],
    [47.4, 50.18, "A soma das cargas dos íons deve ser zero."],
    [50.18, 54.3, "Se tem dois H⁺, então a carga do ânion tem que ser dois menos,"],
    [54.3, 56.54, "certo? Pronto! Tá aí!"],
    [56.54, 57.9, "Deu para sacar?"]
  ],
  "dialogo1.5C": [
    [0.0, 3.32, "Só mais um exemplo, o ácido fosfórico aqui."],
    [3.32, 5.04, "Vamos direto ao ponto."],
    [5.38, 10.48, "H₃, PO₄. Joga na água."],
    [10.62, 13.86, "Ih, agora são 3 hidrogênios aqui."],
    [13.86, 17.72, "Se os 3 saírem, teremos 3 H⁺, assim."],
    [18.16, 21.22, "Já o resto da molécula vai formar o ânion, certo?"],
    [21.22, 26.0, "Então fica PO₄."],
    [26.52, 28.22, "Calma, agora só falta a carga."],
    [28.22, 31.08, "A gente já sabe que é negativa, né?"],
    [31.08, 32.28, "Mas de quanto?"]
  ],
  "dialogo1.5Cn": [
    [0.0, 4.88, "Não, calma aí. Se tem 3H⁺, então tem 3 cargas positivas."],
    [4.88, 8.76, "Para a soma ser zero, só pode ter 3 cargas negativas,"],
    [8.76, 10.7, "ou seja, menos 3."]
  ],
  "dialogo1.5Cy": [
    [0.0, 4.86, "Isso! Se tem três H +, então são três cargas positivas."],
    [4.92, 7.82, "A carga do ânion só pode ser menos três, né?"],
    [8.0, 10.84, "Perfeito! Parabéns, você entendeu!"]
  ],
  "dialogo1.5D": [
    [0.0, 4.36, "Olha, sobre equações de ionização é basicamente isso."],
    [4.38, 8.58, "Vamos fazer um quiz rapidinho e ver o que você já aprendeu até aqui."],
    [8.58, 10.22, "Clique ali para a gente começar."]
  ],
  "dialogo1.6": [
    [0.0, 2.76, "Muito bem, vamos dar continuidade ao assunto."],
    [2.76, 6.92, "Agora vamos aprender a classificar os ácidos diarrênios."],
    [8.12, 12.08, "Certo, a gente vai começar com a classificação mais geral primeiro,"],
    [12.08, 15.28, "quanto à presença ou não de oxigênio na molécula."],
    [15.28, 18.26, "Dê uma olhada nessas duas colunas de ácidos."],
    [19.06, 22.96, "Perceba que, nessa coluna, nenhum ácido tem oxigênio."],
    [22.96, 26.1, "Nesse caso, chamamos eles de hidrácidos."],
    [26.1, 29.18, "Esses são os hidrácidos mais comuns na química."],
    [30.0, 32.18, "Agora, olhe essa outra coluna."],
    [32.18, 34.72, "Todos os ácidos aqui contêm oxigênio."],
    [34.72, 38.2, "Nesse caso, chamamos eles de oxiácidos."],
    [38.44, 41.58, "Pegou? Sem oxigênio, hidrácidos."],
    [41.58, 44.0, "Com oxigênio, oxiácidos."],
    [44.0, 45.16, "Moleza, né?"]
  ],
  "dialogo1.6A": [
    [0.0, 1.96, "Vamos ver se você entendeu."],
    [1.96, 3.8, "Esse ácido aqui é..."]
  ],
  "dialogo1.6R": [
    [0.0, 4.22, "Não, calma aí. Se tem oxigênio na molécula, é oxiácido,"],
    [4.22, 4.98, "não é?"]
  ],
  "dialogo1.6W": [
    [0.0, 4.36, "Não, calma aí. Se não tem oxigênio, é hidrácido, não é?"]
  ],
  "dialogo1.7": [
    [0.0, 4.2, "A próxima forma de classificação de ácidos é bem simples também."],
    [4.2, 8.86, "Diz respeito à quantidade de hidrogênios que são liberados na ionização."],
    [9.14, 11.76, "Vejamos esses quatro exemplos aqui."],
    [11.78, 15.5, "Agora, vamos montar a equação de ionização deles."],
    [16.06, 22.48, "Pronto! Agora veja, o HCl aqui tem só um hidrogênio ionizável."],
    [22.48, 25.24, "A gente chama ele de monoácido."],
    [25.24, 33.12, "Já o H₂S aqui tem dois hidrogênios ionizáveis, chamamos de diácido."],
    [33.82, 40.62, "O H₃PO₄ agora tem três hidrogênios ionizáveis, é um triácido."],
    [41.14, 46.54, "Por último, o H₄S e O₄ aqui, quatro hidrogênios ionizáveis,"],
    [46.54, 50.44, "é um T -trácido. Facinho, né?"]
  ],
  "dialogo1.7A": [
    [0.0, 2.4, "Só um alerta aqui antes de continuar."],
    [2.4, 6.5, "Nem sempre todos os hidrogênios da fórmula são ionizáveis."],
    [6.5, 10.24, "Vou te dar três exceções importantes para você ficar ligado."],
    [10.24, 12.32, "São esses ácidos aqui."],
    [13.42, 18.6, "O H₃PO₃ tem três hidrogênios na fórmula, mas só dois são ionizáveis."],
    [18.6, 19.7, "Olha aí."],
    [20.1, 25.54, "Ou seja, ele é um diácido, apesar de ter três hidrogênios na fórmula."],
    [25.54, 31.06, "Sacou? Já o H₃PO₂ também tem três hidrogênios na fórmula,"],
    [31.06, 32.86, "mas só um é ionizável."],
    [32.86, 37.7, "Olha aqui. Esse ácido, portanto, é monoácido."],
    [38.04, 41.72, "Por fim, o ácido bórico, H₃BO₃."],
    [41.72, 43.5, "Olha a ionização dele."],
    [43.86, 46.28, "É um monoácido."],
    [46.66, 50.68, "Só para fechar, é claro que existe uma explicação química que justifica essas"],
    [50.68, 54.4, "exceções, mas o objetivo aqui é trabalhar com a regra,"],
    [54.4, 56.9, "sem detalhar muito as exceções Tá bom?"],
    [57.14, 59.96, "Vamos continuar com a classificação dos ácidos."]
  ],
  "dialogo1.7B": [
    [0.0, 2.9, "Muito bem, vamos ver se você entendeu."],
    [2.98, 5.16, "Esse ácido aqui é..."]
  ],
  "dialogo1.7R1": [
    [0.0, 2.4, "Que pena, você errou."],
    [2.86, 6.4, "Se só tem um H ionizável, é um monoácido."]
  ],
  "dialogo1.7R2": [
    [0.0, 2.58, "Que pena! Você errou."],
    [2.58, 7.82, "Nesse ácido tem dois H -ionizáveis, então é um de ácido."]
  ],
  "dialogo1.7R2H3PO2.H3BO3": [
    [0.0, 3.72, "Isso! De novo você acertou a exceção."],
    [3.72, 4.98, "Próximo exemplo."]
  ],
  "dialogo1.7R3": [
    [0.0, 2.38, "Que pena, você errou."],
    [2.38, 8.1, "Nesse ácido tem três H ionizáveis, então só pode ser um triácido."]
  ],
  "dialogo1.7R4": [
    [0.0, 2.34, "Que pena, você errou."],
    [2.34, 7.2, "Nesse ácido tem 4 H ionizáveis, então só pode ser um tetrácido."]
  ],
  "dialogo1.7REH3PO3": [
    [0.0, 2.9, "Caramba! Você acertou a exceção!"],
    [2.96, 6.86, "Esse ácido tem 3H na fórmula, mas só dois ionizam."],
    [6.86, 8.72, "Por isso é um diácido."],
    [8.72, 10.36, "Pode olhar na equação aí."]
  ],
  "dialogo1.7RH3BO3.H3PO2": [
    [0.0, 2.94, "Caramba! Você acertou a exceção!"],
    [3.1, 9.1, "Esse ácido tem 3H na fórmula, mas só um ioniza, por isso é um monoácido."],
    [9.12, 10.58, "Está ali na equação."],
    [10.58, 12.22, "Parabéns por ter notado."]
  ],
  "dialogo1.7WH3PO2.H3BO3": [
    [0.0, 2.0, "Caramba, você errou!"],
    [2.0, 4.44, "Esse ácido aí é uma exceção, tá bom?"],
    [4.44, 9.7, "Tem 3H na fórmula, mas só um ioniza, por isso é um monoácido."],
    [9.7, 11.42, "Pode olhar na equação aí."]
  ],
  "dialogo1.7WH3PO3": [
    [0.0, 5.64, "Poxa, você errou! Esse ácido tem 3H na fórmula, mas só 2 ionizam,"],
    [5.64, 7.32, "por isso é um diácido."],
    [7.32, 8.98, "Pode olhar na equação aí."]
  ],
  "dialogo1.8": [
    [0.0, 4.22, "Uma outra forma de classificar os ácidos diz respeito à sua força,"],
    [4.22, 9.3, "ou seja, precisamos saber se um ácido é fraco, forte ou moderado."],
    [9.3, 12.46, "Mas antes, vamos tirar logo uma coisa do caminho."],
    [12.52, 16.94, "A força de um ácido nada tem a ver com seu poder de corrosão."],
    [16.94, 22.42, "Ou seja, um ácido forte ou fraco não significa que ele é mais ou menos corrosivo."],
    [22.62, 27.64, "A força de um ácido tem a ver com sua capacidade de liberar íons em solução aquosa."],
    [27.64, 32.28, "Entenda assim, quanto mais fácil um ácido liberar H +,"],
    [32.28, 36.92, "mais forte ele é. Deixa eu te mostrar na prática para você entender."],
    [37.48, 41.86, "Olhe esses dois ácidos aqui na nossa bancada, o ácido clorídrico e o ácido"],
    [41.86, 46.62, "isociânico. Considere ambos puros em seus respectivos recipientes."],
    [46.7, 49.88, "Agora vem a ideia chave para você entender isso."],
    [49.88, 54.3, "Quando jogamos um ácido desses na água, nem todas as moléculas deles sofrem"],
    [54.3, 56.72, "ionização. Quer ver?"],
    [56.74, 60.26, "Vamos começar com o ácido isociânico primeiro."],
    [60.26, 63.16, "Pegue a pipeta aí e encha com o ácido ali."]
  ],
  "dialogo1.8A": [
    [0.0, 5.8, "Pronto, agora só um detalhe, considere que cada sugada da pipeta puxa somente 100"],
    [5.8, 8.0, "moléculas do ácido puro."],
    [8.0, 10.98, "Como isso é só uma simulação, a gente pode fazer isso,"],
    [10.98, 11.68, "certo?"],
    [12.02, 15.86, "Enfim, vai lá, jogue essas 100 moléculas na água."]
  ],
  "dialogo1.8B": [
    [0.0, 4.7, "Olha só que legal, das 100 moléculas de HNCO que você jogou ali,"],
    [4.7, 10.46, "somente 3 ionizaram e liberaram o H +, ou seja, o percentual de ionização desse"],
    [10.46, 13.06, "ácido é de apenas 3%."],
    [13.06, 14.66, "Isso é pouquíssimo."],
    [14.66, 20.02, "Na química, um ácido com grau de ionização de 3 % é classificado como fraco,"],
    [20.02, 20.92, "ok?"],
    [21.64, 23.6, "Agora olha que coisa curiosa."],
    [23.6, 28.84, "Apesar de fraco, o ácido isociânico é extremamente corrosivo e perigoso para de"],
    [28.84, 32.22, "saúde humana, reforçando o que falei ali no início."],
    [32.22, 36.92, "A força de um ácido tem a ver com a capacidade de liberar H⁺ em solução,"],
    [36.92, 39.16, "e não com seu poder de corrosão."],
    [39.16, 40.46, "Lembre -se disso."]
  ],
  "dialogo1.8C_v3": [
    [0, 3.08, "Muito bem, agora vamos pro ácido clorídrico."],
    [3.28, 7.84, "Repare que, puro, ele é um gás, ou seja, não dá pra usar a pipeta."],
    [8.24, 12.36, "Vamos precisar de um aparelho mais sofisticado, tipo este aqui."],
    [13.26, 17.52, "Pronto, basta apertar aquele botão ali pra abrir a tubulação e borbulhar"],
    [17.68, 20.96, "exatamente 100 moléculas de HCl na água."],
    [21.2, 23.2, "Vamos ver quantas se ionizam."]
  ],
  "dialogo1.8C": [
    [0.0, 4.88, "Muito bem, vamos trocar a água, e agora vamos para o ácido clorídrico aqui."],
    [5.02, 9.22, "Repare que puro ele é gasoso, ou seja, não dá para usar uma pipeta para misturá -lo"],
    [9.22, 12.82, "na água. Vamos precisar de um aparato mais sofisticado,"],
    [12.82, 14.2, "tipo esse aqui."],
    [14.66, 19.26, "Pronto, basta apertar aquele botão bem ali para abrir a tubulação e borbulhar as"],
    [19.26, 24.6, "exatas 100 moléculas de HCl na água, só para a gente ver quantas vão ionizar."]
  ],
  "dialogo1.8D_v4": [
    [0, 4.24, "Olha que legal a quantidade de H⁺ que esse ácido libera na água,"],
    [4.32, 6.96, "com a mesma quantidade de moléculas misturadas!"],
    [7.92, 11.76, "Vamos aos números: das 100 moléculas borbulhadas na água,"],
    [11.84, 13.92, "92 se ionizaram."],
    [14.08, 19.36, "Ou seja, o grau de ionização desse ácido é de 92%!"],
    [19.44, 21.36, "Por isso, ele é um ácido forte!"],
    [22.23, 26.32, "E aí, deu pra sacar por que esse ácido é mais forte que o outro?"],
    [26.44, 32.32, "Ambos ionizam, mas, pra mesma quantidade de moléculas, o HCl ioniza mais."],
    [32.4, 33.92, "Por isso, é mais forte."]
  ],
  "dialogo1.8E_v3": [
    [0, 4.64, "Tá, agora, deixa eu te mostrar a convenção que os químicos usam pra classificar"],
    [4.68, 7.63, "a força dos ácidos pelo grau de ionização."],
    [8.96, 13.28, "Como você já deve ter reparado, ele é representado pela letra grega α."],
    [14.38, 18.0, "Se o α for menor que 5%, o ácido é fraco."],
    [18.8, 23.04, "Se ficar entre 5% e 50%, ele é moderado."],
    [23.68, 28.4, "E, se o α for maior que 50%, o ácido é forte."],
    [28.8, 29.52, "É isso!"]
  ],
  "dialogo1.8E": [
    [0.0, 4.96, "Tá, agora deixe -me te mostrar a convenção química que decide a força dos ácidos com"],
    [4.96, 8.74, "base no grau de ionização, que, como você já deve ter notado,"],
    [8.74, 11.6, "é representado pela letra grega α."],
    [11.68, 15.98, "Se o percentual de ionização for menor ou igual a 5%,"],
    [15.98, 18.28, "dizemos que o ácido é fraco."],
    [18.28, 24.44, "Já se o grau de ionização estiver entre 5 % e 50%, ele é considerado moderado."],
    [24.44, 30.74, "E se o grau de ionização for maior que 50%, dizemos que o ácido é forte."],
    [30.94, 33.0, "É isso. Simples assim."]
  ],
  "dialogo1.8F_v3": [
    [0, 5.32, "Muito bem! Matematicamente, usamos o α pra determinar a força dos ácidos."],
    [5.52, 9.28, "E a lupa aqui é uma forma lúdica de estimar a força deles,"],
    [9.4, 14.04, "mas não esqueça que mostrar os íons na solução é só um recurso didático."],
    [14.24, 16.64, "Na prática, eles são invisíveis!"],
    [17.73, 23.6, "Então, como os químicos sabem se um ácido liberou mais ou menos íons pra classificar a força dele?"],
    [24.61, 27.32, "Será que um indicador ácido-base resolve?"],
    [27.84, 30.64, "Até dá pra ter uma ideia usando indicadores,"],
    [30.72, 35.2, "mas tem um jeito bem mais direto e visual de comparar a força dos ácidos:"],
    [35.32, 39.2, "é só medir a condutibilidade elétrica deles em solução!"],
    [39.27, 40.88, "E sabe o que é mais legal?"],
    [40.96, 44.64, "Foi justamente estudando a condutibilidade elétrica das soluções"],
    [44.72, 48.0, "que o próprio Arrhenius chegou à ideia dos íons!"],
    [48.14, 50.48, "Tá, mas como a gente faz isso?"],
    [50.56, 54.4, "É bem simples: a gente vai precisar de um aparelho como este aqui."]
  ],
  "dialogo1.8F": [
    [0.0, 5.1, "Muito bem, mas você lembra que mostrar os íons em solução é só um recurso didático,"],
    [5.1, 10.22, "né? Na prática, eles são invisíveis, do tamanho de átomos."],
    [10.52, 15.04, "Mas então, como é que os químicos sabem se liberou mais ou menos íons para"],
    [15.04, 18.42, "classificar os ácidos com base no grau de ionização?"],
    [18.9, 21.86, "Será que um indicador ácido -base faz isso?"],
    [22.2, 26.96, "Olha, até dá para determinar a quantidade de íons usando indicadores desse tipo,"],
    [26.96, 32.42, "mas tem um método muito mais simples, direto e bem visual para testar a força de um"],
    [32.42, 37.4, "ácido. Basta medir a condutibilidade elétrica dele na solução."],
    [38.24, 40.58, "Tá, mas como a gente faz isso?"],
    [40.74, 45.32, "É bem simples, a gente vai precisar de um aparelho como esse bem aqui."]
  ],
  "dialogo1.8G": [
    [0.0, 4.08, "Note que tem uma lâmpada aqui que está conectado a uma fonte de energia,"],
    [4.08, 7.46, "e bem aqui tem dois eletrodos fixos."],
    [7.46, 8.72, "A lógica é simples."],
    [8.72, 11.02, "Primeiro você vai ligar o circuito ali."]
  ],
  "dialogo1.8G1": [
    [0.0, 5.02, "Certo, agora você aperta aqui para escolher um dos ácidos da lista para testar."]
  ],
  "dialogo1.8G2": [
    [0.0, 4.36, "Agora você aperta aqui no suporte para baixar o eletrodo no líquido."]
  ],
  "dialogo1.8G3": [
    [0.0, 5.5, "Perfeito! A intensidade do brilho da lâmpada dá uma pista sobre a força do ácido."],
    [5.5, 8.72, "Teste outras substâncias aí e veja você mesmo!"]
  ],
  "dialogo1.8H": [
    [0.0, 1.32, "Muito bem, meu querido."],
    [1.32, 4.78, "Falta só mais uma coisa para falar sobre força dos ácidos."],
    [4.86, 8.42, "Você sabia que tem um jeito bem simples de estimar a força deles,"],
    [8.42, 12.66, "sem precisar do grau de ionização ou do teste de condutibilidade?"],
    [13.34, 17.18, "Sim, dá para saber isso só olhando para a fórmula do ácido."],
    [17.18, 19.04, "É isso que vou te mostrar agora."],
    [19.04, 20.3, "Clica no Play aí."]
  ],
  "dialogo1.8I": [
    [0.0, 4.02, "Certo, vamos ver como estima a força do ácido pela fórmula."],
    [4.02, 5.86, "Vamos começar pelos hidrácidos."],
    [5.86, 8.32, "Os fortes primeiro, são eles."],
    [8.32, 11.04, "Ácido clorídrico, HCl."],
    [11.04, 13.66, "Ácido bromídrico, HBr."],
    [13.66, 16.26, "E ácido iodídrico, Hi."],
    [16.32, 20.38, "Pronto, esses são os hidrácidos fortes."],
    [20.38, 25.36, "Moderados agora. Na verdade, tem apenas um hidrácido moderado."],
    [25.36, 28.04, "É o ácido fluorídrico, HF."],
    [28.04, 29.66, "Só esse mesmo."],
    [30.6, 33.32, "Por fim, os hidrácidos fracos."],
    [33.32, 37.0, "Tirando os quatro mencionados acima, todo o resto é fraco."],
    [37.0, 38.84, "Veja alguns exemplos aqui."]
  ],
  "dialogo1.8I1": [
    [0.0, 3.26, "É isso! Vamos para os oxiácidos agora!"]
  ],
  "dialogo1.8J": [
    [0.0, 4.56, "Pros oxiácidos, tem um macete bem legal para prever a força deles."],
    [4.56, 8.76, "Basta subtrair o número de oxigênios na fórmula pelo número de hidrogênios"],
    [8.76, 11.92, "ionizáveis. Sim, é só isso mesmo."],
    [11.92, 14.08, "Agora vamos para os resultados."],
    [14.34, 18.92, "Se a subtração der 3 ou 2, dizemos que o ácido é forte."],
    [20.1, 24.0, "Se a diferença der 1, dizemos que o ácido é moderado."],
    [25.06, 28.58, "Já se a subtração der zero, dizemos que o ácido é fraco."],
    [28.58, 31.0, "É isso, facinho, né?"]
  ],
  "dialogo1.8K_v2": [
    [0.0, 3.92, "Certo, vamo treinar com um exemplo: o ácido sulfúrico aqui."],
    [4.88, 9.24, "Repare que ele tem 4 oxigênios e 2 hidrogênios ionizáveis."],
    [9.36, 14.72, "Ou seja, 4... menos 2… é igual a... 2! Pronto!"],
    [15.44, 19.76, "E, quando a diferença é 3 ou 2, o ácido é…"]
  ],
  "dialogo1.8KR_v2": [
    [0.0, 2.8, "Forte, isso mesmo. Parabéns!"]
  ],
  "dialogo1.8KW_v3": [
    [0.0, 2.16, "Opa, calma aí..."],
    [2.3, 4.88, "Olha de novo pra nossa tabela ali em cima:"],
    [4.96, 8.48, "a gente já fez a conta, e a diferença deu 2."],
    [8.62, 12.16, "Agora é só procurar na tabela a linha em que a diferença é 2,"],
    [12.2, 14.56, "e ver qual força tá do lado dela."],
    [14.63, 15.52, "Tenta de novo!"]
  ],
  "dialogo1.8L_v2": [
    [0.0, 3.92, "Agora, veja este outro exemplo: o ácido fosfórico."],
    [4.0, 8.32, "Agora são 4 oxigênios e 3 hidrogênios ionizáveis."],
    [8.36, 12.92, "Ou seja: 4… menos 3… dá… 1!"],
    [13.57, 17.44, "E, quando a diferença dá 1, o ácido é o quê, mesmo?"]
  ],
  "dialogo1.8LR_v2": [
    [0.0, 1.12, "É isso mesmo!"]
  ],
  "dialogo1.8LW_v2": [
    [0.0, 2.16, "Hmm, não é bem isso."],
    [2.56, 4.88, "Olha de novo pra nossa tabela ali em cima:"],
    [5.27, 8.4, "a gente já fez a conta, e a diferença deu 1."],
    [8.86, 12.48, "Agora é só procurar na tabela a linha em que a diferença é 1,"],
    [12.56, 14.8, "e ver qual força tá do lado dela."],
    [15.11, 16.0, "Tenta de novo!"]
  ],
  "dialogo1.8M_v2": [
    [0.0, 4.32, "Agora, vamos pro último exemplo: o ácido hipocloroso aqui."],
    [4.56, 8.96, "Repare que ele tem só 1 oxigênio e 1 hidrogênio ionizável."],
    [9.0, 14.08, "Ou seja: 1… menos 1… dá… zero! Pronto…"],
    [14.15, 16.96, "Quando a diferença é zero, o ácido é…"]
  ],
  "dialogo1.8MR_v2": [
    [0.0, 3.76, "Perfeito: fraco! Parabéns, você entendeu!"],
    [4.76, 8.6, "Sobre classificação de ácidos, é basicamente isso…"],
    [8.68, 14.92, "No próximo tópico, vamos aprender a dar nome a esses ácidos, que é a última parte deste aplicativo."],
    [15.48, 20.28, "Mas, antes, toque no quiz ali pra gente ver o quanto você aprendeu neste tópico."]
  ],
  "dialogo1.8MW_v2": [
    [0.0, 1.76, "Hmm, quase!"],
    [2.22, 4.72, "Olha de novo pra nossa tabela ali em cima:"],
    [4.8, 8.24, "a gente já fez a conta, e a diferença deu zero."],
    [8.38, 11.76, "Agora procura na tabela a linha em que a diferença é zero,"],
    [11.8, 14.16, "e vê qual força tá do lado dela."],
    [14.23, 15.12, "Tenta de novo!"]
  ],
  "dialogo1.8h2o": [
    [0.0, 1.64, "Olha que interessante!"],
    [1.74, 4.48, "A água pura não acende a lâmpada."],
    [4.48, 8.42, "Isso ocorre porque ela não tem íons detectáveis pelo aparelho."],
    [8.42, 11.28, "Sem íons, sem condutibilidade."]
  ],
  "dialogo1.9_v4": [
    [0.14, 2.8, "Uuufffaa… Chegamos à última parte!"],
    [3.51, 6.56, "Falta só aprender as regras de nomenclatura dos ácidos,"],
    [6.64, 8.8, "usando a fórmula química como base."],
    [8.88, 12.4, "E, claro, vou ser o mais direto possível pra não demorar."],
    [12.48, 14.32, "Vamos começar pelos hidrácidos!"],
    [14.71, 17.36, "Pra esses ácidos, a regra é a seguinte:"],
    [17.52, 23.04, "ácido + o nome do elemento, ou do grupo, ligado ao H + ídrico."],
    [23.12, 24.16, "Pronto! Só isso!"],
    [24.64, 27.48, "Vamos fazer um exemplo: o HCl aqui."],
    [27.68, 32.08, "Pela regra, fica: ácido… cloro… mais ídrico…"],
    [32.16, 34.0, "Ácido clorídrico! Tá aí!"]
  ],
  "dialogo1.9": [
    [0.0, 2.78, "Ufff, chegamos ao final."],
    [2.94, 7.1, "A última coisa que falta são as regras de nomenclatura para os ácidos,"],
    [7.1, 9.6, "usando como base a fórmula química."],
    [9.6, 13.4, "E, claro, vou ser o mais direto possível para não demorar."],
    [13.46, 15.96, "Vamos começar com os hidrácidos."],
    [17.8, 20.9, "Para esses ácidos, usamos a seguinte regra."],
    [20.9, 25.72, "Dizemos ácido mais nome do ânion que vai formar mais ídrico."],
    [25.72, 27.54, "Pronto, só isso."],
    [28.1, 30.42, "Vamos fazer um exemplo."],
    [30.42, 37.3, "O HCl aqui. Pela regra fica ácido, cloro, mais ídrico."],
    [37.3, 39.6, "Ácido clorídrico. Tá aí!"]
  ],
  "dialogo1.9B_v3": [
    [0.0, 2.4, "Certo, vamo fazer outro exemplo:"],
    [2.48, 4.96, "o HBr aqui…"],
    [5.08, 6.72, "Como fica o nome dele pela regra?"],
    [7.43, 11.52, "Vamos lá: ácido… bromo… mais ídrico…"],
    [11.56, 14.88, "bromídrico. Ácido bromídrico! Pegou?!"]
  ],
  "dialogo1.9B": [
    [0.0, 1.92, "Vamos fazer outro exemplo."],
    [2.02, 6.94, "O HBr aqui. Como fica o nome dele pela regra?"],
    [6.94, 9.34, "Vamos lá. Ácido,"],
    [9.84, 14.78, "bromo, mais ídrico, bromídrico."],
    [14.8, 16.38, "Ácido -bromídrico."],
    [16.38, 17.24, "Pegou?"]
  ],
  "dialogo1.9C_v4": [
    [0.0, 3.2, "Vamos pra mais um exemplo: o HCN agora…"],
    [4.0, 9.0, "Aqui, o H tá ligado a um grupo, o CN, que se chama ciano."],
    [9.12, 14.44, "Então fica: ácido… ciano… mais ídrico… cianídrico."],
    [14.56, 16.88, "Ácido cianídrico! Legal, né?"]
  ],
  "dialogo1.9D_v3": [
    [0.0, 1.36, "Por enquanto tá fácil, né?"],
    [1.84, 5.2, "Vamos pro último exemplo: H₂S."],
    [5.75, 8.04, "Pela regra… ácido…"],
    [8.32, 13.68, "O S aqui é o enxofre, mas, na nomenclatura, a gente usa o nome dele em latim, tá?"],
    [14.08, 15.44, "O nome é sulfur."],
    [15.76, 19.12, "Então fica: ácido… sulf… ídrico."],
    [19.6, 21.6, "Ácido sulfídrico! É isso!"],
    [22.31, 25.04, "Tá, agora vamos ver a regra pros oxiácidos."],
    [25.36, 27.2, "Toque na tela aí pra gente continuar."]
  ],
  "dialogo1.9C": [
    [0.0, 1.74, "Vamos para mais um exemplo?"],
    [1.74, 3.84, "O HCN aqui."],
    [5.64, 7.2, "Vamos para a regra."],
    [7.2, 8.12, "Ácido,"],
    [8.52, 10.5, "o CN é o grupo ciano,"],
    [10.96, 12.56, "mais ídrico,"],
    [12.9, 15.8, "cianhídrico, ácido cianhídrico."],
    [15.8, 16.96, "Legal, né?"]
  ],
  "dialogo1.9D": [
    [0.0, 1.72, "Por enquanto, está fácil, não é?"],
    [1.72, 5.82, "Vamos para o último exemplo, H₂S."],
    [6.98, 12.82, "Pela regra, ácido, o S aqui é o enxofre, mas a gente usa o nome dele em latim na"],
    [12.82, 17.44, "nomenclatura, tá? O nome é sulfur, então fica ácido,"],
    [17.44, 22.5, "sulfur, ídrico, ácido sulfídrico, é isso."],
    [23.44, 27.76, "Tá, agora vamos ver a regra para os oxiácidos, dá o play ali."]
  ],
  "dialogo1.9E_v3": [
    [0.0, 4.56, "Muito bem… A regra pros oxiácidos é um pouco mais complicada,"],
    [4.64, 9.12, "porque não dá pra usar a mesma pra todos, como a gente faz com os hidrácidos."],
    [9.74, 14.32, "Isso porque o mesmo elemento pode formar vários oxiácidos diferentes,"],
    [14.48, 16.88, "dependendo do número de oxigênios na molécula."],
    [17.66, 19.64, "Olha o caso do cloro, por exemplo."],
    [20.16, 25.04, "Repare que o mesmo elemento central forma quatro oxiácidos diferentes!"],
    [25.43, 29.36, "E agora? Como fica a regra de nomenclatura pra casos como esse?"]
  ],
  "dialogo1.9E": [
    [0.0, 4.06, "Muito bem, a regra para os oxiácidos é um pouco mais complicada,"],
    [4.06, 8.46, "porque não dá para usar a mesma para todos, como a gente faz com os hidrácidos."],
    [8.46, 13.08, "Isso porque o mesmo elemento pode formar vários oxiácidos diferentes,"],
    [13.08, 16.48, "a depender do número de oxigênios na molécula."],
    [16.48, 18.78, "Olhe o caso do cloro, por exemplo."],
    [18.9, 23.76, "Repare que o mesmo elemento central forma quatro oxiácidos diferentes."],
    [26.34, 30.06, "E agora, como fica a regra de nomenclatura?"]
  ],
  "dialogo1.9F": [
    [0.0, 4.56, "Bom, para resolver esse problema, os químicos criaram um sistema de nomenclatura"],
    [4.56, 8.0, "baseado no número de oxidação do átomo central."],
    [8.28, 10.68, "Sim, é isso mesmo que você ouviu."],
    [10.68, 15.14, "A gente vai precisar fazer cálculo de NOX para dar nome aos oxiácidos."],
    [15.14, 18.88, "Dá um pouquinho de trabalho, mas você vai ver que é bem facinho."],
    [19.24, 24.56, "E, assim, não vamos aprofundar nos conceitos de NOX porque o assunto nem é esse."],
    [24.56, 29.54, "Vamos usar um sistema de cálculo bem objetivo só para a gente aprender a dar mesmo,"],
    [29.54, 30.42, "tá bom?"],
    [30.76, 34.9, "Tá, vamos lá. Vamos começar com esse exemplo aqui, o HCl,"],
    [34.9, 35.5, "ó."]
  ],
  "dialogo1.9F_v6": [
    [0.0, 2.0, "Bom, pra resolver esse problema,"],
    [2.04, 6.96, "a gente vai usar o número de oxidação, o NOX, do átomo central…"],
    [7.04, 9.68, "Sim… é isso mesmo que você ouviu…"],
    [9.76, 14.24, "a gente vai precisar calcular o NOX pra dar nome aos oxiácidos."],
    [14.8, 18.48, "Dá um pouquinho de trabalho, mas você vai ver que é bem facinho."],
    [18.56, 23.04, "E, como o assunto aqui não é NOX, não vamos aprofundar o conceito."],
    [23.12, 25.84, "Vamos usar um jeito de calcular bem objetivo,"],
    [25.92, 27.84, "só pra aprender a dar nome mesmo, tá bom?!"],
    [28.63, 32.0, "Tá, vamos lá! Vamos começar por este exemplo aqui:"],
    [32.04, 33.68, "o HClO."]
  ],
  "dialogo1.9G_v7": [
    [0.0, 3.68, "Pra calcular o NOX do elemento central, que aqui é o cloro,"],
    [3.72, 8.48, "a gente usa os elementos das pontas, que nos oxiácidos são sempre os mesmos:"],
    [8.52, 10.32, "o hidrogênio e o oxigênio."],
    [10.88, 13.2, "Agora vem a parte importante:"],
    [13.27, 17.92, "O NOX do oxigênio nos ácidos é, via de regra, −2."],
    [18.16, 19.36, "Guarde essa informação."],
    [20.0, 23.44, "Já o hidrogênio aqui na frente é sempre +1."],
    [23.58, 26.4, "Pronto! Agora dá pra calcular o NOX do cloro,"],
    [26.48, 30.64, "porque a soma das cargas totais numa molécula é sempre zero!"],
    [30.72, 35.92, "Então… que número precisamos colocar aqui em cima do cloro pra que a soma dê zero?"]
  ],
  "dialogo1.9G": [
    [0.0, 3.78, "Para calcular o NOX do elemento central, que aqui é o cloro,"],
    [3.78, 8.38, "precisamos da carga total dos extremos aqui, que nos óxiaácidos são sempre os"],
    [8.38, 11.3, "mesmos, o hidrogênio e o oxigênio."],
    [11.64, 14.42, "Certo, agora vem a parte importante."],
    [14.42, 18.68, "O NOX do oxigênio nos ácidos é via de regra, menos 2."],
    [18.68, 20.36, "Guarde essa informação."],
    [20.46, 23.84, "Já o hidrogênio aqui na frente é sempre mais 1."],
    [23.94, 29.04, "Pronto, agora o NOX do cloro pode ser calculado porque a soma das cargas totais em"],
    [29.04, 31.5, "qualquer molécula é sempre zero."],
    [31.74, 36.16, "Então, qual o número precisamos colocar aqui em cima do cloro para que a soma desses"],
    [36.16, 37.66, "números seja zero?"]
  ],
  "dialogo1.9GR": [
    [0.0, 6.38, "Exato! Mais um aqui com mais um aqui dá mais dois, com menos dois daqui dá zero."],
    [6.38, 10.12, "Então está certo, o NOX aqui só pode ser mais um."]
  ],
  "dialogo1.9GW": [
    [0.0, 1.88, "Calma, vamos pensar."],
    [1.88, 6.68, "O oxigênio aqui é menos 2, o hidrogênio aqui é mais 1."],
    [6.68, 10.54, "Para a soma ser zero, aqui só pode ser mais 1."],
    [10.58, 12.28, "Vamos somar para ver."],
    [12.36, 15.76, "Mais 1 aqui com mais 1 aqui dá mais 2."],
    [15.76, 18.16, "Com menos 2 daqui dá zero."],
    [18.16, 22.46, "Então está certo. O NOX aqui só pode ser mais 1."]
  ],
  "dialogo1.9H": [
    [0.0, 4.74, "Muito bem, com o valor do NOX calculado, a gente vai precisar de uma tabela para dar"],
    [4.74, 8.4, "nome ao ácido, mas a gente vai construir essa tabela juntos."],
    [8.4, 10.76, "Você vai ver que é bem simples."],
    [10.76, 12.02, "Vamos lá!"],
    [12.9, 17.7, "O NOX do elemento central em ácidos varia de mais 1 até mais 7."],
    [17.7, 21.86, "De mais 1 até mais 4, a gente diz que o NOX é..."],
    [21.86, 22.78, "baixo."],
    [23.94, 28.0, "E quando o NOX é baixo, a terminação do nome será OSO."],
    [28.0, 32.18, "Pegou? E se além de baixo forem os menores NOX possíveis,"],
    [32.18, 37.16, "ou seja, mais um e mais dois, a gente coloca o prefixo hypo."],
    [38.1, 42.82, "Agora se o NOX for mais cinco até mais sete, a gente diz que ele é alto."],
    [42.82, 47.14, "Quando o NOX é alto, a terminação do nome é ICO."],
    [48.3, 52.34, "Se além de alto for o maior possível, ou seja, mais sete,"],
    [52.34, 57.36, "a gente coloca o sufixo hiper ou per, sendo o per mais usado."],
    [57.36, 61.94, "Pronto! É isso! Agora vamos usar a tabela aí para dar nome para o ácido."],
    [61.94, 63.24, "É só dar o Play."]
  ],
  "dialogo1.9H1": [
    [0.0, 4.06, "Pronto, agora vamos usar a tabela para dar nome ao ácido."],
    [4.06, 6.82, "O NOX do cloro calculado é mais 1."],
    [6.82, 9.32, "Esse NOX é alto ou baixo?"]
  ],
  "dialogo1.9H1R": [
    [0.0, 4.3, "Bom, se é baixo, então a terminação é oso, certo?"]
  ],
  "dialogo1.9H1W": [
    [0.0, 2.3, "Calma, olhe para a tabela aí."],
    [2.3, 4.82, "O NOX do cloro na molécula é mais 1."],
    [4.82, 8.7, "De mais 1 até mais 4, o NOX é considerado baixo."],
    [8.7, 11.64, "E se é baixo, a terminação é osu, né?"]
  ],
  "dialogo1.9H2": [
    [0.0, 4.42, "Tá. Além de baixo, tá entre os menores NOX possíveis?"]
  ],
  "dialogo1.9H2R": [
    [0.0, 5.54, "Muito bem, mais um e mais dois são os menores NOX possíveis,"],
    [5.58, 8.12, "então a gente põe o prefixo HIPO."]
  ],
  "dialogo1.9H2W": [
    [0.0, 1.96, "Peraí, olha a tabela."],
    [1.96, 5.06, "Os NOX mais baixos são mais 1 e mais 2."],
    [5.06, 10.52, "No caso do cloro aí deu mais 1, ou seja, nesse caso tem o prefixo HIPO."]
  ],
  "dialogo1.9H3": [
    [0.0, 3.3, "Então, pronto! Agora vamos dar nome à substância."],
    [3.3, 7.68, "O nome dela é... é ácido cloro."],
    [7.68, 11.56, "Aí tem o prefixo hypo e o sufixo oso."],
    [11.86, 13.62, "Ácido hipocloroso."],
    [13.7, 15.72, "É isso! Conseguimos!"]
  ],
  "dialogo1": [
    [0.0, 5.14, "Parte 1. O que são substâncias inorgânicas?"],
    [6.84, 11.68, "Até hoje, desde que a química se consolidou como ciência por volta de 1800,"],
    [11.68, 16.62, "os químicos já isolaram e catalogaram em laboratórios mundo afora dezenas de milhões"],
    [16.62, 18.36, "de substâncias químicas."],
    [18.36, 22.54, "E, para facilitar o estudo, eles decidiram dividir esse mundo gigante em dois"],
    [22.54, 27.0, "grandes grupos. As substâncias orgânicas, que, para simplificar,"],
    [27.0, 29.62, "são aquelas que têm o carbono como elemento principal."],
    [29.62, 34.48, "e as substâncias inorgânicas, que reúnem todas as outras combinações da tabela"],
    [34.48, 35.66, "periódica."]
  ],
  "dialogo2": [
    [0.0, 4.0, "Próximo exemplo, H₃PO₄."],
    [5.18, 8.94, "Antes de dar nome, precisamos do NOX do elemento central,"],
    [8.94, 11.26, "nesse caso, o fósforo aqui."],
    [11.26, 12.64, "Vamos lá!"],
    [12.98, 17.82, "O oxigênio aqui é menos 2, só que tem 4 oxigênios na molécula,"],
    [17.82, 21.36, "ou seja, menos 2 vezes 4."],
    [21.36, 27.24, "Isso dá menos 8. Carga total do oxigênio é menos 8."],
    [27.48, 34.02, "O hidrogênio tem nox fixo nos ácidos, mais um, só que são três hidrogênios aqui,"],
    [34.02, 39.06, "ou seja, mais um vezes três é três."],
    [39.14, 42.88, "Pronto, falta só o nox do fósforo."],
    [42.88, 47.8, "Sabendo que a soma aqui em cima deve ser zero, qual deve ser o nox do fósforo?"]
  ],
  "dialogo2_v5": [
    [0.00, 3.00, "Tá, vamo continuar aplicando nos exemplos a seguir."],
    [3.20, 6.40, "O próximo é o H₃PO₄."],
    [7.49, 12.24, "Antes de dar o nome, precisamos do NOX do elemento central, que aqui é o fósforo."],
    [12.56, 18.48, "Vamos lá: o oxigênio é menos 2. Só que tem 4 oxigênios na molécula…"],
    [18.52, 23.36, "Ou seja… menos 2 vezes 4… dáááá… menos 8!"],
    [23.40, 26.88, "A carga total dos oxigênios é menos 8!"],
    [26.96, 30.64, "O hidrogênio tem NOX fixo nos ácidos: mais 1."],
    [30.67, 36.32, "Só que são 3 hidrogênios, ou seja, mais 1 vezes 3 ééééé… mais 3!"],
    [36.36, 39.20, "Pronto… Falta só o NOX do fósforo."],
    [39.28, 43.36, "Sabendo que a soma tem que dar zero, qual deve ser o NOX do fósforo?"]
  ],
  "dialogo2A": [
    [0.0, 4.22, "Muito bem, agora vamos usar a tabela para dar nome ao ácido."],
    [5.5, 8.48, "O NOX do fósforo calculado é mais 5."],
    [8.48, 10.98, "Esse NOX é alto ou baixo?"]
  ],
  "dialogo2A_v2": [
    [0, 3.84, "Muito bem, agora vamos usar a tabela pra dar nome ao ácido."],
    [4.79, 9.84, "O NOX do fósforo é mais 5. Esse NOX é alto ou baixo?"]
  ],
  "dialogo2AR": [
    [0.0, 4.52, "Certo, se é alto pela tabela, a terminação é ICO."]
  ],
  "dialogo2AR_v2": [
    [0, 4.48, "Certo! Se é alto, pela tabela, a terminação é ICO."]
  ],
  "dialogo2AW": [
    [0.0, 1.86, "Calma, olhe para a tabela."],
    [1.86, 5.1, "De mais 5 em diante, o NOX é considerado alto."],
    [5.1, 7.72, "E se é alto, a terminação é ícone, não é?"]
  ],
  "dialogo2AW_v2": [
    [0, 5.52, "Calma, olhe a tabela: de mais 5 em diante, o NOX é considerado alto."],
    [5.64, 8.8, "E, se é alto, a terminação é ICO, não é?"]
  ],
  "dialogo2B": [
    [0.0, 3.1, "Além de alto, é o maior NOX possível?"]
  ],
  "dialogo2B_v2": [
    [0, 3.6, "E, além de alto, é o maior NOX possível?"]
  ],
  "dialogo2BR": [
    [0.0, 5.08, "Perfeito! E se não é o maior NOX possível, então não tem prefixo."]
  ],
  "dialogo2BR_v2": [
    [0, 4.88, "Perfeito! Se não é o maior NOX possível, não tem prefixo!"]
  ],
  "dialogo2BW": [
    [0.0, 1.9, "Não, olha direito!"],
    [1.9, 7.0, "O NOX do fósforo é mais 5 e o maior NOX é mais 7."],
    [7.0, 9.56, "Logo, não tem o prefixo hiper."]
  ],
  "dialogo2BW_v2": [
    [0, 6.32, "Não, olha direito: o NOX do fósforo é mais 5, e o maior é mais 7."],
    [6.44, 8.32, "Então não tem o prefixo HIPER."]
  ],
  "dialogo2C": [
    [0.0, 5.0, "Então, pronto! Pela tabela, descobrimos que não tem prefixos ipo nem hiper,"],
    [5.0, 7.7, "e a terminação é icu."],
    [7.94, 15.42, "Agora o nome é ácido fósforo icu."],
    [15.42, 18.22, "Fosfórico. Ácido fosfórico."],
    [18.22, 21.66, "É isso! Está aí mais um nome de oxiácido."]
  ],
  "dialogo2C_v2": [
    [0, 3.84, "Então pronto! Pela tabela, descobrimos que não tem prefixo,"],
    [3.92, 7.2, "nem HIPO nem HIPER, e a terminação é ICO."],
    [7.98, 15.52, "Agora, o nome… ééééé… ácido… fósforo… ico… fosfórico!"],
    [15.84, 17.04, "Ácido fosfórico!"],
    [17.52, 20.48, "É isso! Tá aí mais um nome de oxiácido."]
  ],
  "dialogo2R": [
    [0.0, 2.42, "Exatamente! Pronto!"],
    [2.42, 4.6, "Você calculou o NOX do fósforo."],
    [4.6, 5.76, "Mais 5!"]
  ],
  "dialogo2R_v2": [
    [0, 4.8, "Exatamente! Você calculou o NOX do fósforo: mais 5!"]
  ],
  "dialogo2W": [
    [0.0, 4.42, "Tá, você não entendeu bem o cálculo do NOX, então vou te dar uma solução rápida para"],
    [4.42, 5.84, "você não errar mais."],
    [5.84, 10.66, "É assim, pega o número de oxigênios na molécula e multiplica por 2,"],
    [10.66, 15.8, "ou seja, 4 vezes 2, isso dá 8."],
    [15.8, 21.52, "Aí você subtrai do número de hidrogênios aqui, 8 menos 3 dá 5."],
    [21.52, 24.36, "Pronto, tá aí o NOX do elemento central."],
    [24.36, 25.56, "Legal, né?"]
  ],
  "dialogo2W_v2": [
    [0, 4.32, "Tá, deixa eu te dar um atalho pra você não errar mais. É assim:"],
    [4.4, 8.08, "Pega o número de oxigênios na molécula e multiplica por 2."],
    [8.24, 15.32, "Ou seja, 4… vezes 2… dá… 8! Depois, subtrai o número de hidrogênios."],
    [15.52, 22.56, "8 menos 3 dá… 5! Pronto, tá aí o NOX do fósforo: mais 5! Legal, né?"]
  ],
  "dialogo3_v3": [
    [0.00, 4.00, "Ok, vamos pra mais um exemplo: o HIO₄."],
    [4.72, 6.80, "Vamos começar pelo NOX do iodo."],
    [7.42, 9.84, "Mas ó, deixa eu te dar um atalho pro NOX."],
    [10.24, 15.68, "É útil e muito prático, mas só funciona pra oxiácidos com um único átomo central"],
    [15.92, 18.00, "e é beeeeemmm fácil:"],
    [18.07, 22.72, "É assim: pega o número de oxigênios na molécula e multiplica por 2…"],
    [22.80, 27.44, "depois, subtrai o número de hidrogênios. Só isso! Bora testar?"]
  ],
  "dialogo3N": [
    [0, 5.92, "Aqui tem 4 oxigênios. 4… vezes 2… dá… 8!"],
    [6.7, 10.32, "Agora, subtrai o número de hidrogênios: aqui só tem um."],
    [10.8, 16.88, "8… menos 1… dá… 7! Pronto, tá aí o NOX do iodo: mais 7."],
    [17.2, 18.32, "Rápido e prático!"],
    [19.1, 23.12, "Agora, vamos pro nome, mas, desta vez, sem a tabela, tá bom?"]
  ],
  "dialogo3A_v2": [
    [0, 5.04, "O NOX do iodo é mais 7. Esse NOX é alto ou baixo?"]
  ],
  "dialogo3AR_v2": [
    [0, 4.72, "Certo! Se é alto, lembre-se: a terminação é ICO."]
  ],
  "dialogo3AW_v4": [
    [0, 5.68, "Calma, vamos lembrar: de mais 5 em diante, o NOX é considerado alto."],
    [5.84, 9.52, "E, se o NOX é alto, a terminação é ICO, não é?"]
  ],
  "dialogo3B_v2": [
    [0, 3.6, "E, além de alto, é o maior NOX possível?"]
  ],
  "dialogo3BR_v2": [
    [0, 5.12, "Perfeito! Se é o maior NOX possível, usamos o prefixo HIPER, né?"],
    [5.71, 11.12, "Prooonto… Já temos tudo pra dar nome ao ácido: prefixo HIPER e terminação ICO!"],
    [11.75, 18.32, "O nome dele é ácido… hiper… iodo… ico… Ácido hiperiódico! Tá aí!"],
    [19.03, 23.6, "Só um detalhe: no lugar de HIPER, é muito mais comum usar PER."],
    [23.68, 28.08, "Por isso, ele é mais conhecido como ácido periódico. Legal, né?"]
  ],
  "dialogo3BW_v4": [
    [0.24, 6.72, "Não, pensa bem: o NOX do iodo é mais 7, e esse é o maior NOX possível!"],
    [6.84, 10.08, "Então tem o prefixo HIPER, né? Muito bem…"],
    [10.12, 14.56, "Já temos tudo pra dar nome ao ácido: prefixo HIPER e terminação ICO!"],
    [15.19, 21.44, "O nome dele é ácido… hiper… iodo… ico… Ácido hiperiódico! Tá aí!"],
    [22.16, 26.64, "Só um detalhe: no lugar de HIPER, é muito mais comum usar PER."],
    [26.72, 30.08, "Por isso, ele é mais conhecido como ácido periódico."]
  ],
  "dialogo3": [
    [0.0, 4.22, "Ok, vamos para mais um exemplo, o H e O₄."],
    [4.22, 6.62, "Vamos começar pelo NOX do iodo."],
    [8.08, 10.78, "Certo, deixa eu te dar um atalho para o NOX."],
    [10.78, 14.6, "É útil e muito prático, mas só funciona para ácidos."],
    [14.6, 16.46, "É bem fácil."],
    [17.46, 21.24, "Pega o número de oxigênios na molécula e multiplica por 2."],
    [21.24, 23.92, "Depois subtrai do número de hidrogênios."],
    [23.92, 26.38, "Só isso. Vamos testar?"],
    [27.26, 28.96, "Aqui tem 4 oxigênios."],
    [28.96, 34.0, "4 vezes 2, isso dá 8,"],
    [34.92, 39.32, "aí você subtrai do número de hidrogênio aqui, no caso só tem 1,"],
    [39.32, 46.52, "8 menos 1, dá 7, pronto, tá aí o NOX do elemento central,"],
    [46.52, 51.36, "rápido e prático. Agora vamos para o nome, mas dessa vez sem a tabela,"],
    [51.36, 52.68, "clica no Play aí."]
  ],
  "dialogo3A": [
    [0.0, 3.2, "O NOX do iodo calculado é mais 7."],
    [3.2, 5.82, "Esse NOX é alto ou baixo?"]
  ],
  "dialogo3AR": [
    [0.0, 5.42, "Muito bem. E se é alto, lembre -se que a terminação é ICO."]
  ],
  "dialogo3AW": [
    [0.0, 5.04, "Calma, vamos lembrar que de mais 5 em diante, o NOX é considerado alto."],
    [5.04, 8.24, "E se o NOX for alto, a terminação é ícone, não é?"]
  ],
  "dialogo3B": [
    [0.0, 3.12, "Além de alto, é o maior NOX possível?"]
  ],
  "dialogo3BR": [
    [0.0, 5.0, "Perfeito! Se é o maior NOX possível, usamos o prefixo híper aqui."],
    [5.0, 6.38, "Não esqueça!"],
    [8.2, 12.32, "Muito bem! Já temos tudo o que precisamos para dar nome para o ácido."],
    [12.32, 19.02, "Ele tem prefixo híper e a terminação é ICO, então o nome dele é ácido,"],
    [19.02, 25.58, "iodo, híper, ICO. Ácido hiperiódico."],
    [25.58, 27.14, "Ácido hiperiódico."],
    [27.14, 28.54, "Tá aí!"],
    [28.94, 34.3, "Só um detalhe, quando o ácido tem o prefixo hiper, é comum usar o termo PER no"],
    [34.3, 38.62, "lugar. Nesse caso aí, podemos chamá -lo de ácido periódico."],
    [38.62, 39.72, "Legal, né?"]
  ],
  "dialogo3BW": [
    [0.0, 6.74, "Não, pensa bem. O NOX do iodo é mais 7, e esse é o maior NOX possível."],
    [6.84, 9.64, "Então tem o prefixo híper, né?"],
    [10.86, 15.32, "Muito bem. Já temos tudo o que precisamos para dar nome para o ácido."],
    [15.42, 19.08, "Ele tem prefixo híper e a terminação é ICO."],
    [19.14, 26.04, "Então o nome dele é ácido -híper -iodo -ico."],
    [27.16, 29.04, "Ácido -híperiódico."],
    [29.54, 32.44, "Ácido hiperiódico, tá aí!"],
    [33.08, 38.14, "Só um detalhe, quando o ácido tem o prefixo hiper, é comum usar o termo pér no"],
    [38.14, 42.82, "lugar. Nesse caso aí, podemos chamá -lo de ácido periódico."],
    [42.82, 43.88, "Legal, né?"]
  ],
  "dialogo4": [
    [0.0, 4.84, "Então, amigos, chegamos ao fim do nosso aplicativo sobre ácidos inorgânicos."],
    [4.84, 7.16, "Espero muito que você tenha gostado."],
    [7.16, 11.68, "Faça o último quiz aí para ver o que você aprendeu sobre nomenclatura dos ácidos,"],
    [11.68, 14.68, "e a gente se vê no próximo audiobook interativo."],
    [14.68, 15.64, "Valeu!"]
  ],
  "dica1": [
    [0.0, 4.98, "Para saber qual frasco contém o ácido, basta olhar para os íons em solução."],
    [4.98, 8.44, "Procure o frasco que contém Cátions H+."]
  ],
  "dica2": [
    [0.0, 5.58, "Para saber qual frasco contém o ácido, basta mergulhar o tornaçol azul em cada"],
    [5.58, 9.98, "solução. Na presença de ácido, ele fica vermelho."]
  ],
  "dica3": [
    [0.0, 4.28, "O íon liberado pelos ácidos é sempre o H⁺."],
    [4.28, 8.28, "Já o ânion será formado com o que sobra da molécula,"],
    [8.28, 10.38, "ou seja, Br⁻."]
  ],
  "eesseaqui": [
    [0.0, 1.3, "E esse aqui?"]
  ],
  "essaagora": [
    [0.0, 1.26, "Essa agora."]
  ],
  "isso!": [
    [0.0, 1.36, "Isso!"]
  ],
  "maisesse": [
    [0.0, 1.2, "mais esse."]
  ],
  "maisuma": [
    [0.0, 1.34, "Mais uma."]
  ],
  "muitobem!": [
    [0.0, 1.28, "Muito bem!"]
  ],
  "próxima": [
    [0.0, 1.28, "Próxima."]
  ],
  "próximo": [
    [0.0, 1.3, "Próximo."]
  ],
  "quiz1": [
    [0.0, 4.68, "Observando os recipientes abaixo, toque no frasco que contém o ácido."]
  ],
  "quiz2": [
    [0.0, 5.58, "Usando papel de torna -sol azul aí embaixo, diga qual substância contém um ácido de"],
    [5.58, 6.6, "arrênios."]
  ],
  "quiz2_extra": [
    [0.0, 4.5, "Agora você vai usar a pipeta aí para descobrir qual becker contém a substância"],
    [4.5, 5.46, "ácida."]
  ],
  "quiz3": [
    [0.0, 5.9, "Observando a molécula do ácido bromídrico HBr, qual alternativa contém os íons que"],
    [5.9, 8.02, "essa molécula produz em solução?"]
  ],
  "quiz4-1": [
    [0.0, 2.98, "Muito bem, vamos para a primeira questão."],
    [3.26, 7.76, "Olhe atentamente para todos os ácidos abaixo e me ajude a organizá -los de acordo"],
    [7.76, 9.48, "com o que você aprendeu."]
  ],
  "quiz4-1A": [
    [0.0, 3.12, "Certo, e a primeira organização é essa."],
    [3.26, 7.78, "Arraste um a um os frascos com os hidrácidos e oxiácidos nas prateleiras"],
    [7.78, 9.16, "corretamente."]
  ],
  "quiz4-2": [
    [0.0, 5.12, "Agora você vai organizar os ácidos quanto ao número de hidrogênios ionizáveis."],
    [5.12, 6.98, "As categorias são essas."],
    [8.04, 9.56, "Agora é sua vez."],
    [10.06, 12.86, "Arraste um por um para o quadro corretamente."]
  ],
  "quiz4-3": [
    [0.0, 3.36, "Considerando o que você aprendeu sobre a força dos ácidos,"],
    [3.36, 5.82, "essa grandeza está relacionada a..."]
  ],
  "quiz4-4": [
    [0.0, 3.8, "Analisando os bécaris a seguir com três ácidos diferentes,"],
    [3.8, 7.72, "você vai tocar neles organizando em ordem crescente de força."]
  ],
  "quiz4-5": [
    [0.0, 4.88, "O professor Amauri Júnior testou a condutibilidade elétrica de três ácidos"],
    [4.88, 8.1, "diferentes e montou a imagem a seguir."],
    [8.72, 12.1, "Considerando seu conhecimento sobre força dos ácidos,"],
    [12.12, 14.36, "qual deles é o ácido fraco?"]
  ],
  "quiz5-1": [
    [0.0, 4.14, "Primeira questão, qual o nome dos hidrácidos a seguir?"]
  ],
  "quiz5-2": [
    [0.0, 3.98, "Agora vou te dar o nome e você marca a fórmula do hidrácido."],
    [4.32, 6.88, "O primeiro é ácido iodídrico."]
  ],
  "quiz5-3": [
    [0.0, 2.92, "Próximo. Ácido sulfídrico."]
  ],
  "quiz5-4": [
    [0.0, 2.84, "Mais um, ácido cianídrico."]
  ],
  "quiz5-5": [
    [0.0, 2.96, "Vamos trabalhar com o oxiácidos agora."],
    [2.96, 6.72, "Qual o nóxido elemento central dos oxiácidos a seguir?"]
  ],
  "sómaisesse": [
    [0.0, 1.56, "Só mais esse."]
  ],
  "dialogo0.1_v2": [
    [0.0, 3.92, "Pra facilitar, coloquei uma barra de navegação rápida aqui embaixo."],
    [3.92, 8.56, "Com ela, você pode pular pra uma parte específica do assunto ou ir direto pros"],
    [8.56, 10.12, "exercícios, tá bom?"],
    [10.46, 14.6, "No mais… é isso! Dá o play ali pra gente começar."]
  ],
  "dialogo0_v2": [
    [0.0, 5.24, "Olá… Seja bem-vindo a mais uma aula audiovisual interativa desenvolvida pelo"],
    [5.24, 7.24, "professor Amauri Junior!"],
    [7.24, 9.36, "E o assunto da vez éé…"],
    [9.36, 13.56, "ácidos! Na verdade, ácidos inorgânicos."],
    [13.84, 17.8, "Só pra deixar claro: o objetivo aqui não é aprofundar o tema."],
    [17.8, 20.92, "O foco é o geralzão do assunto, tá bom?"],
    [21.39, 26.64, "Primeiro, vamos aprender os tipos de substâncias inorgânicas e como diferenciá-las."],
    [26.64, 32.0, "Depois, sobre os ácidos, vamos ver a definição do químico sueco Svante Arrhenius,"],
    [32.0, 35.48, "alguns critérios de classificação e, principalmente,"],
    [35.48, 38.43, "as regras de nomenclatura desse grupo de substâncias,"],
    [38.43, 43.88, "tá bom?! Tudo isso é assunto do 1º ano do ensino médio e é extremamente"],
    [43.88, 46.2, "importante pra quem vai fazer o ENEM."]
  ],
  "dialogo1.1_v2": [
    [0.0, 4.8, "Dentro do universo inorgânico, as substâncias são organizadas em grupos de acordo"],
    [4.8, 6.64, "com as suas propriedades."],
    [6.64, 10.8, "No ensino médio, estudamos principalmente quatro grandes grupos:"],
    [10.8, 15.03, "os ácidos, as bases, os sais e os óxidos."],
    [15.28, 18.88, "Como eu já disse, este app vai focar só nos ácidos."],
    [18.88, 23.88, "Mas… por uma questão puramente didática, quero te mostrar primeiro como"],
    [23.88, 27.12, "diferenciar esses grupos só olhando pra fórmula química,"],
    [27.12, 32.88, "tá bom?! Uma coisa importante antes: essa diferenciação pela fórmula é só um macete"],
    [32.88, 34.2, "pra ajudar a gente."],
    [34.2, 39.2, "Do ponto de vista químico, cada grupo é definido pelo comportamento da substância,"],
    [39.2, 41.49, "como você vai ver mais à frente, ok?"],
    [41.49, 43.72, "Então é isso! Vamos começar?"]
  ],
  "dialogo1.1A_v2": [
    [0.0, 2.92, "Muito bem, vamos começar pelos ácidos…"],
    [2.92, 6.71, "Eles são fáceis de identificar pela fórmula, quer ver?!"],
    [6.71, 11.28, "Nas substâncias inorgânicas, os ácidos começam com H na fórmula."],
    [11.28, 16.12, "Olha só… Mas fica de olho em três exceções: o gás hidrogênio,"],
    [16.12, 22.56, "H₂, a água, H₂O, e a água oxigenada, H₂O₂."],
    [22.56, 26.03, "Eles começam com H, mas não entram no grupo dos ácidos,"],
    [26.03, 31.92, "tá? Facinho, né? Então não esquece: se começar com H e não for uma dessas"],
    [31.92, 35.08, "exceções, a substância deve ser um ácido."],
    [35.08, 39.16, "Sacou?! Olhe bem pros exemplos aí e vamos pro próximo."]
  ],
  "dialogo1.1B_v2": [
    [0.0, 6.72, "Agora, as bases… A regra geral é simples: as bases terminam com o grupo OH na"],
    [6.72, 10.12, "fórmula química. Dá uma olhada nesses exemplos…"],
    [10.61, 13.36, "Percebe que todos terminam em OH?"],
    [13.36, 18.04, "Repare também que, antes do OH, quase sempre vem um metal."],
    [18.29, 24.44, "Então já sabe: se a fórmula terminar em OH, a substância deve ser uma base."]
  ],
  "dialogo1.1C_v2": [
    [0.0, 3.12, "Agora, os óxidos. É bem facinho!"],
    [3.12, 7.88, "A regra geral é esta: se a substância tiver só dois elementos,"],
    [7.88, 12.16, "e um deles for o oxigênio, escrito do lado direito da fórmula,"],
    [12.16, 13.88, "pronto: é um óxido!"],
    [13.88, 16.79, "Dá uma olhada bem de perto nesses exemplos!"],
    [17.12, 22.08, "Não esquece: só dois elementos, com o oxigênio do lado direito da fórmula,"],
    [22.08, 26.92, "tá bom? Pra fechar, vamos pro último grupo: os sais."]
  ],
  "dialogo1.1D_v2": [
    [0.0, 3.32, "Pros sais, a gente vai usar a regra da exclusão…"],
    [3.32, 8.96, "Ou seja: se não começa com H, não termina em OH e não é um óxido,"],
    [8.96, 12.47, "pronto, é um sal! Olha aqui esses exemplos."],
    [13.0, 17.52, "Perceba que nenhum deles começa com H nem termina em OH."],
    [17.52, 21.32, "Alguns até têm oxigênio, mas têm mais de dois elementos,"],
    [21.32, 23.08, "então não são óxidos."],
    [23.08, 25.8, "Por isso, todos aí são sais!"]
  ],
  "dialogo1.1E_v2": [
    [0.0, 3.48, "Certo, vamos ver se você entendeu com um joguinho!"],
    [3.79, 7.36, "Esta aqui é a nossa prateleira de substâncias inorgânicas."],
    [7.36, 10.96, "O jogo é bem simples: vou colocar uns frascos na tela."],
    [10.96, 15.0, "Você olha a fórmula e arrasta cada frasco pra prateleira certa,"],
    [15.0, 17.08, "de acordo com o que aprendeu, tá bom?"],
    [17.08, 19.24, "Aperta o play ali pra começar."]
  ],
  "dialogo1.2_v2": [
    [0.0, 5.04, "Pronto! Agora que você já sabe diferenciar as principais substâncias inorgânicas,"],
    [5.04, 9.4, "vamos voltar pro foco do aplicativo: os ácidos."],
    [9.43, 14.12, "A palavra ácido vem do latim acidus, que quer dizer “azedo”."],
    [14.12, 18.44, "Por isso, no dia a dia, coisas azedas, como o limão e o vinagre,"],
    [18.44, 19.84, "costumam ter ácidos."],
    [19.84, 20.84, "Sacou?"],
    [21.25, 26.24, "Porém… você sabe que não dá pra sair provando produtos químicos por aí pra saber se"],
    [26.24, 31.36, "são azedos, né? Ainda mais porque alguns ácidos são extremamente corrosivos e"],
    [31.36, 37.12, "perigosos! Por isso, os químicos precisavam de uma definição que não dependesse do"],
    [37.12, 42.48, "paladar. Uma das mais importantes foi criada no fim do século 19 pelo químico"],
    [42.48, 44.64, "sueco Svante Arrhenius."],
    [44.64, 49.16, "Ela explica o que é um ácido pelo que acontece quando ele vai pra água."],
    [49.36, 51.88, "Deixa eu te mostrar logo essa definição."]
  ],
  "dialogo1.3_v2": [
    [0.0, 4.2, "Segundo Arrhenius, ácidos são substâncias moleculares que,"],
    [4.2, 9.48, "quando dissolvidas em água, liberam como único cátion o íon H⁺,"],
    [9.48, 13.68, "o H⁺. Ok, parece complicado, mas não é não!"],
    [13.68, 16.0, "Na verdade, é bem simples."],
    [16.0, 19.2, "Tudo que a gente precisa é de um pouco de áááágua."],
    [19.2, 23.52, "Tá aqui! Agora, vamos pegar uma substância como exemplo."],
    [23.52, 27.24, "Esta aqui… Pra saber se ela é um ácido de Arrhenius,"],
    [27.24, 30.23, "a gente pega uma porção dela, assim…"],
    [30.23, 32.68, "e coloca na água, bem assim."],
    [33.1, 37.27, "Agora, vamos ver se aparece o cátion H⁺ na solução…"],
    [37.27, 39.32, "Tá aí… o H⁺!"],
    [39.65, 44.48, "Então, sim: se liberou H⁺, a substância é um ácido de Arrhenius."],
    [44.48, 46.12, "Bem simples, né?"]
  ],
  "dialogo1.3A_v2": [
    [0.0, 2.32, "Olha esta outra substância aqui…"],
    [2.32, 3.84, "Será que é um ácido?"],
    [3.84, 5.64, "Só tem um jeito de saber…"],
    [5.64, 9.72, "Eeeencheeee… agora coloca na água eeeeee…"],
    [9.72, 11.76, "pronto. Olha aqui…"],
    [11.76, 15.88, "liberou H⁺! Então a substância também é um ácido."],
    [15.88, 20.48, "Num é facinho?! Só pra você saber: esse é o ácido carbônico,"],
    [20.48, 23.28, "de fórmula H₂CO₃."],
    [23.28, 28.28, "Ele é um dos responsáveis pelo sabor azedinho dos refrigerantes e da água com gás."],
    [28.28, 32.16, "E ele se forma quando o gás carbônico é borbulhado na água."],
    [32.16, 33.64, "Legal, né?"]
  ],
  "dialogo1.3B_v2": [
    [0.0, 2.4, "Olha esta outra substância agora…"],
    [2.4, 3.92, "Será que é um ácido?"],
    [3.92, 7.84, "Só tem um jeito de saber: testando na água."],
    [7.84, 12.0, "Mas, agora, quem vai fazer o teste é você, tá bom?!"],
    [12.0, 17.76, "Vamos lá! Primeiro, arraste a pipeta até a substância desconhecida e aperte a ponta"],
    [17.76, 20.44, "dela pra sugar um pouco do líquido."]
  ],
  "dialogo1.3B1_v2": [
    [0.0, 6.08, "Pronto… Agora, arraste a pipeta até a água e aperte de novo a ponta pra soltar o"],
    [6.08, 7.8, "líquido no béquer."]
  ],
  "dialogo1.3B2_v2": [
    [0.0, 2.6, "Isso! Agora, olha aqui…"],
    [2.79, 4.56, "Também liberou H⁺."],
    [4.56, 8.64, "Ou seja, essa substância também é um ácido de Arrhenius."],
    [8.64, 13.36, "Deu pra entender? Vou colocar a etiqueta aqui pra você saber que ácido é esse."],
    [13.36, 16.39, "Olha aí: é o ácido fosfórico!"],
    [16.39, 21.44, "Um detalhe legal sobre ele: todo refrigerante com gás tem ácido carbônico,"],
    [21.44, 25.68, "mas os refrigerantes de cola também levam ácido fosfórico."],
    [25.68, 30.48, "Ele dá aquele sabor azedo mais marcante, que equilibra a quantidade enorme de açúcar"],
    [30.48, 33.24, "dessas bebidas. Bacana, né?!"]
  ],
  "dialogo1.3R_v2": [
    [0.0, 5.84, "Só pra você saber: esse é o ácido clorídrico, de fórmula HCl."],
    [5.84, 10.76, "E, por curiosidade, ele está no nosso estômago: é um dos componentes do suco"],
    [10.76, 11.96, "gástrico."],
    [12.38, 17.68, "Ele deixa o estômago bem ácido, o que ajuda na digestão dos alimentos e ainda mata"],
    [17.68, 21.4, "muitos micro-organismos que chegam junto com a comida."]
  ],
  "dialogo1.4_v2": [
    [0.0, 5.04, "Perfeito! Agora você já sabe o que Arrhenius dizia sobre os ácidos."],
    [5.04, 9.92, "Mas deixa eu esclarecer uma coisa: é claro que não dá pra ver os íons H⁺ numa"],
    [9.92, 14.4, "solução. Eles são pequenos demais, menores até que um átomo!"],
    [14.4, 18.88, "Isso aqui é só um recurso didático, pra facilitar o entendimento."],
    [18.91, 24.12, "Então, pra saber se uma solução tem H⁺, a gente usa substâncias que mudam de"],
    [24.12, 26.12, "cor na presença desse íon."],
    [26.12, 29.8, "São os chamados indicadores ácido-base."]
  ],
  "dialogo1.4A_v2": [
    [0.0, 5.36, "Existem vários indicadores, mas um dos mais usados em laboratório é o papel de"],
    [5.36, 8.52, "tornassol. Um papelzinho como este aqui."],
    [8.98, 11.28, "Este é o papel de tornassol azul."],
    [11.28, 13.36, "Basta encostar ele na solução."],
    [13.36, 17.36, "Em contato com um ácido, essa versão do tornassol fica vermelha."],
    [17.36, 19.48, "Quer ver? Testa aí!"]
  ],
  "dialogo1.4B_v2": [
    [0.0, 5.32, "Pronto… O vermelho aí indica a presença de íons H⁺ na solução."],
    [5.32, 11.12, "E, se tem H⁺, pela definição de Arrhenius, a solução é ácida."],
    [11.12, 14.44, "Se precisar de outro papel, é só puxar do bloquinho."],
    [14.44, 18.12, "Se não, quando quiser, aperta o play pra continuar."]
  ],
  "dialogo1.5_v2": [
    [0.0, 3.6, "Muito bem! Ácido na água libera H⁺."],
    [3.6, 5.12, "Isso a gente já sabe."],
    [5.12, 9.56, "Agora, precisamos aprender a representar isso numa equação química."],
    [9.68, 14.04, "Mas, assim… a gente vai usar a forma simplificada da equação,"],
    [14.04, 17.76, "do jeito que Arrhenius fazia lá no fim do século 19."],
    [17.76, 22.08, "Existe uma forma mais moderna, em que a água também participa da reação,"],
    [22.08, 25.08, "mas ela não cabe aqui, já que estamos falando de Arrhenius,"],
    [25.08, 26.2, "tá bom?!"]
  ],
  "dialogo1.5A_v2": [
    [0.14, 3.4, "Certo, deixa eu te mostrar como se monta essa equação."],
    [3.4, 5.04, "É bem fácil, quer ver?!"],
    [5.04, 7.72, "Vamos usar os mesmos ácidos de antes."],
    [7.73, 9.76, "Vamos começar pelo HCl aqui!"],
    [9.76, 13.1, "Vamos lá! H… Cl…"],
    [13.1, 15.36, "Dissolve na água…"],
    [15.36, 16.72, "E o resultado é um…"],
    [16.72, 20.32, "H⁺! Aqui! E um ânion Cl⁻!"],
    [20.32, 23.44, "Aqui. Pronto! Simples assim!"],
    [23.44, 26.32, "Antes de continuar, dois detalhes importantes."],
    [26.32, 29.92, "O primeiro: o HCl é uma molécula, certo?!"],
    [29.92, 33.8, "Mas, quando foi pra água, a molécula se transformou em íons:"],
    [33.8, 35.56, "um cátion e um ânion!"],
    [35.56, 39.32, "A gente chama esse tipo de transformação de ionização."],
    [39.32, 43.91, "Então essa aí é a equação de ionização do ácido clorídrico!"],
    [43.91, 49.36, "O segundo detalhe: numa solução, a quantidade de cargas positivas é sempre igual à"],
    [49.36, 51.36, "de cargas negativas, tá bom?!"],
    [51.36, 55.48, "Como tem uma carga positiva aqui, tem que ter uma negativa aqui."],
    [55.48, 59.0, "A gente diz que a solução é eletricamente neutra."],
    [59.0, 64.2, "Ou seja, na ionização, a soma das cargas sempre dá zero!"]
  ],
  "dialogo1.5B_v2": [
    [0.0, 5.2, "Vejamos mais um exemplo: o ácido carbônico, H₂CO₃."],
    [5.2, 7.76, "Como fica a equação de ionização dele?"],
    [7.76, 10.12, "É fácil… Coloca na água…"],
    [10.12, 12.8, "e libera… hum, pera aí."],
    [12.8, 15.6, "Tem dois hidrogênios na molécula do ácido."],
    [15.6, 19.68, "Se os dois saírem, teremos dois H⁺ liberados, concorda?"],
    [19.68, 24.64, "É isso! Só toma cuidado pra não escrever H₂⁺ no lugar."],
    [24.64, 29.08, "Arrhenius falava em H⁺: cada hidrogênio sai sozinho,"],
    [29.08, 34.48, "como um H⁺. Então: dois hidrogênios aqui, dois H⁺ aqui."],
    [34.48, 38.76, "Agora, o ânion… O ânion é todo o resto da fórmula."],
    [38.76, 40.72, "Assim! Falta a carga."],
    [40.72, 44.6, "Lembra do que eu falei antes: a soma das cargas tem que dar zero."],
    [44.6, 48.56, "Se tem dois H⁺, a carga do ânion tem que ser dois menos,"],
    [48.56, 50.64, "certo? Pronto, tá aí!"],
    [50.64, 51.96, "Deu pra sacar?!"]
  ],
  "dialogo1.5C_v2": [
    [0.0, 3.12, "Só mais um exemplo: o ácido fosfórico aqui."],
    [3.12, 4.56, "Vamos direto ao ponto!"],
    [4.56, 6.48, "H₃PO₄!"],
    [6.48, 9.92, "Coloca na água… Agora são três hidrogênios."],
    [9.92, 14.24, "Se os três saírem, teremos três H⁺, assim!"],
    [14.24, 17.08, "Já o resto da molécula forma o ânion, certo?"],
    [17.08, 19.04, "Então fica PO₄!"],
    [19.04, 20.6, "Agora falta a carga…"],
    [20.6, 22.72, "A gente já sabe que é negativa."],
    [22.72, 24.36, "Mas de quanto?"]
  ],
  "dialogo1.5Cn_v2": [
    [0.0, 4.88, "Calma aí! Se tem três H⁺, são três cargas positivas."],
    [4.88, 8.64, "Pra soma dar zero, só pode ter três cargas negativas."],
    [8.64, 11.16, "Ou seja, menos três."]
  ],
  "dialogo1.5Cy_v2": [
    [0.0, 4.56, "Isso! Se tem três H⁺, são três cargas positivas."],
    [4.56, 7.36, "A carga do ânion só pode ser menos três, né?!"],
    [7.36, 10.76, "Perfeito! Parabéns, você entendeu!"]
  ],
  "dialogo1.5D_v3": [
    [0.0, 4.16, "Olha, sobre equações de ionização, é basicamente isso."],
    [4.16, 8.0, "Vamos fazer um quiz rapidinho pra ver o que você já aprendeu até aqui?"],
    [8.0, 9.36, "Toca ali pra gente começar!"]
  ],
  "dialogo1.6_v3": [
    [0, 2.68, "Muito bem, vamos dar continuidade ao assunto!"],
    [2.88, 7.08, "Agora, vamos aprender a classificar os ácidos de Arrhenius."],
    [7.68, 11.28, "Tá, são vários os critérios de classificação de um ácido,"],
    [11.36, 14.48, "mas vamos começar pela classificação mais direta:"],
    [14.52, 17.52, "a presença ou não de oxigênio na molécula."],
    [18.46, 21.92, "Pra começar, vamos analisar essas duas colunas de ácidos."],
    [22.94, 25.04, "Agora olhe só pra essa coluna aqui."],
    [25.44, 28.8, "Perceba que nenhum ácido aqui tem oxigênio na fórmula."],
    [29.12, 32.08, "Nesse caso, chamamos eles de hidrácidos!"],
    [33.23, 35.92, "Estes são os hidrácidos mais comuns na química!"],
    [36.88, 41.44, "Agora, olha essa outra coluna: todos os ácidos aqui têm oxigênio."],
    [41.76, 45.36, "Nesse caso, chamamos eles de oxiácidos! Pegou?!"],
    [46.24, 49.6, "Sem oxigênio: hidrácidos. Com oxigênio:"],
    [49.76, 51.76, "oxiácidos! Moleza, né?!"]
  ],
  "dialogo1.7_v2": [
    [0.0, 3.12, "A próxima classificação também é bem simples."],
    [3.12, 7.2, "Ela leva em conta quantos hidrogênios são liberados na ionização,"],
    [7.2, 10.52, "os chamados hidrogênios ionizáveis."],
    [10.64, 13.18, "Vejamos estes quatro exemplos aqui."],
    [13.36, 16.92, "Agora, vamos montar a equação de ionização deles…"],
    [16.92, 22.12, "Pronto! Repare que o HCl tem só um hidrogênio ionizável."],
    [22.12, 24.84, "A gente chama ele de monoácido!"],
    [24.88, 29.04, "Já o H₂ éssi aqui tem dois hidrogênios ionizáveis."],
    [29.04, 31.32, "Chamamos de diácido!"],
    [31.35, 35.84, "O H₃PO₄, agora: tem três hidrogênios ionizáveis."],
    [35.84, 41.16, "É um triácido! Por último, o H quatro ésse i ó quatro aqui:"],
    [41.16, 43.16, "quatro hidrogênios ionizáveis."],
    [43.16, 46.28, "É um tetrácido! Facinho, né?!"]
  ],
  "dialogo1.7_v3": [
    [0, 2.95, "A próxima classificação também é bem simples."],
    [3.05, 7.1, "Ela leva em conta quantos hidrogênios são liberados na ionização,"],
    [7.1, 9.9, "os chamados hidrogênios ionizáveis."],
    [10.4, 13.2, "Vejamos esses quatro exemplos aqui."],
    [16.3, 21.0, "Agora… deixa eu montar a equação de ionização deles rapidinho…"],
    [26.6, 27.2, "Pronto!"],
    [27.3, 31.8, "Agora vamo classificar um por um, começando pelo HCl aqui:"],
    [31.9, 35.6, "Repare que esse ácido tem apenas um hidrogênio ionizável."],
    [35.8, 41.2, "Pela classificação, então, a gente chama ele de… mono… ácido."],
    [41.4, 43.2, "Monoácido!"]
  ],
  "dialogo1.71": [
    [0, 2.9, "Agora olhe pro H₂S aqui."],
    [3.55, 6.1, "Ele tem dois hidrogênios ionizáveis."],
    [6.1, 9.9, "Nesse caso, chamamos ele de di… ácido."],
    [10.1, 11.8, "Diácido!"]
  ],
  "dialogo1.72": [
    [0, 2.7, "Tá, H₃PO₄ agora:"],
    [2.9, 6.4, "Repare, ele tem três hidrogênios ionizáveis."],
    [6.4, 8.5, "É um tri… ácido!"],
    [8.8, 10.4, "Triácido!"]
  ],
  "dialogo1.73_v3": [
    [0, 3.8, "Por último, o H₄SiO₄:"],
    [3.88, 6.8, "Veja, tem quatro hidrogênios ionizáveis."],
    [6.87, 9.3, "É um tetra… ácido."],
    [9.48, 10.6, "Tetrácido!"],
    [10.63, 12.2, "Facinho, né?!"]
  ],
  "dialogo1.7A_v4": [
    [0, 0.8, "Muito bem."],
    [1.04, 4.08, "Mas alguém pode olhar pra esse resumo e se perguntar:"],
    [4.64, 8.64, "Pra que colocar a equação de ionização pra classificar esses ácidos?"],
    [8.88, 12.32, "Não é mais fácil olhar pra fórmula química deles direto"],
    [12.4, 15.12, "pra saber se é mono, di, tri ou tetrácido?"],
    [16.22, 20.68, "Na maioria esmagadora dos ácidos, como é o caso desses exemplos, sim."],
    [20.96, 23.28, "Mas nem sempre os hidrogênios da fórmula"],
    [23.36, 26.64, "coincidem com o número de hidrogênios ionizáveis em água!"],
    [27.44, 31.04, "Vou te dar três exceções importantes pra você ficar ligado:"],
    [31.12, 36.56, "o H₃PO₃, o H₃PO₂ e o H₃BO₃."],
    [36.8, 39.2, "Com esses você precisa tomar cuidado."],
    [39.36, 40.0, "Quer ver?"]
  ],
  "dialogo1.7A1_v2": [
    [0, 3.08, "Vamo começar pelo H₃PO₃."],
    [3.73, 7.36, "Perceba, ele tem três hidrogênios na fórmula, logo,"],
    [7.4, 10.48, "um aluno desavisado o chamaria de triácido, certo?"],
    [11.12, 11.87, "Errado!"],
    [12.6, 15.36, "Se você pesquisar a equação de ionização dele,"],
    [15.41, 19.8, "vai descobrir que, dos três, só dois hidrogênios são ionizáveis."],
    [19.92, 20.41, "Olha aqui."],
    [23.04, 25.84, "Ora, se tem dois hidrogênios ionizáveis, ele é um di… ácido,"],
    [26.04, 30.48, "apesar de ter três hidrogênios na fórmula."],
    [30.6, 31.04, "Sacou?!"]
  ],
  "dialogo1.7A1B": [
    [0, 3.6, "Antes de seguir, deixa eu te mostrar por que isso acontece."],
    [3.7, 7.6, "Olha a estrutura dele."],
    [7.82, 12.75, "Perceba que, dos três hidrogênios, só dois estão ligados a oxigênios."],
    [12.84, 15.35, "E é justamente esse o segredo:"],
    [15.38, 21.3, "nos oxiácidos, em geral, os hidrogênios ionizáveis são os que estão ligados ao oxigênio."],
    [21.38, 24.6, "Por isso, só esses dois saem."],
    [29.2, 32.7, "Já este outro aqui está ligado direto ao fósforo."],
    [32.75, 36.8, "E o fósforo segura os elétrons quase do mesmo jeito que o hidrogênio,"],
    [36.85, 40.5, "então a água não consegue arrancar esse hidrogênio."],
    [41.3, 42.1, "Sacou?"],
    [42.15, 45.0, "É por isso que ele é um diácido."]
  ],
  "dialogo1.7A2_v3": [
    [0, 4.0, "Certo, por um motivo semelhante, o H₃PO₂,"],
    [4.04, 6.56, "que também tem três hidrogênios na fórmula,"],
    [6.6, 8.85, "só tem um hidrogênio ionizável."],
    [8.88, 10.7, "Olha aqui!"],
    [11.2, 14.5, "Bom, se só tem um H ionizável em água,"],
    [14.55, 17.2, "então ele é um monoácido, certo?"],
    [17.9, 21.95, "Vou deixar a fórmula aqui pra você ver como os hidrogênios estão ligados,"],
    [21.98, 26.2, "pra você ver que a lógica é a mesma do exemplo anterior."]
  ],
  "dialogo1.7A3_v2": [
    [0, 4.0, "Por fim, o ácido bórico, H₃BO₃."],
    [4.05, 7.1, "Olha a ionização dele!"],
    [7.3, 9.4, "Também é um monoácido!"],
    [9.55, 11.65, "Mas aqui tem uma pegadinha."],
    [11.7, 14.5, "Olha a estrutura dele."],
    [15.3, 19.15, "Perceba que os três hidrogênios estão ligados a oxigênios!"],
    [19.2, 23.7, "Pela regra, ele devia ser um triácido, certo? Mas não é."],
    [23.85, 26.1, "É que o boro é um caso especial."],
    [26.15, 32.5, "Em vez de soltar um hidrogênio, ele \"puxa\" um pedacinho da água, o OH."],
    [33.5, 37.5, "E, com isso, sobra o H⁺ da água, solto na solução."],
    [37.53, 42.2, "Ou seja, o H⁺ que aparece nem é do ácido: vem da água!"],
    [42.7, 46.1, "Como sai um H⁺ só, ele é um monoácido."],
    [46.13, 47.6, "Sacou?"]
  ],
  "dialogo1.7A4": [
    [0, 2.7, "Nos livros, você vai ver a equação assim,"],
    [2.72, 7.05, "com o ânion escrito como H₂BO₃⁻,"],
    [7.08, 8.9, "que é uma forma simplificada."],
    [8.95, 12.9, "Mas o H⁺ aqui mostra que é um monoácido."],
    [13.55, 15.85, "Muito bem, vamos ver se você entendeu?"],
    [15.9, 18.3, "Clica ali no quiz pra gente treinar."]
  ],
  "próxima_v2": [
    [0, 0.97, "Próxima!"]
  ],
  "próximo_v2": [
    [0, 0.97, "Próximo!"]
  ],
  "maisuma_v2": [
    [0, 0.99, "Mais uma!"]
  ],
  "eesseaqui_v2": [
    [0, 1.09, "E esse aqui?"]
  ],
  "maisesse_v2": [
    [0, 1.02, "Mais esse!"]
  ],
  "sómaisesse_v2": [
    [0, 1.2, "Só mais esse!"]
  ],
  "essaagora_v2": [
    [0, 1.12, "Essa agora!"]
  ],
  "isso!_v2": [
    [0, 1.0, "Isso!"]
  ],
  "muitobem!_v2": [
    [0, 1.12, "Muito bem!"]
  ],
  "boa!_v2": [
    [0, 0.93, "Boa!"]
  ],
  "dialogo1.7E1-H3PO3": [
    [0, 1.2, "Perfeito!"],
    [1.2, 4.08, "O H₃PO₃ é uma exceção:"],
    [4.08, 7.6, "tem três hidrogênios na fórmula, mas é um diácido."],
    [7.6, 8.48, "Muito bem!"]
  ],
  "dialogo1.7E2-H3PO3": [
    [0, 0.8, "Isso!"],
    [0.8, 3.4, "De novo, você acertou a exceção:"],
    [3.4, 6.36, "o H₃PO₃ é um diácido."],
    [6.36, 7.2, "Mandou bem!"]
  ],
  "dialogo1.7E3-H3PO3": [
    [0, 1.12, "Caramba!"],
    [1.12, 3.68, "Você acertou as três exceções!"],
    [3.68, 7.52, "O H₃PO₃ também engana, mas é um diácido."],
    [7.52, 8.32, "Parabéns!"]
  ],
  "dialogo1.7E1-H3PO2": [
    [0, 1.28, "Perfeito!"],
    [1.28, 3.92, "O H₃PO₂ é uma exceção:"],
    [3.92, 7.64, "tem três hidrogênios na fórmula, mas é um monoácido."],
    [7.64, 8.48, "Muito bem!"]
  ],
  "dialogo1.7E2-H3PO2": [
    [0, 0.88, "Isso!"],
    [0.88, 3.52, "De novo, você acertou a exceção:"],
    [3.52, 6.6, "o H₃PO₂ é um monoácido."],
    [6.6, 7.44, "Mandou bem!"]
  ],
  "dialogo1.7E3-H3PO2": [
    [0, 1.12, "Caramba!"],
    [1.12, 3.68, "Você acertou as três exceções!"],
    [3.68, 7.68, "O H₃PO₂ também engana, mas é um monoácido."],
    [7.68, 8.48, "Parabéns!"]
  ],
  "dialogo1.7E1-H3BO3": [
    [0, 1.28, "Perfeito!"],
    [1.28, 4.32, "O H₃BO₃ é uma exceção:"],
    [4.32, 8.04, "tem três hidrogênios na fórmula, mas é um monoácido."],
    [8.04, 8.88, "Muito bem!"]
  ],
  "dialogo1.7E2-H3BO3": [
    [0, 0.88, "Isso!"],
    [0.88, 3.48, "De novo, você acertou a exceção:"],
    [3.48, 6.64, "o H₃BO₃ é um monoácido."],
    [6.64, 7.6, "Mandou bem!"]
  ],
  "dialogo1.7E3-H3BO3": [
    [0, 1.2, "Caramba!"],
    [1.2, 3.68, "Você acertou as três exceções!"],
    [3.68, 7.84, "O H₃BO₃ também engana, mas é um monoácido."],
    [7.84, 8.64, "Parabéns!"]
  ],
  "perfeito!": [
    [0, 1.18, "Perfeito!"]
  ],
  "excelente!": [
    [0, 1.18, "Excelente!"]
  ],
  "dialogo1.8_v3": [
    [0, 3.7, "Muito bem, vamos ver outra forma de classificar os ácidos."],
    [3.73, 7.3, "Por exemplo, podemos classificá-los pela força deles."],
    [7.33, 12.0, "Ou seja, saber se um ácido é fraco, forte ou moderado."],
    [12.5, 15.45, "Mas antes, vamos tirar logo uma coisa do caminho:"],
    [15.48, 20.93, "a força de um ácido NÃO tem nada a ver com o nível de periculosidade dele."],
    [20.96, 26.6, "Um ácido ser forte ou fraco não quer dizer que ele seja mais ou menos perigoso."],
    [27.1, 29.87, "A força de um ácido tem a ver com a facilidade"],
    [29.9, 33.1, "com que ele se ioniza na água, liberando H⁺."],
    [33.8, 36.8, "Entenda assim: “Pra mesma quantidade de ácido,"],
    [36.84, 41.35, "quanto mais H⁺ ele libera, mais forte será esse ácido.”"],
    [41.4, 41.92, "Sacou?!"]
  ],
  "dialogo1.81_v3": [
    [0, 2.95, "Certo, deixa eu te mostrar isso na prática."],
    [3.45, 7.47, "Olhe estes dois ácidos aqui na nossa bancada: o ácido clorídrico"],
    [7.5, 12.4, "e o ácido isociânico, os dois puros, cada um no seu recipiente."],
    [12.9, 17.3, "Agora vem a ideia-chave: quando colocamos um ácido desses na água,"],
    [17.33, 19.6, "nem todas as moléculas se ionizam!"],
    [19.65, 20.4, "Quer ver?!"],
    [20.9, 23.5, "Vamos começar pelo ácido isociânico."],
    [23.53, 25.84, "Pegue a pipeta aí e encha com o ácido!"]
  ],
  "dica1.7-a": [
    [0, 3.95, "Quase! Olha a fórmula de novo e conta os hidrogênios."],
    [4.0, 6.88, "Aqui, todos eles são ionizáveis."],
    [6.9, 7.95, "Tenta de novo!"]
  ],
  "dica1.7-b": [
    [0, 1.2, "Ainda não!"],
    [1.25, 4.45, "O nome vem do número de hidrogênios ionizáveis:"],
    [4.5, 10.1, "mono é um, di é dois, tri é três e tetra é quatro."],
    [10.15, 11.45, "Quantos tem nesse?"],
    [11.48, 12.6, "Tenta de novo!"]
  ],
  "dica1.7-po": [
    [0, 3.2, "Opa! Esse aí é uma das três exceções."],
    [3.25, 8.0, "Lembra da estrutura dele: só saem os hidrogênios ligados ao oxigênio."],
    [8.1, 9.1, "Quantos são?"],
    [9.15, 10.25, "Tenta de novo!"]
  ],
  "dica1.7-bo": [
    [0, 3.35, "Opa! Esse aí é uma das três exceções."],
    [3.4, 6.98, "Lembra do boro: ele puxa o OH da água."],
    [7.0, 9.35, "E aí, sobram quantos H⁺?"],
    [9.4, 10.5, "Tenta de novo!"]
  ],
  "dialogo1.7A_v2": [
    [0.0, 5.44, "Só um alerta: nem sempre todos os hidrogênios da fórmula são ionizáveis!"],
    [5.44, 9.16, "Vou te dar três exceções importantes pra você ficar ligado:"],
    [9.16, 16.4, "H três pê ó três, H três pê ó dois e H três bê ó três."],
    [16.55, 20.08, "O H três pê ó três tem três hidrogênios na fórmula,"],
    [20.08, 22.2, "mas só dois são ionizáveis."],
    [22.2, 28.36, "Olha aqui! Ou seja, ele é um diácido, apesar de ter três hidrogênios na fórmula."],
    [28.36, 29.26, "Sacou?!"],
    [29.72, 34.08, "Já o H três pê ó dois também tem três hidrogênios na fórmula,"],
    [34.08, 35.88, "mas só um é ionizável!"],
    [35.88, 40.16, "Olha aqui! Esse ácido, portanto, é um monoácido."],
    [40.16, 44.0, "Por fim, o ácido bórico, H três bê ó três."],
    [44.0, 45.75, "Olha a ionização dele!"],
    [45.89, 48.06, "Também é um monoácido!"],
    [48.36, 52.96, "Só pra fechar: é claro que existe uma explicação química pra essas exceções,"],
    [52.96, 56.44, "mas o objetivo aqui é trabalhar com a regra, sem detalhar muito,"],
    [56.44, 57.35, "tá bom?"],
    [57.65, 61.0, "Vamos continuar com a classificação dos ácidos."]
  ],
  "dialogo1.7R2H3PO2.H3BO3_v2": [
    [0.0, 3.52, "Isso! De novo você acertou a exceção."],
    [3.52, 5.24, "Próximo exemplo."]
  ],
  "dialogo1.7REH3PO3_v2": [
    [0.0, 3.04, "Caramba! Você acertou a exceção!"],
    [3.04, 7.52, "Esse ácido tem três H na fórmula, mas só dois se ionizam."],
    [7.52, 9.33, "Por isso, é um diácido."],
    [9.33, 11.32, "Pode olhar na equação aí."]
  ],
  "dialogo1.7RH3BO3.H3PO2_v2": [
    [0.0, 2.96, "Caramba! Você acertou a exceção!"],
    [2.96, 7.28, "Esse ácido tem três H na fórmula, mas só um se ioniza."],
    [7.28, 9.32, "Por isso, é um monoácido."],
    [9.32, 10.52, "Tá ali na equação."],
    [10.52, 12.6, "Parabéns por ter notado!"]
  ],
  "dialogo1.8_v2": [
    [0.0, 3.48, "Outra forma de classificar os ácidos é pela força!"],
    [3.48, 8.68, "Ou seja, saber se um ácido é forte, moderado ou fraco!"],
    [8.77, 14.24, "Mas antes, vamos tirar logo uma coisa do caminho: a força de um ácido não tem nada a"],
    [14.24, 16.64, "ver com o poder de corrosão dele."],
    [16.64, 22.48, "Um ácido ser forte ou fraco não quer dizer que ele seja mais ou menos corrosivo."],
    [22.48, 27.2, "A força de um ácido tem a ver com a facilidade com que ele se ioniza na água,"],
    [27.2, 28.72, "liberando H⁺."],
    [28.72, 34.16, "Entenda assim: pra mesma quantidade de ácido, quanto mais H⁺ ele libera,"],
    [34.16, 36.69, "mais forte ele é! Sacou?!"],
    [36.72, 38.71, "Deixa eu te mostrar na prática."],
    [38.96, 43.84, "Olhe estes dois ácidos aqui na nossa bancada: o ácido clorídrico e o ácido"],
    [43.84, 48.12, "isociânico, os dois puros, cada um no seu recipiente."],
    [48.3, 52.8, "Agora vem a ideia-chave: quando colocamos um ácido desses na água,"],
    [52.8, 55.2, "nem todas as moléculas se ionizam!"],
    [55.2, 58.88, "Quer ver?! Vamos começar pelo ácido isociânico."],
    [58.88, 61.8, "Pegue a pipeta aí e encha com o ácido!"]
  ],
  "dialogo1.8A_v4": [
    [0, 2.8, "Pronto! Agora, só um detalhe:"],
    [2.83, 7.9, "considere que cada sugada da pipeta pega só 100 moléculas do ácido puro."],
    [7.95, 12.65, "Na vida real, uma gotinha tem bilhões de trilhões de moléculas,"],
    [12.7, 17.55, "mas, como isso é uma simulação, a gente pode fazer essa consideração, certo?!"],
    [17.58, 21.04, "Enfim… Vai lá! Coloca essas 100 moléculas na água!"]
  ],
  "dialogo1.8B_v8": [
    [0, 3.96, "Tá, deixa eu colocar a lupa mágica aqui eeee…"],
    [4.45, 6.08, "Olha só que legal…"],
    [6.2, 9.76, "Das 100 moléculas de ácido isociânico que você colocou ali,"],
    [9.84, 12.72, "só 3 se ionizaram e liberaram H⁺!"],
    [13.27, 18.48, "Ou seja, o grau de ionização desse ácido, representado pela letra grega “alfa” aqui,"],
    [18.8, 20.24, "é de 3 em 100."],
    [20.56, 23.12, "Ou seja, é de apenas 3%."],
    [23.28, 24.48, "Isso é pouquíssimo!"],
    [25.0, 31.32, "Pelo critério químico, um ácido com grau de ionização de 3% é classificado como fraco, tá bom?!"],
    [31.74, 34.8, "Agora, olha que curioso: apesar de fraco,"],
    [34.84, 39.52, "o ácido isociânico é tóxico e muito perigoso pra saúde humana."],
    [39.6, 41.92, "Isso reforça o que eu falei lá no início:"],
    [41.96, 46.64, "a força de um ácido tem a ver com a capacidade de liberar H⁺ na água,"],
    [46.76, 49.36, "e não com o grau de periculosidade dele!"],
    [49.4, 50.4, "Lembre-se disso."]
  ],
  "dialogo1.8C_v2": [
    [0.0, 3.44, "Muito bem, agora vamos pro ácido clorídrico."],
    [3.44, 8.4, "Repare que, puro, ele é um gás, ou seja, não dá pra usar a pipeta."],
    [8.4, 13.04, "Vamos precisar de um aparelho mais sofisticado, tipo este aqui."],
    [13.44, 18.8, "Pronto, basta apertar aquele botão ali pra abrir a tubulação e borbulhar exatamente"],
    [18.8, 21.36, "cem moléculas de HCl na água."],
    [21.36, 23.8, "Vamos ver quantas se ionizam."]
  ],
  "dialogo1.8D_v2": [
    [0.0, 4.52, "Olha que legal a quantidade de H⁺ que esse ácido libera na água,"],
    [4.52, 7.2, "com a mesma quantidade de moléculas!"],
    [7.2, 10.88, "Vamos aos números: das cem moléculas borbulhadas na água,"],
    [10.88, 13.24, "noventa e dois se ionizaram!"],
    [13.24, 18.24, "Ou seja, o grau de ionização desse ácido é de noventa e dois por cento!"],
    [18.24, 20.4, "Por isso, ele é um ácido forte!"],
    [20.4, 25.0, "E aí, deu pra sacar a diferença de força entre esses dois ácidos?"]
  ],
  "dialogo1.8E_v2": [
    [0.0, 4.8, "Agora, deixa eu te mostrar a convenção que os químicos usam pra classificar a força"],
    [4.8, 7.68, "dos ácidos pelo grau de ionização."],
    [7.68, 12.68, "Como você já deve ter reparado, ele é representado pela letra grega alfa."],
    [13.12, 17.48, "Se o alfa for menor que cinco por cento, o ácido é fraco."],
    [17.82, 21.12, "Se ficar entre cinco por cento e cinquenta por cento,"],
    [21.12, 25.88, "ele é moderado. E, se o alfa for maior que cinquenta por cento,"],
    [25.88, 29.16, "o ácido é forte. É isso!"]
  ],
  "dialogo1.8F_v2": [
    [0.0, 5.52, "Muito bem! Mas você lembra que mostrar os íons na solução é só um recurso didático,"],
    [5.52, 9.28, "né? Na prática, eles são invisíveis!"],
    [9.33, 13.64, "Então, como os químicos sabem se um ácido liberou mais ou menos íons,"],
    [13.64, 15.6, "pra classificar a força dele?"],
    [15.6, 19.0, "Será que um indicador ácido-base resolve?"],
    [19.15, 24.48, "Até dá pra estimar usando indicadores, mas tem um jeito bem mais direto e visual de"],
    [24.48, 29.98, "comparar a força dos ácidos: medir a condutibilidade elétrica da solução!"],
    [30.16, 31.8, "E sabe o que é mais legal?"],
    [31.8, 36.4, "Foi justamente estudando a condutibilidade elétrica das soluções que o próprio"],
    [36.4, 38.87, "Arrhenius chegou à ideia dos íons!"],
    [39.2, 41.68, "Tá, mas como a gente faz isso?"],
    [41.68, 45.91, "É bem simples: a gente vai precisar de um aparelho como este aqui."]
  ],
  "dialogo1.8G_v3": [
    [0.0, 5.07, "O aparelho é simples: bem aqui tem uma lâmpada que tá ligada numa fonte de energia."],
    [5.87, 10.4, "E aqui estão os dois eletrodos que a gente vai usar pra atrair os íons em solução."],
    [11.12, 13.76, "Antes de prosseguir, vamos ligar o aparelho."],
    [13.84, 15.76, "Clique aqui pra ativar o circuito."]
  ],
  "dialogo1.8G_v2": [
    [0.0, 4.24, "Repare que tem uma lâmpada aqui, ligada numa fonte de energia,"],
    [4.24, 6.44, "e aqui tem dois eletrodos."],
    [6.44, 10.92, "A lógica é simples: primeiro, você liga o circuito ali."]
  ],
  "dialogo1.8G1_v3": [
    [0.0, 4.8, "Certo! Agora, toque aqui pra escolher um dos ácidos da lista pra testar."]
  ],
  "dialogo1.8G2_v3": [
    [0.0, 4.88, "Pronto! Agora, toque aqui no suporte pra descer os eletrodos até o líquido."]
  ],
  "dialogo1.8G3forte": [
    [0.0, 3.96, "Muito bem! A lâmpada acendeu de forma bem intensa, né?!"],
    [4.54, 7.92, "Isso quer dizer que o ácido escolhido é bem forte!"],
    [8.0, 16.08, "Lembre-se: quanto mais íons na solução um ácido produz, mais corrente elétrica passa e mais forte é o brilho da lâmpada."],
    [16.2, 20.16, "Então, o brilho dá uma ideia visual da força do ácido."],
    [20.24, 22.11, "Olha esse outro ácido em comparação."],
    [22.92, 25.2, "Tá vendo a lâmpada bem fraquinha?"],
    [25.28, 27.84, "É porque esse ácido ioniza pouco."],
    [28.0, 29.44, "Logo, é um ácido fraco!"]
  ],
  "dialogo1.8G3fraco": [
    [0.0, 3.36, "Olha que legal. A lâmpada acendeu bem fraquinha, né?!"],
    [4.06, 6.8, "Isso significa que o ácido escolhido é fraco!"],
    [7.28, 11.6, "Lembre-se: um ácido fraco vai liberar poucos íons na solução,"],
    [11.68, 14.32, "por isso a condução elétrica é tímida aí."],
    [14.44, 18.32, "Então, o brilho dá uma ideia visual da força do ácido."],
    [18.4, 20.56, "Olha esse outro ácido em comparação."],
    [20.94, 22.88, "Tá vendo a lâmpada bem intensa?"],
    [23.26, 25.76, "É porque esse ácido ioniza muito."],
    [25.92, 27.76, "Logo, é um ácido forte!"]
  ],
  "dialogo1.8G3fixo_v2": [
    [0.0, 6.2, "Só um detalhe: pra comparação ser justa, todas as soluções aí têm a mesma concentração, tá bom?"],
    [6.48, 10.4, "Teste outras substâncias aí pra você ter uma ideia da força delas"],
    [10.48, 12.64, "a partir da condutibilidade elétrica!"],
    [13.04, 18.48, "Você vai ver que, pra mesma concentração, cada ácido produz mais ou menos íons,"],
    [18.56, 20.8, "como pode ser visto no brilho da lâmpada."],
    [21.04, 23.82, "Testa a água também pra ver uma coisa interessante."]
  ],
  "dialogo1.8G1_v2": [
    [0.0, 5.64, "Certo! Agora, toque aqui pra escolher um dos ácidos da lista pra testar."]
  ],
  "dialogo1.8G2_v2": [
    [0.0, 5.64, "Pronto! Agora, toque aqui no suporte pra descer os eletrodos até o líquido."]
  ],
  "dialogo1.8G3_v2": [
    [0.0, 6.08, "Perfeito! Quanto mais íons na solução, mais corrente elétrica passa e mais forte é o"],
    [6.08, 7.4, "brilho da lâmpada."],
    [7.4, 11.08, "Então, o brilho dá uma pista da força do ácido."],
    [11.36, 16.16, "Só um detalhe: pra comparação ser justa, todas as soluções aí têm a mesma"],
    [16.16, 17.72, "concentração, tá bom?"],
    [17.72, 20.84, "Teste os outros ácidos e veja você mesmo!"]
  ],
  "dialogo1.8H_v3": [
    [0.0, 4.4, "Muito bem. Falta só mais uma coisa sobre a força dos ácidos…"],
    [5.01, 9.44, "Você sabia que dá pra estimar a força deles sem precisar do grau de ionização"],
    [9.6, 11.6, "nem do teste de condutibilidade?!"],
    [12.08, 15.8, "Sim! Dá pra estimar só olhando pra fórmula do ácido!"],
    [16.0, 18.0, "É isso que vou te mostrar agora."],
    [18.08, 19.75, "Toca na tela aí pra gente começar!"]
  ],
  "dialogo1.8H_v2": [
    [0.0, 1.72, "Muito bem, meu querido…"],
    [1.72, 5.32, "Falta só mais uma coisa sobre a força dos ácidos…"],
    [5.57, 10.56, "Você sabia que dá pra estimar a força deles sem precisar do grau de ionização nem do"],
    [10.56, 12.48, "teste de condutibilidade?!"],
    [12.48, 16.32, "Sim! Dá pra estimar só olhando pra fórmula do ácido!"],
    [16.32, 18.29, "É isso que vou te mostrar agora."],
    [18.29, 19.88, "Toca no play aí!"]
  ],
  "dialogo1.8I_v3": [
    [0.0, 4.16, "Certo, vamos ver como estimar a força do ácido pela fórmula."],
    [4.4, 6.6, "Vamos começar pelos hidrácidos."],
    [7.2, 9.6, "Os fortes primeiro. São três:"],
    [9.68, 12.24, "ácido clorídrico, HCl;"],
    [12.32, 14.88, "ácido bromídrico, HBr;"],
    [14.92, 17.12, "e ácido iodídrico, HI."],
    [17.52, 21.25, "Pronto! Esses são os hidrácidos fortes que conhecemos."],
    [21.95, 24.4, "Agora, os moderados…"],
    [24.44, 27.2, "Na verdade, tem só um hidrácido moderado:"],
    [27.28, 30.72, "o ácido fluorídrico, HF. Só esse mesmo!"],
    [31.59, 37.36, "E olha que curioso: mesmo sem ser forte, ele é tão perigoso que corrói até o vidro!"],
    [37.48, 41.0, "Mais uma prova de que força não tem nada a ver com corrosão."],
    [41.65, 44.48, "Por fim, os hidrácidos fracos:"],
    [44.55, 47.6, "Tirando esses quatro, todos os outros são fracos."],
    [47.68, 49.11, "Veja alguns exemplos aqui…"]
  ],
  "dialogo1.8I_v2": [
    [0.0, 4.4, "Certo, vamos ver como estimar a força do ácido pela fórmula."],
    [4.4, 6.76, "Vamos começar pelos hidrácidos."],
    [7.28, 8.72, "Os fortes primeiro."],
    [8.72, 13.76, "São três: ácido clorídrico, HCl; ácido bromídrico,"],
    [13.76, 17.6, "H bê érri; e ácido iodídrico, H í."],
    [17.6, 20.84, "Pronto! Esses são os hidrácidos fortes."],
    [21.2, 23.32, "Agora, os moderados…"],
    [23.32, 27.96, "Na verdade, tem só um hidrácido moderado: o ácido fluorídrico,"],
    [27.96, 30.36, "H éfi. Só esse mesmo!"],
    [30.55, 36.36, "E olha que curioso: mesmo sem ser forte, ele é tão perigoso que corrói até o vidro!"],
    [36.36, 40.17, "Mais uma prova de que força não tem nada a ver com corrosão."],
    [40.56, 44.32, "Por fim, os hidrácidos fracos: tirando esses quatro,"],
    [44.32, 46.08, "todos os outros são fracos."],
    [46.08, 48.12, "Veja alguns exemplos aqui…"]
  ],
  "dialogo1.8I1_v2": [
    [0.0, 3.48, "É isso. Vamos pros oxiácidos agora!"]
  ],
  "dialogo1.8J_v5": [
    [0.0, 2.8, "Tá, vamos pros oxiácidos agora."],
    [3.04, 7.72, "Nos livros didáticos tem um macete bem legal pra estimar a força desses ácidos."],
    [7.92, 11.88, "Pra isso, a gente só precisa da fórmula química deles."],
    [12.54, 16.0, "De forma geral, os oxiácidos têm essa fórmula aqui:"],
    [16.8, 22.12, "onde “a” é o total de hidrogênios do ácido e “b” o total de oxigênios."],
    [22.56, 26.72, "Aí basta subtrair “b – a” e analisar essa diferença."],
    [27.12, 30.8, "Se essa diferença der 3 ou 2, o ácido é forte."],
    [31.5, 33.68, "Se der 1, o ácido é moderado."],
    [34.16, 36.48, "E, se der zero, o ácido é fraco!"],
    [37.11, 41.12, "Só fica de olho numa exceção famosa: o ácido carbônico."],
    [41.52, 45.76, "Pela conta, ele seria moderado, mas, na verdade, ele é fraco,"],
    [45.88, 49.44, "conforme pode ser confirmado pelo seu grau de ionização aqui."]
  ],
  "dialogo1.8J_v2": [
    [0.0, 4.32, "Pros ókissiácidos, tem um macete bem legal pra prever a força:"],
    [4.32, 8.96, "basta pegar o número de oxigênios da fórmula e subtrair o número de hidrogênios"],
    [8.96, 12.38, "ionizáveis! Sim, é só isso mesmo!"],
    [12.38, 16.76, "Agora, os resultados: se a subtração der três ou dois,"],
    [16.76, 20.88, "o ácido é forte. Se der um, o ácido é moderado."],
    [20.88, 23.76, "E, se der zero, o ácido é fraco!"],
    [23.76, 27.89, "Só fica de olho numa exceção famosa: o ácido carbônico."],
    [27.89, 31.76, "Pela conta, ele seria moderado, mas, na verdade, é fraco,"],
    [31.76, 33.96, "tá? Facinho, né?!"]
  ],
  "dialogo1.8h2o_v5": [
    [0.0, 4.16, "Olha que interessante. Com a água pura, a lâmpada não acende!"],
    [4.48, 9.12, "Ela até se ioniza, mas tão pouquinho que quase não tem íons livres,"],
    [9.2, 12.8, "e aí a corrente que passa é fraca demais pra acender a lâmpada."],
    [13.04, 15.2, "Sem íons, sem condutibilidade!"],
    [16.15, 17.76, "Pode continuar testando aí."],
    [17.8, 20.95, "Ou, quando quiser, clique em OK pra continuar."]
  ],
  "dialogo1.8h2o_v2": [
    [0.0, 1.52, "Olha que interessante!"],
    [1.52, 4.16, "A água pura não acende a lâmpada."],
    [4.16, 8.4, "Isso acontece porque ela não tem íons que o aparelho consiga detectar."],
    [8.4, 11.32, "Sem íons, sem condutibilidade."]
  ],
  "dialogo1.9GR_v3": [
    [0.0, 4.64, "Exatamente! Pronto, você calculou o NOX do cloro: mais 1!"],
    [4.96, 5.84, "Muito bem…"]
  ],
  "dialogo1.9GW_v3": [
    [0.0, 4.28, "Calma, vamos pensar: o oxigênio aqui é menos 2."],
    [4.48, 6.88, "O hidrogênio aqui é mais 1."],
    [6.91, 10.16, "Pra soma dar zero, aqui só pode ser mais 1."],
    [10.24, 14.0, "Vamos conferir: mais 1 com mais 1 dá mais 2."],
    [14.08, 16.32, "Com o menos 2 daqui, dá zero."],
    [16.44, 19.6, "Então tá certo: o NOX do cloro é mais 1."]
  ],
  "dialogo1.9H_v4": [
    [0, 4.88, "Com o NOX calculado, a gente vai precisar de uma tabela pra dar nome ao ácido,"],
    [5.04, 7.6, "mas a gente vai montar essa tabela juntos, tá bom?!"],
    [7.72, 10.48, "Você vai ver que é beeemmm simples. Vamos lá!"],
    [11.43, 16.08, "O NOX do elemento central nos oxiácidos varia de mais 1 a mais 7!"],
    [17.18, 21.28, "De mais 1 a mais 4, a gente diz que o NOX éééé… baixo!"],
    [22.24, 26.88, "E, quando o NOX é baixo, a terminação do nome é OSO. Pegou?"],
    [27.76, 32.16, "E, se além de baixo ele for um dos menores, mais 1 ou mais 2,"],
    [32.2, 34.24, "a gente coloca o prefixo HIPO."],
    [35.26, 40.72, "Agora, se o NOX for de mais 5 a mais 7, a gente diz que ele é alto!"],
    [40.76, 44.6, "Quando o NOX é alto, a terminação do nome é ICO."],
    [45.12, 48.32, "E, se além de alto ele for o maior, mais 7,"],
    [48.36, 52.64, "a gente coloca o prefixo HIPER, ou PER, que é o mais usado."],
    [52.71, 53.76, "Pronto. É isso!"],
    [54.55, 57.84, "Agora, vamos usar a tabela aí pra dar nome pro ácido."],
    [57.92, 59.68, "Toque na tela pra gente continuar."]
  ],
  "dialogo1.9H1_v4": [
    [0.0, 5.12, "Certo, vamo seguir com a nomenclatura. Antes, o NOX do cloro é +1."],
    [5.52, 8.0, "Esse NOX é alto ou baixo?"]
  ],
  "dialogo1.9H1R_v3": [
    [0, 3.52, "Certo! Se é baixo, a terminação é OSO."]
  ],
  "dialogo1.9H1W_v3": [
    [0, 5.2, "Calma, olhe a tabela: até mais 4, o NOX é considerado baixo."],
    [5.32, 8.24, "E, se é baixo, a terminação é OSO, né?"]
  ],
  "dialogo1.9H2_v4": [
    [0, 5.68, "Tá… E, além de baixo, ele é um dos menores NOX possíveis?"]
  ],
  "dialogo1.9H2R_v3": [
    [0, 4.48, "Isso! Se é um dos menores, a gente coloca o prefixo HIPO."]
  ],
  "dialogo1.9H2W_v3": [
    [0, 6.36, "Pera aí… Olhe a tabela… Os menores NOX são mais 1 e mais 2."],
    [6.56, 11.52, "O do cloro deu mais 1! Então, nesse caso, tem o prefixo HIPO. Né?"]
  ],
  "dialogo1.9H3_v3": [
    [0, 3.92, "Então pronto! Agora, vamos dar nome à substância…"],
    [3.96, 8.16, "O nome dela é… ácido… cloro…"],
    [8.3, 13.6, "Tem o prefixo HIPO… e a terminação OSO… Ácido hipocloroso!"],
    [14, 15.68, "É isso! Conseguimos!"]
  ],
  "dialogo1_v2": [
    [0.0, 4.23, "Parte 1. O que são substâncias inorgânicas?"],
    [4.88, 9.36, "Desde que a química se firmou como ciência, lá pelo fim do século 18,"],
    [9.36, 14.55, "os químicos já registraram mais de cem milhões de substâncias diferentes!"],
    [14.91, 20.16, "Pra facilitar o estudo, esse mundo gigante foi dividido em dois grandes grupos:"],
    [20.16, 25.12, "as substâncias orgânicas, que, simplificando, são aquelas formadas principalmente"],
    [25.12, 31.12, "por carbono, e as substâncias inorgânicas, que reúnem quase todo o resto da tabela"],
    [31.12, 36.64, "periódica. Só um detalhe: algumas substâncias com carbono são estudadas como"],
    [36.64, 40.68, "inorgânicas, como o gás carbônico e o ácido carbônico,"],
    [40.68, 43.0, "que você vai conhecer daqui a pouco."]
  ],
  "dica1_v3": [
    [0.0, 5.18, "Para saber qual frasco contém o ácido, basta olhar para os íons em solução."],
    [5.18, 8.16, "Procure o frasco que contém cátions H⁺."]
  ],
  "dialogo0_v3": [
    [0.0, 5.16, "Olá… Seja bem-vindo a mais uma aula audiovisual interativa desenvolvida pelo"],
    [5.16, 7.08, "professor Amauri Junior!"],
    [7.08, 9.12, "E o assunto da vez éé…"],
    [9.12, 13.03, "ácidos! Na verdade, ácidos inorgânicos."],
    [13.4, 17.32, "A ideia aqui é aprender o geralzão, nada de aprofundar."],
    [17.63, 22.72, "Primeiro, vamos aprender os tipos de substâncias inorgânicas e como diferenciá-las."],
    [22.72, 27.92, "Depois, sobre os ácidos, vamos ver a definição do químico sueco Svante Arrhenius,"],
    [27.92, 31.4, "alguns critérios de classificação e, principalmente,"],
    [31.4, 34.4, "as regras de nomenclatura desse grupo de substâncias,"],
    [34.4, 39.52, "tá bom?! Tudo isso é assunto do 1º ano do ensino médio e é extremamente"],
    [39.52, 41.99, "importante pra quem vai fazer o ENEM."],
    [41.99, 46.15, "A navegação do app é simples: clique aqui pra entrar no assunto."],
    [46.15, 51.28, "Quando tiver piscando, clique no play pra ouvir a aula e clique de novo pra pausar."],
    [51.28, 55.04, "Se precisar voltar a última fala, você clica bem aqui."],
    [55.04, 59.24, "Se precisar navegar por outros subtópicos, clique aqui no sumário."],
    [59.24, 64.24, "Dá pra mudar a velocidade de fala, colocar legendas e também dá pra ir direto pra"],
    [64.24, 67.52, "qualquer parte do assunto abordado, sem rodeios."],
    [67.52, 72.2, "No mais, é isso. Quando quiser, clique no play ali pra começar."]
  ],
  "dialogo1.1A_v4": [
    [0.0, 3.04, "Muito bem, vamo começar pelos ácidos…"],
    [3.04, 6.08, "Eles são bem fáceis de identificar pela fórmula."],
    [6.08, 8.4, "Quer ver?! Vamo lá:"],
    [9.06, 14.5, "Nas substâncias inorgânicas, a fórmula dos ácidos sempre vai começar com o H na"],
    [14.5, 15.74, "frente."],
    [16.06, 20.46, "Tá, dá uma olhada nesses exemplos de ácidos inorgânicos bem aqui."],
    [20.46, 24.38, "Veja que em todos eles, o hidrogênio fica na frente da fórmula,"],
    [24.38, 26.3, "exatamente como mencionamos."],
    [26.3, 27.38, "Tá vendo?"],
    [27.87, 32.18, "Mas fica de olho que existem duas exceções entre as substâncias compostas:"],
    [32.18, 37.62, "a água, H₂O, e a água oxigenada, H₂O₂."],
    [37.72, 41.29, "Elas começam com H, mas não entram no grupo dos ácidos,"],
    [41.29, 42.18, "tá bom?"],
    [42.6, 47.28, "Não vai esquecer: se começar com H e não for uma dessas exceções,"],
    [47.28, 49.72, "a substância deve ser um ácido."],
    [49.72, 54.4, "Olhe de novo pros exemplos aí e clica em “ok” pra gente ir pro próximo."]
  ],
  "dialogo1.1B_v4": [
    [0.0, 2.64, "Certo, vamo pras bases…"],
    [2.64, 8.58, "Primeiro, a regra geral, que também é simples: Quase todas as bases terminam com o"],
    [8.58, 11.74, "grupo OH na fórmula química."],
    [12.06, 15.86, "Dá uma olhada nesses exemplos pra ver a regra na prática…"],
    [16.11, 19.02, "Percebe que todos terminam em OH?"],
    [19.02, 23.98, "Repare também que, antes do OH, quase sempre vem um metal."],
    [23.98, 27.9, "Ah! Tem uma exceção importante à regra geral: a amônia,"],
    [27.9, 33.86, "NH₃. Ela não tem OH na fórmula, mas é uma base pelo critério químico,"],
    [33.86, 36.27, "que a gente vai ver em outro app, tá bom?"],
    [36.27, 40.9, "Então já sabe: se a fórmula terminar em OH, ou se for a amônia,"],
    [40.9, 43.5, "a substância deve ser uma base."],
    [43.5, 47.46, "Olha aí e depois toca no OK pra gente ver os óxidos."]
  ],
  "dialogo1.1C_v4": [
    [0.0, 1.92, "Vamo pros óxidos agora."],
    [1.92, 6.94, "Começando pela regra geral: Se a substância tiver só dois elementos,"],
    [6.94, 10.9, "e um deles for o oxigênio escrito do lado direito da fórmula,"],
    [10.9, 13.18, "pronto: é um óxido!"],
    [13.5, 19.38, "Certo. Agora dá uma olhada bem de perto nesses exemplos e veja a regra geral!"],
    [19.71, 25.06, "Perceba: todos têm só dois elementos, com o oxigênio do lado direito da fórmula."],
    [25.06, 30.1, "Tá vendo? Tá, quando quiser, clique em ok que a gente vai pro último grupo:"],
    [30.1, 31.54, "os sais."]
  ],
  "dialogo1.1D_v5": [
    [0.0, 2.88, "Muito bem, pra fechar, os sais."],
    [2.88, 7.62, "Aqui a gente vai por exclusão: Se o composto não começa com H,"],
    [7.62, 12.02, "não termina em OH nem é binário com oxigênio, ou seja,"],
    [12.02, 17.34, "se não é ácido, base, nem óxido, pronto, deve ser um sal!"],
    [17.66, 21.62, "Ok, vamos ver alguns exemplos aqui na nossa prateleira."],
    [21.87, 24.62, "Observe bem as fórmulas desses compostos."],
    [24.62, 28.78, "Nenhum deles começa com H nem termina em OH."],
    [28.78, 32.54, "Alguns até têm oxigênio, mas têm mais de dois elementos,"],
    [32.54, 34.46, "então não são óxidos."],
    [34.46, 37.02, "Por isso, todos aí são sais!"],
    [37.02, 38.45, "Bem facinho, né?"],
    [38.92, 42.68, "Basta usar a regra de exclusão que é difícil errar."],
    [42.68, 46.3, "Sobre a identificação das substâncias inorgânicas pela fórmula,"],
    [46.3, 49.14, "é isso! Deu pra pegar tudo direitinho?"],
    [49.3, 52.9, "Então bora fazer um quiz rapidinho pra ver o que você aprendeu."],
    [52.9, 55.06, "Clica no botão de quiz ali."]
  ],
  "dialogo1.1_v3": [
    [0.0, 4.96, "Dentro do universo inorgânico, as substâncias são organizadas em grupos de acordo"],
    [4.96, 6.72, "com as suas propriedades."],
    [6.72, 11.0, "No ensino médio, estudamos principalmente quatro grandes grupos:"],
    [11.0, 15.24, "os ácidos, as bases, os sais e os óxidos."],
    [15.58, 19.36, "Como eu já disse, este app vai focar só nos ácidos."],
    [19.36, 24.64, "Mas… por uma questão puramente didática, quero te mostrar primeiro como"],
    [24.64, 27.84, "diferenciar esses grupos só olhando pra fórmula química,"],
    [27.84, 33.84, "tá bom?! Uma coisa importante antes: essa diferenciação pela fórmula é só um macete"],
    [33.84, 35.2, "pra ajudar a gente."],
    [35.2, 40.16, "Do ponto de vista químico, cada grupo é definido pelo comportamento da substância,"],
    [40.16, 42.53, "como você vai ver mais à frente, ok?"],
    [42.53, 44.76, "Então é isso! Vamos começar?"]
  ],
  "dialogo1.2_v3": [
    [0.0, 5.16, "Pronto! Agora que você já sabe diferenciar as principais substâncias inorgânicas,"],
    [5.16, 9.08, "vamos voltar pro foco do aplicativo: os ácidos."],
    [9.51, 14.32, "A palavra ácido vem do latim acidus, que quer dizer “azedo”."],
    [14.32, 18.52, "Por isso, no dia a dia, coisas azedas, como o limão e o vinagre,"],
    [18.52, 19.96, "costumam ter ácidos."],
    [19.96, 20.84, "Sacou?"],
    [21.25, 26.24, "Porém… você sabe que não dá pra sair provando produtos químicos por aí pra saber se"],
    [26.24, 31.28, "são azedos, né? Ainda mais porque alguns ácidos são extremamente corrosivos e"],
    [31.28, 36.8, "perigosos! Por isso, os químicos precisavam de uma definição que não dependesse do"],
    [36.8, 42.08, "paladar. Uma das mais importantes foi criada no fim do século 19 pelo químico"],
    [42.08, 44.32, "sueco Svante Arrhenius."],
    [44.32, 49.28, "Ela explica o que é um ácido pelo que acontece quando ele é misturado à água."],
    [49.28, 51.8, "Deixa eu te mostrar logo essa definição."]
  ],
  "dialogo1.3A_v3": [
    [0.0, 2.56, "Olha esta outra substância aqui…"],
    [2.56, 4.32, "Também tá sem rótulo."],
    [4.32, 5.76, "Será que é um ácido?"],
    [5.76, 7.8, "Só tem um jeito de saber…"],
    [7.8, 12.32, "Eeeencheeee… agora coloca na água eeeeee…"],
    [12.32, 19.1, "pronto. Agora é só esperar e olhar bem de perto pela lupa mágica eeee…"],
    [20.29, 22.56, "Olha aí… liberou H⁺!"],
    [22.56, 25.6, "Então essa substância também é um ácido."],
    [25.6, 27.72, "Num é bem fácil de identificar?!"],
    [27.76, 33.68, "Só pra você saber: esse é o ácido carbônico, de fórmula H₂CO₃."],
    [33.68, 38.64, "Ele é um dos responsáveis pelo sabor azedinho dos refrigerantes e da água com gás."],
    [38.64, 42.4, "Para produzi-lo, basta borbulhar gás carbônico na água."],
    [42.4, 43.96, "Simples assim."]
  ],
  "dialogo1.3B1_v3": [
    [0.0, 6.08, "Pronto… Agora, arraste a pipeta até a água e aperte de novo a ponta pra soltar o"],
    [6.08, 7.8, "líquido no béquer."]
  ],
  "quizf-0": [
    [0.0, 2.24, "Certo, vamos ver se você entendeu."],
    [3.31, 5.92, "Questão 1: esse ácido aqui é?"]
  ],
  "quizf-2": [
    [0.0, 3.36, "Questão 2: qual é o ácido mais forte?"]
  ],
  "quizf-3": [
    [0.0, 4.56, "Questão 3: toque nos frascos em ordem crescente de força."]
  ],
  "dicaf-1": [
    [0.0, 3.76, "Hum, não é bem isso. Lembra da convenção:"],
    [3.84, 7.84, "se o α for menor que 5%, o ácido é fraco;"],
    [7.92, 11.12, "entre 5% e 50%, é moderado;"],
    [11.2, 14.08, "e maior que 50%, é forte."],
    [14.16, 15.44, "Olha o α de novo!"]
  ],
  "dicaf-2a": [
    [0.0, 6.32, "Quase! Compara os alfas: quanto maior o grau de ionização, mais forte é o ácido."]
  ],
  "dicaf-2b": [
    [0.0, 6.4, "Quase! Repara nas lupas: o ácido mais forte é o que libera mais H⁺ na água."]
  ],
  "dicaf-3": [
    [0.0, 3.76, "Opa, a ordem não tá certa. Começa pelo mais fraco,"],
    [3.8, 7.28, "o que tem o menor α ou menos H⁺ na lupa,"],
    [7.32, 8.88, "e termina no mais forte."]
  ],
  "dicaf-certa": [
    [0.0, 2.88, "Olha, a resposta certa é essa aqui."]
  ],
  "dialogo1.8n": [
    [0.0, 3.84, "Não, calma. Tem que despejar na água. Tenta de novo."]
  ],
  "dialogo1.3Bn": [
    [0.0, 2.96, "Não, pera. Tem que jogar na água, lembra?"]
  ],
  "dialogo1.3B2_v3": [
    [0.0, 2.6, "Isso! Agora, olha aqui…"],
    [2.96, 5.92, "Olha só. Também liberou H⁺."],
    [5.92, 9.92, "Ou seja, essa substância também é um ácido de Arrhenius."],
    [9.92, 13.36, "Vou colocar a etiqueta aqui pra você saber que ácido é esse."],
    [13.36, 14.36, "Olha aí:"],
    [14.79, 16.96, "é o ácido fosfórico!"],
    [17.32, 19.58, "Ficou mais claro pra você?"],
    [19.58, 25.04, "Um detalhe legal sobre esse ácido: todo refrigerante com gás tem ácido carbônico,"],
    [25.04, 29.28, "mas os refrigerantes de cola também levam ácido fosfórico."],
    [29.28, 34.2, "É ele que dá aquele sabor azedinho mais marcante, que equilibra a quantidade enorme"],
    [34.2, 36.0, "de açúcar dessas bebidas."],
    [36.0, 37.64, "Bacana, né?!"]
  ],
  "dialogo1.3B_v3": [
    [0.0, 3.04, "Tá, vamo pra só mais um exemplo."],
    [3.04, 6.78, "Olha esta outra substância sem rótulo aqui…"],
    [6.78, 8.64, "Será que é um ácido?"],
    [8.64, 12.04, "Só tem um jeito de saber: testando na água."],
    [12.04, 15.91, "Mas, agora, quem vai fazer o teste é você, tá bom?!"],
    [15.91, 21.63, "Vamos lá! Primeiro, arraste a pipeta até a substância desconhecida e aperte a ponta"],
    [21.63, 24.2, "dela pra sugar um pouco do líquido."]
  ],
  "dialogo1.3R_v3": [
    [0.0, 5.72, "Só pra você saber: esse é o ácido clorídrico, de fórmula HCl."],
    [5.72, 10.28, "E, por curiosidade, ele está no nosso estômago: é um dos componentes do suco"],
    [10.28, 11.48, "gástrico."],
    [11.92, 16.88, "Ele deixa o estômago bem ácido, o que ajuda na digestão dos alimentos e ainda mata"],
    [16.88, 20.52, "muitos micro-organismos que chegam junto com a comida."]
  ],
  "dialogo1.3_v7": [
    [0.0, 5.32, "Segundo Arrhenius, ácidos são substâncias que, quando dissolvidas em água,"],
    [5.32, 9.48, "liberam como único cátion o íon H⁺."],
    [9.8, 12.76, "Ok, parece complicado, mas não é não!"],
    [12.76, 14.92, "Na verdade, é bem simples."],
    [14.92, 18.52, "Vamo pro nosso experimento lúdico pra entender essa definição."],
    [18.52, 23.68, "Tudo que a gente precisa é de um pouco de água, como essa que tá bem aqui no béquer."],
    [24.1, 27.16, "Agora, vamos pegar uma substância como exemplo."],
    [27.16, 31.04, "Essa aqui… Repare que ela não tem rótulo."],
    [31.23, 35.28, "Pra saber se ela é um ácido de Arrhenius, a gente pega uma porção dela,"],
    [35.28, 38.72, "assim… e coloca na água, bem assim."],
    [39.14, 44.1, "Agora, vamos usar uma lupa mágica pra ver o que aparece nessa solução…"],
    [45.54, 48.08, "Tá aí… o H⁺!"],
    [48.25, 53.88, "Então, sim: se liberou H⁺ em água, a substância é um ácido de Arrhenius."],
    [53.88, 58.49, "Bem simples, né? Repare que até tem uns ânions cloreto ali no fundo,"],
    [58.49, 61.77, "mas, pra ser ácido, o ânion é indiferente."],
    [61.77, 66.29, "O importante é que apareça o H⁺, como é o caso do exemplo aqui."]
  ],
  "dialogo1.4A_v3": [
    [0.0, 5.28, "Existem vários indicadores, mas um dos mais usados em laboratório é o papel de"],
    [5.28, 8.47, "tornassol. Um papelzinho como este aqui."],
    [9.08, 11.44, "Este é o papel de tornassol azul."],
    [11.44, 13.6, "Basta encostar ele na solução."],
    [13.6, 17.68, "Em contato com um ácido, essa versão do tornassol fica vermelha."],
    [17.68, 19.2, "Quer ver? Testa aí!"],
    [19.2, 22.6, "É só pegar um e soltar na solução ácida."]
  ],
  "dialogo1.4B_v4": [
    [0.0, 2.52, "Pronto, olha como ficou vermelho…"],
    [2.86, 7.04, "O vermelho aí indica a presença de íons H⁺ na solução."],
    [7.04, 11.52, "E, se tem H⁺, pela definição de Arrhenius, a solução é ácida,"],
    [11.52, 12.36, "certo?"],
    [12.72, 15.8, "Se precisar de outro papel, é só puxar do bloquinho."],
    [15.8, 19.4, "Se não, quando quiser, aperta o play pra continuar."]
  ],
  "dialogo1.4_v3": [
    [0.0, 4.88, "Perfeito! Agora você já sabe o que Arrhenius dizia sobre os ácidos."],
    [4.88, 9.68, "Mas deixa eu esclarecer uma coisa: é claro que não dá pra ver os íons H⁺ numa"],
    [9.68, 14.32, "solução. Eles são pequenos demais, menores até que um átomo!"],
    [14.32, 18.77, "Isso aqui é só um recurso didático, pra facilitar o entendimento."],
    [18.77, 23.68, "Então, pra saber se uma solução tem H⁺, a gente usa substâncias que mudam de"],
    [23.68, 25.6, "cor na presença desse íon."],
    [25.6, 29.24, "São os chamados indicadores ácido-base."]
  ],
  "dialogo1.5A1_v3": [
    [0.0, 4.04, "Hoje, a gente escreve essa equação de um jeito um pouco diferente."],
    [4.04, 5.32, "Vamo lá!"],
    [5.84, 10.48, "Arrhenius dizia que o ácido, na água, libera H⁺."],
    [10.48, 14.4, "Mas hoje a gente sabe que esse H⁺ não fica sozinho:"],
    [14.4, 19.24, "ele é capturado por uma molécula de água e forma o H₃O⁺,"],
    [19.24, 21.0, "o íon hidrônio."],
    [21.45, 25.29, "Então, reescrevendo a equação com a água, fica assim:"],
    [25.29, 29.21, "HCl… mais… H₂O…"],
    [29.21, 32.45, "forma… H₃O⁺…"],
    [32.45, 35.01, "mais… Cl⁻."],
    [35.12, 39.41, "Pronto! Esse é o jeito moderno de escrever a ionização."],
    [41.03, 44.59, "Mas, como o nosso foco aqui é a abordagem de Arrhenius,"],
    [44.59, 47.59, "vamos seguir com a equação do jeito que ele escrevia."],
    [47.59, 50.15, "Ela não está errada, só é mais simples."],
    [50.15, 53.67, "E simplificar a química pra você também é o nosso objetivo,"],
    [53.67, 54.59, "né?"]
  ],
  "dialogo1.5A2_v3": [
    [0.0, 3.28, "Antes de continuar, dois detalhes importantes."],
    [3.28, 6.96, "O primeiro: o HCl é uma molécula, certo?!"],
    [6.96, 12.8, "Mas, ao reagir com água, ele se transforma em íons: um cátion e um ânion."],
    [12.8, 16.16, "A gente chama essa transformação de ionização."],
    [16.16, 19.1, "Vem daí o nome \"equação de ionização\","],
    [19.1, 23.3, "nesse caso, a equação de ionização do ácido clorídrico."],
    [23.6, 28.5, "O segundo detalhe: numa solução, a quantidade de cargas positivas"],
    [28.5, 32.1, "é sempre igual à de cargas negativas, tá bom?!"],
    [32.15, 35.4, "Como tem uma carga positiva aqui, no H⁺,"],
    [35.7, 38.3, "tem que ter uma negativa aqui, no cloreto."],
    [38.7, 42.25, "A gente diz que a solução é eletricamente neutra."],
    [42.3, 46.5, "Ou seja, a soma das cargas sempre vai ser zero!"],
    [46.55, 49.2, "Lembre-se disso, vai ser importante mais à frente."]
  ],
  "dialogo1.5A_v7": [
    [0, 3.3, "Certo, deixa eu te mostrar como se monta essa equação."],
    [3.3, 5.1, "É bem fácil, você vai ver."],
    [5.1, 8.4, "A gente vai usar os mesmos ácidos de ainda há pouco, tá?"],
    [8.68, 11.1, "Vamos começar pelo HCl aqui."],
    [11.1, 14.5, "Vamos lá. Primeiro, do jeito que Arrhenius fazia."],
    [14.75, 18.9, "H… Cl… Dissolve na água…"],
    [19.05, 22.5, "E o resultado é… um cátion H⁺."],
    [22.75, 25.35, "E um ânion Cl⁻ bem aqui."],
    [25.35, 26.85, "Pronto! É isso!"],
    [26.9, 30.15, "Essa é a equação de ionização do HCl."],
    [30.15, 31.6, "Facinho, né?"]
  ],
  "dialogo1.5B_v3": [
    [0.0, 5.73, "Vejamos o próximo exemplo: o ácido carbônico, H₂CO₃."],
    [5.73, 8.08, "Como fica a equação de ionização dele?"],
    [8.08, 11.76, "Vamo ver… H₂CO₃…"],
    [11.76, 14.64, "Coloca na água… e libera…"],
    [14.64, 19.6, "hum, pera aí. Nesse ácido, cada hidrogênio pode sair como um H⁺,"],
    [19.6, 22.72, "certo? E tem dois hidrogênios na molécula."],
    [22.72, 26.72, "Se os dois saírem, teremos dois H⁺ liberados, concorda?"],
    [26.72, 28.12, "É isso!"],
    [28.64, 32.72, "Só toma cuidado pra não escrever H₂⁺ no lugar."],
    [32.72, 37.4, "Arrhenius falava em H⁺: cada hidrogênio sai sozinho,"],
    [37.4, 43.8, "como um H⁺. Então: dois hidrogênios aqui, dois H⁺ aqui."],
    [44.32, 49.08, "Agora, o ânion… O ânion é todo o resto da fórmula."],
    [49.08, 51.72, "Assim! Falta a carga."],
    [51.72, 55.76, "Lembra do que eu falei antes: a soma das cargas tem que dar zero."],
    [55.76, 60.08, "Se tem dois H⁺, a carga do ânion tem que ser dois menos,"],
    [60.08, 62.04, "certo? Pronto, tá aí!"],
    [62.04, 63.48, "Deu pra pegar?!"]
  ],
  "dialogo1.5Cn_v3": [
    [0.0, 5.48, "Quase! Vamos pensar juntos: cada H⁺ tem uma carga positiva,"],
    [5.48, 10.04, "e aqui são três. Lembra que a soma das cargas tem que dar zero?"],
    [10.04, 13.8, "Então, quantas cargas negativas o ânion precisa ter?"],
    [13.8, 15.32, "Tenta de novo!"]
  ],
  "dialogo1.5C_v3": [
    [0.0, 3.04, "Só mais um exemplo: o ácido fosfórico aqui."],
    [3.04, 5.28, "Vamos direto ao ponto!"],
    [5.33, 7.04, "H₃PO₄."],
    [7.04, 10.96, "Coloca na água… Agora são três hidrogênios no ácido."],
    [10.96, 15.0, "Se os três saírem, teremos três H⁺, assim!"],
    [15.52, 18.84, "Já o resto da molécula forma o ânion, certo?"],
    [18.84, 21.12, "Então fica PO₄!"],
    [21.12, 23.0, "Agora falta a carga…"],
    [23.0, 25.12, "A gente já sabe que é negativa."],
    [25.12, 26.84, "Mas de quanto?"]
  ],
  "dialogo1.5Cy_v3": [
    [0.08, 3.72, "Perfeito! Parabéns, você entendeu!"]
  ],
  "dialogo1.5_v5": [
    [0.0, 3.44, "Muito bem! Ácido na água libera íons."],
    [3.44, 4.96, "Isso a gente já sabe."],
    [4.96, 9.16, "Agora, precisamos aprender a representar isso numa equação química,"],
    [9.16, 12.45, "a chamada equação de ionização."],
    [12.45, 17.01, "Mas, assim… a gente vai usar a forma simplificada da equação,"],
    [17.01, 20.69, "do jeito que Arrhenius fazia lá no fim do século 19."],
    [20.69, 25.49, "Eu também vou te mostrar a forma mais moderna, em que a água participa da reação,"],
    [25.49, 29.37, "mas o nosso foco aqui é a abordagem de Arrhenius, tá bom?!"]
  ],
  "dialogo1_v6": [
    [0.00, 5.20, "Certo, vamo começar nossa aula respondendo uma pergunta que parece óbvia, mas não é:"],
    [5.97, 8.75, "afinal, o que são substâncias inorgânicas?"],
    [9.88, 14.08, "Desde que a química se firmou como ciência, lá pelo fim do século 18,"],
    [14.16, 19.04, "os químicos de todo o mundo já descobriram ou criaram mais de cem milhões"],
    [19.12, 21.04, "de substâncias diferentes!"],
    [21.11, 24.48, "E aqui, no nosso laboratório, você vê algumas delas."],
    [24.56, 28.56, "Mas elas não são nem uma gota nesse oceano de substâncias!"],
    [28.63, 33.84, "Pra facilitar o estudo, esse mundo gigante foi dividido em dois grandes grupos."],
    [33.92, 37.68, "De um lado, as substâncias orgânicas, que, simplificando,"],
    [37.76, 40.64, "são aquelas formadas principalmente por carbono,"],
    [40.72, 45.12, "com átomos ligados em cadeias espantosas, que podem ser enormes!"],
    [45.50, 48.08, "Do outro, as substâncias inorgânicas,"],
    [48.12, 51.20, "que reúnem quase todo o resto da tabela periódica."]
  ],
  "dialogo1.1E_v3": [
    [0.0, 3.56, "Certo, agora vamos juntar tudo num joguinho!"],
    [3.87, 7.6, "Esta aqui é a nossa prateleira de substâncias inorgânicas."],
    [7.6, 11.28, "O jogo é bem simples: vou colocar uns frascos na tela."],
    [11.28, 15.32, "Você olha a fórmula e arrasta cada frasco pra prateleira certa,"],
    [15.32, 17.28, "de acordo com o que aprendeu, tá bom?"],
    [17.28, 19.72, "Aperta em “Jogar” pra começar."]
  ],
};
