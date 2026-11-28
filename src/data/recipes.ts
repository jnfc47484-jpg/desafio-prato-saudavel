import type { ModuleId, Recipe } from "../types";

const photos = [
  "photo-1525351484163-7529414344d8", "photo-1547592180-85f173990554", "photo-1488477181946-6428a0291777",
  "photo-1512621776951-a57141f2eefd", "photo-1488477181946-6428a0291777", "photo-1562059390-a761a084768e",
  "photo-1512621776951-a57141f2eefd", "photo-1608039829572-78524f79c4c7", "photo-1525351484163-7529414344d8",
  "photo-1488477181946-6428a0291777", "photo-1547592180-85f173990554", "photo-1604908176997-125f25cc6f3d",
  "photo-1547592180-85f173990554", "photo-1519708227418-c8fd9a32b7a2", "photo-1512621776951-a57141f2eefd",
  "photo-1473093295043-cdd812d0e601", "photo-1604908176997-125f25cc6f3d", "photo-1512621776951-a57141f2eefd",
  "photo-1512621776951-a57141f2eefd", "photo-1565299624946-b28f40a0ae38", "photo-1547592180-85f173990554",
  "photo-1540420773420-3366772f4999", "photo-1512621776951-a57141f2eefd", "photo-1512621776951-a57141f2eefd",
  "photo-1525351484163-7529414344d8", "photo-1547592180-85f173990554", "photo-1518977676601-b53f82aba655",
  "photo-1572453800999-e8d2d1589b7c", "photo-1604908176997-125f25cc6f3d", "photo-1540420773420-3366772f4999",
];
const photo = (n: number) => `https://images.unsplash.com/${photos[n] ?? photos[0]}?auto=format&fit=crop&w=900&q=82`;
const modules: { id: ModuleId; titles: string[] }[] = [
  { id: "emagrecimento", titles: [
    "Panqueca de banana com aveia", "Wrap integral de frango", "Iogurte com frutas e aveia", "Omelete com legumes",
    "Vitamina de banana com aveia", "Crepioca de frango", "Salada com ovos", "Bolinho de aveia assado",
    "Sanduíche natural de frango", "Mingau de aveia com frutas",
  ] },
  { id: "almocos", titles: [
    "Arroz, feijão, frango e salada", "Carne moída com abóbora", "Frango desfiado com legumes", "Peixe assado com batatas",
    "Omelete com arroz e salada", "Macarrão integral com frango", "Escondidinho de frango", "Lentilha com legumes",
    "Arroz colorido com ovos", "Panqueca de frango",
  ] },
  { id: "jantares", titles: [
    "Sopa de legumes com frango", "Abobrinha recheada", "Salada completa com frango", "Omelete de legumes e queijo",
    "Sanduíche integral de atum", "Crepioca de queijo e tomate", "Caldo de abóbora com frango", "Berinjela recheada",
    "Frango com legumes", "Salada de grão-de-bico com ovos",
  ] },
];
const details: [string[], string, number, number, string][] = [
  [["1 banana madura", "1 ovo", "3 colheres (sopa) de aveia", "Canela a gosto"], "Amasse a banana, misture com ovo, aveia e canela. Doure pequenas porções em frigideira antiaderente por cerca de 2 minutos de cada lado.", 15, 1, "Use maçã ralada no lugar da banana ou aveia sem glúten, se necessário."],
  [["1 tortilha integral", "100 g de frango cozido e desfiado", "2 folhas de alface", "1/2 tomate", "1 colher (sopa) de iogurte natural"], "Misture o frango com o iogurte. Recheie a tortilha com alface, tomate e frango; dobre as laterais e enrole.", 15, 1, "Troque o frango por grão-de-bico amassado ou ovos cozidos."],
  [["1 pote (170 g) de iogurte natural", "1/2 banana", "1/2 xícara de morangos", "2 colheres (sopa) de aveia"], "Lave e corte as frutas. Sirva sobre o iogurte e finalize com aveia.", 5, 1, "Use as frutas da estação e iogurte vegetal sem açúcar."],
  [["2 ovos", "1/4 de cenoura ralada", "1/4 de abobrinha em cubos", "1 colher (sopa) de cebola picada", "1 colher (chá) de azeite"], "Bata os ovos. Refogue os legumes no azeite por 3 minutos, junte os ovos e cozinhe em fogo baixo até firmar.", 15, 1, "Substitua por outros legumes picados, como tomate ou espinafre."],
  [["1 banana", "200 ml de leite", "2 colheres (sopa) de aveia", "Canela a gosto"], "Bata todos os ingredientes até ficar homogêneo. Sirva na hora; ajuste a textura com mais leite.", 5, 1, "Leite pode ser substituído por bebida vegetal."],
  [["1 ovo", "2 colheres (sopa) de tapioca", "80 g de frango cozido desfiado", "1 colher (sopa) de requeijão"], "Misture ovo e tapioca, despeje em frigideira aquecida e doure dos dois lados. Recheie com frango e requeijão.", 15, 1, "Recheie com queijo branco e tomate ou legumes refogados."],
  [["2 ovos cozidos", "2 xícaras de folhas variadas", "1 tomate", "1/2 pepino", "1 colher (sopa) de azeite", "Limão a gosto"], "Lave e seque as folhas. Corte os vegetais e ovos; organize em um prato e tempere com azeite e limão.", 15, 1, "Acrescente feijão-fradinho ou milho para variar."],
  [["1 banana amassada", "1 ovo", "1 xícara de aveia em flocos", "2 colheres (sopa) de uvas-passas", "Canela a gosto"], "Misture os ingredientes, modele 8 bolinhos e asse em forno preaquecido a 180 °C por 15 a 20 minutos.", 30, 4, "Passas podem ser trocadas por maçã picada ou omitidas."],
  [["2 fatias de pão integral", "100 g de frango cozido e desfiado", "1 colher (sopa) de iogurte natural", "2 folhas de alface", "1/2 cenoura ralada"], "Misture frango, iogurte e cenoura. Recheie as fatias de pão com a pasta e a alface.", 10, 1, "Experimente atum ou ovo amassado no lugar do frango."],
  [["1 xícara de leite", "3 colheres (sopa) de aveia", "1/2 maçã picada", "Canela a gosto"], "Leve leite e aveia ao fogo baixo, mexendo por 5 a 7 minutos. Sirva com maçã e canela.", 10, 1, "Prepare com pera ou banana e bebida vegetal."],
  [["1/2 xícara de arroz", "1/2 concha de feijão", "120 g de peito de frango", "2 xícaras de folhas e tomate", "1 colher (chá) de azeite"], "Cozinhe arroz e feijão. Grelhe o frango temperado até cozinhar por completo e sirva com salada lavada.", 35, 1, "Use o corte de frango disponível e folhas da estação."],
  [["250 g de carne moída", "300 g de abóbora em cubos", "1/2 cebola", "1 tomate", "1 colher (chá) de óleo"], "Refogue cebola e carne até dourar. Junte tomate, abóbora e 1/2 xícara de água; cozinhe tampado até amaciar.", 30, 2, "Carne pode ser substituída por proteína de soja hidratada."],
  [["300 g de frango cozido e desfiado", "1 cenoura em cubos", "1 abobrinha em cubos", "1/2 cebola", "1 xícara de água"], "Refogue a cebola, acrescente os legumes e a água. Cozinhe por 8 minutos, adicione o frango e aqueça por mais 5.", 25, 2, "Use legumes congelados ou os que já tiver em casa."],
  [["2 filés de peixe (300 g)", "2 batatas médias", "1 limão", "1 colher (sopa) de azeite", "Ervas secas a gosto"], "Disponha batatas em rodelas e peixe temperado com limão e ervas em assadeira. Regue com azeite e asse a 200 °C por 25 minutos.", 35, 2, "Tilápia, pescada ou outro peixe firme funcionam bem."],
  [["2 ovos", "1 xícara de arroz cozido", "1 tomate", "1/2 cenoura ralada", "1 xícara de folhas"], "Prepare uma omelete com os ovos e tomate em frigideira antiaderente. Sirva com arroz aquecido, cenoura e folhas.", 15, 1, "Arroz integral ou outros vegetais podem compor o prato."],
  [["160 g de macarrão integral", "200 g de frango em tiras", "1 tomate", "1 dente de alho", "1 colher (chá) de azeite"], "Cozinhe o macarrão conforme a embalagem. Doure frango e alho no azeite, junte tomate picado e misture à massa.", 25, 2, "Use macarrão comum ou troque frango por feijão-branco."],
  [["300 g de frango cozido desfiado", "400 g de mandioca cozida", "1/2 xícara de leite", "1 tomate", "2 colheres (sopa) de queijo ralado"], "Amasse a mandioca com leite. Em refratário, alterne frango temperado e purê; finalize com queijo e asse a 200 °C por 15 minutos.", 40, 3, "Mandioca pode ser trocada por batata ou abóbora."],
  [["1 xícara de lentilha", "1 cenoura", "1 batata pequena", "1/2 cebola", "1 tomate", "4 xícaras de água"], "Refogue cebola e tomate. Junte lentilha, cenoura, batata e água; cozinhe por 25 a 30 minutos, até ficar macio.", 40, 3, "Acrescente folhas no fim ou use lentilha já cozida."],
  [["2 xícaras de arroz cozido", "2 ovos", "1/2 cenoura ralada", "1/2 xícara de ervilha", "1 colher (chá) de óleo"], "Faça ovos mexidos em uma panela. Junte cenoura e ervilha, refogue por 3 minutos e misture o arroz até aquecer.", 15, 2, "Milho ou vagem picada também podem ser usados."],
  [["1 ovo", "1 xícara de leite", "3/4 xícara de farinha de trigo", "200 g de frango cozido desfiado", "1/2 xícara de molho de tomate"], "Bata ovo, leite e farinha. Faça discos finos em frigideira, recheie com frango, enrole e cubra com molho; aqueça por 10 minutos.", 35, 3, "Use farinha integral ou recheio de legumes com feijão."],
  [["250 g de frango em cubos", "1 batata", "1 cenoura", "1 chuchu", "1/2 cebola", "1,2 l de água"], "Refogue cebola e frango. Junte os legumes e água; cozinhe em fogo médio por 25 minutos, até todos estarem macios.", 40, 3, "Substitua ou complemente os legumes conforme a estação."],
  [["2 abobrinhas médias", "150 g de carne moída", "1 tomate", "1/2 cebola", "2 colheres (sopa) de queijo ralado"], "Corte as abobrinhas ao meio e retire parte do miolo. Refogue carne, cebola e tomate, recheie e asse a 200 °C por 25 minutos.", 40, 2, "Recheie com lentilha cozida para uma versão sem carne."],
  [["120 g de frango grelhado", "2 xícaras de folhas", "1/2 xícara de tomate-cereja", "1/2 pepino", "1 colher (sopa) de azeite e limão"], "Grelhe o frango até cozinhar por completo. Corte e sirva com folhas e vegetais higienizados; tempere.", 20, 1, "O frango pode ser substituído por ovo, tofu ou feijão."],
  [["2 ovos", "1/2 abobrinha ralada", "1/2 tomate", "30 g de queijo minas", "1 colher (chá) de azeite"], "Bata os ovos e misture abobrinha e tomate. Cozinhe em frigideira untada; acrescente queijo e dobre quando firmar.", 15, 1, "Use espinafre, cebola ou o queijo que tiver disponível."],
  [["2 fatias de pão integral", "1 lata de atum em água (drenado)", "1 colher (sopa) de iogurte natural", "Folhas de alface", "1/2 cenoura ralada"], "Misture o atum com iogurte e cenoura. Monte o sanduíche com as folhas e sirva.", 10, 1, "Atum pode ser trocado por frango desfiado ou pasta de grão-de-bico."],
  [["1 ovo", "2 colheres (sopa) de tapioca", "40 g de queijo minas", "1 tomate pequeno", "Orégano a gosto"], "Misture ovo e tapioca, doure em frigideira dos dois lados. Recheie com queijo, tomate e orégano; dobre e aqueça.", 12, 1, "Use muçarela ou tofu firme no lugar do queijo minas."],
  [["300 g de abóbora em cubos", "150 g de frango cozido desfiado", "1/2 cebola", "500 ml de água", "1 colher (chá) de azeite"], "Cozinhe abóbora e cebola na água até amaciar. Bata com cuidado até ficar cremosa, volte à panela, junte frango e aqueça.", 30, 2, "Acrescente gengibre ou use caldo caseiro suave."],
  [["1 berinjela grande", "150 g de carne moída", "1 tomate", "1/2 cebola", "2 colheres (sopa) de queijo ralado"], "Corte a berinjela ao meio e asse por 15 minutos a 200 °C. Retire parte da polpa, refogue com carne e tomate, recheie e asse por mais 10 minutos.", 40, 2, "Use lentilha ou proteína de soja em vez de carne."],
  [["250 g de peito de frango em tiras", "1 cenoura", "1 brócolis pequeno", "1/2 pimentão", "1 colher (sopa) de óleo", "2 colheres (sopa) de água"], "Doure o frango em frigideira. Junte vegetais picados e água, tampe e cozinhe por 8 a 10 minutos, mantendo os legumes macios.", 25, 2, "Varie os legumes conforme a estação e disponibilidade."],
  [["1 xícara de grão-de-bico cozido", "2 ovos cozidos", "1 tomate", "1/2 pepino", "2 colheres (sopa) de salsinha", "Limão e azeite"], "Misture grão-de-bico, tomate e pepino picados. Junte os ovos em quartos e tempere com limão, azeite e salsinha.", 15, 2, "Feijão-branco ou ervilha podem substituir o grão-de-bico."],
];

export const moduleLabels: Record<ModuleId, string> = {
  emagrecimento: "Receitas saudáveis",
  almocos: "Almoços econômicos",
  jantares: "Jantares práticos",
};

export const recipes: Recipe[] = modules.flatMap((group, moduleIndex) =>
  group.titles.map((title, index) => {
    const [ingredients, instructions, minutes, servings, substitution] = details[moduleIndex * 10 + index];
    return { id: `r${moduleIndex * 10 + index + 1}`, title, module: group.id, image: photo(moduleIndex * 10 + index), ingredients, instructions, minutes, servings, substitution };
  }),
);
