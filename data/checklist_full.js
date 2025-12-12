export default {
  "checklist": [
    {
      "id": "Q0001",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Composição da família",
      "pergunta": "Há bebê(s) (0–2 anos) na casa?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["perfil", "faixa_etaria"]
    },
    {
      "id": "Q0002",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Composição da família",
      "pergunta": "Há criança(s) (2–12 anos) na casa?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["perfil", "faixa_etaria"]
    },
    {
      "id": "Q0003",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Composição da família",
      "pergunta": "Há adolescente(s) (13–17 anos) na casa?",
      "grupos_sensiveis": ["adolescente"],
      "tags": ["perfil", "faixa_etaria"]
    },
    {
      "id": "Q0004",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Composição da família",
      "pergunta": "Há adulto(s) (18–59 anos) na casa?",
      "grupos_sensiveis": ["adulto"],
      "tags": ["perfil", "faixa_etaria"]
    },
    {
      "id": "Q0005",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Composição da família",
      "pergunta": "Há idoso(s) (60+ anos) na casa?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["perfil", "faixa_etaria", "queda"]
    },
    {
      "id": "Q0006",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Composição da família",
      "pergunta": "Há gestante(s) na casa?",
      "grupos_sensiveis": ["gestante"],
      "tags": ["perfil", "faixa_etaria"]
    },
    {
      "id": "Q0007",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Composição da família",
      "pergunta": "Há pessoa(s) com deficiência (PCD) morando ou circulando com frequência na casa?",
      "grupos_sensiveis": ["pcd"],
      "tags": ["perfil", "acessibilidade"]
    },
    {
      "id": "Q0008",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Condições de saúde",
      "pergunta": "Algum morador possui limitação visual importante?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["perfil", "visao"]
    },
    {
      "id": "Q0009",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Condições de saúde",
      "pergunta": "Algum morador possui limitação auditiva importante?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["perfil", "audicao"]
    },
    {
      "id": "Q0010",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_familia",
      "area": "perfil",
      "ambiente": "Condições de saúde",
      "pergunta": "Algum morador possui limitação cognitiva ou de compreensão (como demência, autismo ou deficiência intelectual)?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["perfil", "cognicao"]
    },
    {
      "id": "Q0012",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_rotina",
      "area": "perfil",
      "ambiente": "Rotina do imóvel",
      "pergunta": "Há pessoas que passam muito tempo sozinhas em casa, como idosos ou PCDs?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["rotina", "isolamento"]
    },
    {
      "id": "Q0013",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_rotina",
      "area": "perfil",
      "ambiente": "Rotina do imóvel",
      "pergunta": "Existem cuidadores formais ou informais (babás, cuidadores de idosos, familiares) envolvidos na rotina da casa?",
      "grupos_sensiveis": ["bebe", "crianca", "idoso", "pcd"],
      "tags": ["rotina", "cuidadores"]
    },
    {
      "id": "Q0014",
      "tipo_edificacao": ["todas"],
      "bloco": "perfil_rotina",
      "area": "perfil",
      "ambiente": "Rotina do imóvel",
      "pergunta": "A família realiza com frequência reparos, consertos ou pequenas obras e oficinas domésticas no imóvel?",
      "grupos_sensiveis": ["geral"],
      "tags": ["rotina", "oficina_domestica"]
    },

    {
      "id": "Q0101",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Quintal",
      "pergunta": "O piso do quintal é regular, sem buracos ou desníveis perigosos?",
      "grupos_sensiveis": ["crianca", "idoso", "pcd", "gestante"],
      "tags": ["queda", "area_externa"]
    },
    {
      "id": "Q0102",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Quintal",
      "pergunta": "Há boa iluminação no quintal durante a noite?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "iluminacao", "area_externa"]
    },
    {
      "id": "Q0103",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Quintal",
      "pergunta": "Produtos de limpeza, ferramentas e materiais de construção não ficam ao alcance de crianças no quintal?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["intoxicacao", "corte", "area_externa"]
    },
    {
      "id": "Q0104",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Quintal",
      "pergunta": "Quando bebês ou crianças estão brincando no quintal, sempre há supervisão de um adulto?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["supervisao", "area_externa"]
    },
    {
      "id": "Q0105",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Quintal (riscos de acidentes)",
      "pergunta": "Existem objetos cortantes ou pontiagudos acessíveis no quintal (ferros, madeiras, vidros)?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["corte", "perfurocortante", "area_externa"]
    },
    {
      "id": "Q0106",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Quintal (riscos de acidentes)",
      "pergunta": "Há pontos de escorregamento no quintal (limo, água parada, gordura)?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante", "crianca"],
      "tags": ["queda", "escorregamento", "area_externa"]
    },
    {
      "id": "Q0107",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Quintal (riscos de acidentes)",
      "pergunta": "Há obstáculos na rota de circulação do quintal que aumentem o risco de queda, especialmente para idosos e PCDs?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "obstaculos", "area_externa"]
    },
    {
      "id": "Q0110",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Jardinagem / horta caseira",
      "pergunta": "As ferramentas de jardinagem (tesouras, enxadas, facões) são guardadas em local trancado ou fora do alcance de crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["corte", "perfurocortante", "area_externa"]
    },
    {
      "id": "Q0111",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Jardinagem / horta caseira",
      "pergunta": "Não há plantas tóxicas em locais onde bebês ou crianças possam ter acesso fácil?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["intoxicacao", "area_externa"]
    },
    {
      "id": "Q0112",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Jardinagem / horta caseira",
      "pergunta": "Quem realiza a jardinagem utiliza luvas ou EPIs básicos quando manuseia solo, adubos ou produtos químicos?",
      "grupos_sensiveis": ["adulto", "idoso", "gestante"],
      "tags": ["epi", "produtos_quimicos", "area_externa"]
    },
    {
      "id": "Q0115",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Áreas coletivas residenciais",
      "pergunta": "As áreas coletivas residenciais possuem regras claras de uso, especialmente para crianças?",
      "grupos_sensiveis": ["bebe", "crianca", "adolescente"],
      "tags": ["regras", "area_comum"]
    },
    {
      "id": "Q0116",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Áreas coletivas residenciais",
      "pergunta": "Há sinalização de riscos (pisos molhados, degraus, rampas) nas áreas coletivas?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["queda", "sinalizacao", "area_comum"]
    },
    {
      "id": "Q0117",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Áreas coletivas residenciais",
      "pergunta": "Idosos e PCDs conseguem acessar as áreas coletivas com segurança (rampas, corrimãos, boa iluminação)?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["acessibilidade", "queda", "area_comum"]
    },
    {
      "id": "Q0120",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Piscina",
      "pergunta": "A piscina possui barreira física (grade, portão com trava ou capa de proteção)?",
      "grupos_sensiveis": ["bebe", "crianca", "idoso", "pcd"],
      "tags": ["afogamento", "area_externa", "lazer"]
    },
    {
      "id": "Q0121",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Piscina",
      "pergunta": "Crianças nunca ficam sozinhas próximas à piscina?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["afogamento", "supervisao", "lazer"]
    },
    {
      "id": "Q0122",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Piscina",
      "pergunta": "O entorno da piscina possui piso antiderrapante ou com boa aderência?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante", "crianca"],
      "tags": ["queda", "escorregamento", "lazer"]
    },
    {
      "id": "Q0123",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Piscina",
      "pergunta": "Há equipamento de salvamento básico (bóia, alcançador) próximo à piscina?",
      "grupos_sensiveis": ["geral"],
      "tags": ["afogamento", "lazer"]
    },
    {
      "id": "Q0124",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Piscina",
      "pergunta": "Gestantes, idosos e PCDs têm apoio adequado para entrar e sair da piscina (degraus, corrimão)?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "afogamento", "lazer"]
    },
    {
      "id": "Q0130",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Oficinas domésticas",
      "pergunta": "Ferramentas elétricas e manuais são guardadas em armários trancados ou fora do alcance de crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["corte", "choque_eletrico", "oficina"]
    },
    {
      "id": "Q0131",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Oficinas domésticas",
      "pergunta": "Tomadas e extensões da oficina estão em bom estado, sem fios desencapados?",
      "grupos_sensiveis": ["adulto", "idoso", "pcd"],
      "tags": ["choque_eletrico", "incendio", "oficina"]
    },
    {
      "id": "Q0132",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Oficinas domésticas",
      "pergunta": "Crianças não têm acesso livre à oficina doméstica?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["supervisao", "oficina"]
    },
    {
      "id": "Q0133",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Oficinas domésticas",
      "pergunta": "Há ventilação adequada quando se utilizam tintas, solventes ou produtos químicos na oficina?",
      "grupos_sensiveis": ["adulto", "idoso", "gestante", "pcd"],
      "tags": ["inalacao", "produtos_quimicos", "oficina"]
    },
    {
      "id": "Q0140",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Depósitos 'guarda-tudo'",
      "pergunta": "O depósito está organizado, sem pilhas instáveis de caixas e objetos que possam cair?",
      "grupos_sensiveis": ["geral"],
      "tags": ["queda_objetos", "organizacao"]
    },
    {
      "id": "Q0141",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Depósitos 'guarda-tudo'",
      "pergunta": "Produtos inflamáveis (tintas, solventes, combustíveis) são guardados em recipientes adequados e longe de fontes de calor?",
      "grupos_sensiveis": ["geral"],
      "tags": ["incendio", "explosao", "produtos_quimicos"]
    },
    {
      "id": "Q0142",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Depósitos 'guarda-tudo'",
      "pergunta": "O local possui ventilação adequada para evitar acúmulo de vapores tóxicos?",
      "grupos_sensiveis": ["geral"],
      "tags": ["inalacao", "produtos_quimicos"]
    },
    {
      "id": "Q0143",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Depósitos 'guarda-tudo'",
      "pergunta": "Crianças e pessoas com déficit cognitivo não têm acesso ao depósito sem supervisão?",
      "grupos_sensiveis": ["crianca", "bebe", "pcd", "idoso"],
      "tags": ["supervisao", "organizacao"]
    },
    {
      "id": "Q0150",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Varanda / área / sacadas",
      "pergunta": "Varandas e sacadas possuem grades ou redes de proteção adequadas, principalmente onde circulam crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["queda", "altura"]
    },
    {
      "id": "Q0151",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Varanda / área / sacadas",
      "pergunta": "Idosos e PCDs têm apoio firme (corrimãos, guarda-corpos) nas varandas e sacadas?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["queda", "acessibilidade"]
    },
    {
      "id": "Q0152",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Varanda / área / sacadas",
      "pergunta": "Não há móveis próximos às bordas que permitam que crianças subam e alcancem o guarda-corpo?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["queda", "altura"]
    },
    {
      "id": "Q0153",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Varanda / área / sacadas",
      "pergunta": "O piso das varandas e áreas externas não é excessivamente escorregadio, especialmente quando molhado?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante", "crianca"],
      "tags": ["queda", "escorregamento"]
    },
    {
      "id": "Q0160",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Garagem",
      "pergunta": "A circulação de veículos e pessoas na garagem é bem definida, evitando que crianças circulem entre carros?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["atropelamento", "area_externa"]
    },
    {
      "id": "Q0161",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Garagem",
      "pergunta": "Há boa iluminação na entrada e dentro da garagem?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "colisao", "iluminacao"]
    },
    {
      "id": "Q0162",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Garagem",
      "pergunta": "Produtos químicos automotivos (óleos, combustíveis, limpa-vidros) ficam fora do alcance de crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["intoxicacao", "produtos_quimicos"]
    },
    {
      "id": "Q0163",
      "tipo_edificacao": ["sobrado", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_externa",
      "ambiente": "Garagem",
      "pergunta": "Não há acúmulo de objetos na garagem que possa atrapalhar a circulação e servir de obstáculo para idosos ou PCDs?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["queda", "obstaculos"]
    },

    {
      "id": "Q0200",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Sala",
      "pergunta": "Tapetes na sala são firmes ou possuem material antiderrapante na base?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante", "crianca"],
      "tags": ["queda", "escorregamento", "area_interna"]
    },
    {
      "id": "Q0201",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Sala",
      "pergunta": "Móveis da sala não obstruem a circulação, especialmente para idosos e PCDs?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["queda", "acessibilidade"]
    },
    {
      "id": "Q0202",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Sala",
      "pergunta": "Cabos de TV, carregadores e extensões não atravessam áreas de passagem?",
      "grupos_sensiveis": ["geral"],
      "tags": ["queda", "organizacao"]
    },
    {
      "id": "Q0203",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Sala",
      "pergunta": "Móveis com quinas vivas possuem proteção em casas com bebês ou crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["impacto", "corte"]
    },
    {
      "id": "Q0210",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Cozinha e copa",
      "pergunta": "Panelas no fogão ficam com os cabos voltados para dentro, fora do alcance de crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["queimadura", "cozinha"]
    },
    {
      "id": "Q0211",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Cozinha e copa",
      "pergunta": "Produtos de limpeza na cozinha ficam em armários altos ou trancados, fora do alcance de crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["intoxicacao", "produtos_quimicos", "cozinha"]
    },
    {
      "id": "Q0212",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Cozinha e copa",
      "pergunta": "Facas e utensílios cortantes são guardados em gavetas com trava ou locais elevados?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["corte", "cozinha"]
    },
    {
      "id": "Q0213",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Cozinha e copa",
      "pergunta": "O piso da cozinha é mantido seco e limpo para evitar escorregões?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante", "crianca"],
      "tags": ["queda", "escorregamento", "cozinha"]
    },
    {
      "id": "Q0214",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Cozinha e copa",
      "pergunta": "Existe tapete antiderrapante em frente à pia ou áreas de maior umidade?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "escorregamento", "cozinha"]
    },
    {
      "id": "Q0220",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Despensa",
      "pergunta": "Medicamentos não são guardados junto com alimentos na despensa?",
      "grupos_sensiveis": ["bebe", "crianca", "idoso"],
      "tags": ["intoxicacao", "organizacao"]
    },
    {
      "id": "Q0221",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Despensa",
      "pergunta": "Alimentos vencidos ou estragados são descartados regularmente?",
      "grupos_sensiveis": ["geral"],
      "tags": ["alimento", "saude"]
    },
    {
      "id": "Q0230",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Utensílios domésticos e eletrodomésticos",
      "pergunta": "Eletrodomésticos possuem tomada e plugues em bom estado, sem fios desencapados?",
      "grupos_sensiveis": ["geral"],
      "tags": ["choque_eletrico", "incendio"]
    },
    {
      "id": "Q0231",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Utensílios domésticos e eletrodomésticos",
      "pergunta": "Há tomada adequada e aterramento para eletrodomésticos de maior potência (micro-ondas, geladeira, máquina de lavar)?",
      "grupos_sensiveis": ["geral"],
      "tags": ["choque_eletrico", "incendio"]
    },
    {
      "id": "Q0233",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Utensílios domésticos e eletrodomésticos",
      "pergunta": "O micro-ondas possui trava de segurança instalada para impedir abertura por crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["eletrodomestico", "queimadura", "explosao"]
    },
    {
      "id": "Q0234",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Utensílios domésticos e eletrodomésticos",
      "pergunta": "Liquidificadores, batedeiras e processadores são guardados em locais altos ou trancados?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["eletrodomestico", "corte"]
    },
    {
      "id": "Q0235",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Utensílios domésticos e eletrodomésticos",
      "pergunta": "Aquecedores portáteis são utilizados a pelo menos 1 metro de distância de cortinas, sofás e camas?",
      "grupos_sensiveis": ["geral"],
      "tags": ["incendio", "queimadura"]
    },
    {
      "id": "Q0236",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Utensílios domésticos e eletrodomésticos",
      "pergunta": "Ferros de passar e chapinhas são guardados frios e com os fios enrolados, fora do alcance?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["queimadura", "incendio"]
    },
    {
      "id": "Q0232",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Utensílios domésticos e eletrodomésticos",
      "pergunta": "Bebês e crianças não têm acesso a pequenos objetos que possam causar engasgo?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["engasgo", "asfixia"]
    },
    {
      "id": "Q0240",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quartos (geral)",
      "pergunta": "Há caminho livre da cama até a porta, sem obstáculos que possam causar quedas à noite?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "area_interna"]
    },
    {
      "id": "Q0241",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quartos (geral)",
      "pergunta": "Tomadas e fios no quarto não ficam expostos onde crianças possam mexer?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["choque_eletrico", "crianca"]
    },
    {
      "id": "Q0242",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "O berço do bebê segue normas de segurança (grades adequadas e sem objetos soltos em excesso)?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["asfixia", "queda", "sono_seguro"]
    },
    {
      "id": "Q0243",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "Não há cordões, fios ou cortinas ao alcance do bebê que representem risco de estrangulamento?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["estrangulamento", "cordoes"]
    },
    {
      "id": "Q0244",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quarto de criança / adolescentes",
      "pergunta": "Brinquedos estão em bom estado, sem peças quebradas ou muito pequenas para crianças pequenas?",
      "grupos_sensiveis": ["crianca", "bebe"],
      "tags": ["engasgo", "corte"]
    },
    {
      "id": "Q0245",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quarto de criança / adolescentes",
      "pergunta": "Medicamentos, produtos de higiene ou cosméticos não ficam ao alcance de crianças no quarto?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["intoxicacao", "crianca"]
    },
    {
      "id": "Q0246",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quarto de idosos / PCD",
      "pergunta": "Idosos e PCDs conseguem levantar da cama e circular no quarto com segurança (espaço para andador, cadeira de rodas, etc.)?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["acessibilidade", "queda"]
    },
    {
      "id": "Q0247",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Quarto de idosos / PCD",
      "pergunta": "Há apoio próximo à cama (como criados-mudos firmes ou barras) para auxiliar idosos e PCDs?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["queda", "apoio"]
    },
    {
      "id": "Q0250",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Banheiros",
      "pergunta": "Existem barras de apoio no box/banheira e próximo ao vaso sanitário para idosos, PCDs e gestantes?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "banheiro", "acessibilidade"]
    },
    {
      "id": "Q0251",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Banheiros",
      "pergunta": "O piso do box possui tapete ou superfície antiderrapante?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante", "crianca"],
      "tags": ["queda", "escorregamento", "banheiro"]
    },
    {
      "id": "Q0252",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Banheiros",
      "pergunta": "Medicamentos, produtos de higiene e cosméticos ficam fora do alcance de crianças no banheiro?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["intoxicacao", "crianca"]
    },
    {
      "id": "Q0253",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Banheiros",
      "pergunta": "O banheiro possui boa ventilação para evitar mofo e excesso de umidade?",
      "grupos_sensiveis": ["geral"],
      "tags": ["respiratorio", "mofo"]
    },
    {
      "id": "Q0260",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Área de serviço e lavanderia",
      "pergunta": "Produtos de limpeza e roupas químicas (como alvejantes) ficam em armários fechados ou fora do alcance de crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["intoxicacao", "produtos_quimicos"]
    },
    {
      "id": "Q0261",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Área de serviço e lavanderia",
      "pergunta": "Baldes com água não ficam no chão cheios, para evitar risco de afogamento de bebês?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["afogamento", "crianca"]
    },
    {
      "id": "Q0262",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Área de serviço e lavanderia",
      "pergunta": "A máquina de lavar possui trava de segurança e não é utilizada com crianças por perto sem supervisão?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["aprisionamento", "afogamento"]
    },
    {
      "id": "Q0263",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Área de serviço e lavanderia",
      "pergunta": "O ferro de passar é guardado frio e fora do alcance de crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["queimadura", "crianca"]
    },
    {
      "id": "Q0270",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Escadas internas",
      "pergunta": "Há corrimão firme em pelo menos um dos lados da escada?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante", "crianca"],
      "tags": ["queda", "escada", "acessibilidade"]
    },
    {
      "id": "Q0271",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Escadas internas",
      "pergunta": "A escada possui iluminação adequada, inclusive nos degraus?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "iluminacao", "escada"]
    },
    {
      "id": "Q272",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Escadas internas",
      "pergunta": "Há portões de segurança no topo e na base da escada em casas com bebês ou crianças pequenas?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["queda", "escada", "crianca"]
    },
    {
      "id": "Q0273",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "area_interna",
      "ambiente": "Escadas internas",
      "pergunta": "Os degraus estão em bom estado e possuem fita antiderrapante?",
      "grupos_sensiveis": ["idoso", "pcd", "gestante"],
      "tags": ["queda", "escorregamento", "escada"]
    },

    {
      "id": "Q0300",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "instalacoes",
      "ambiente": "Instalações elétricas",
      "pergunta": "O quadro de energia está identificado e acessível para adultos, mas fora do alcance de crianças?",
      "grupos_sensiveis": ["geral"],
      "tags": ["choque_eletrico", "incendio"]
    },
    {
      "id": "Q0301",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "instalacoes",
      "ambiente": "Instalações elétricas",
      "pergunta": "Não há fios expostos ou emendas mal feitas na fiação da casa?",
      "grupos_sensiveis": ["geral"],
      "tags": ["choque_eletrico", "incendio"]
    },
    {
      "id": "Q0302",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "instalacoes",
      "ambiente": "Instalações elétricas",
      "pergunta": "Todas as tomadas baixas possuem protetores em casas com bebês ou crianças?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["choque_eletrico", "crianca"]
    },
    {
      "id": "Q0310",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "instalacoes",
      "ambiente": "Gás e aquecimento",
      "pergunta": "O botijão de gás fica em local ventilado, fora da cozinha (se possível) e longe de ralos?",
      "grupos_sensiveis": ["geral"],
      "tags": ["explosao", "gas", "incendio"]
    },
    {
      "id": "Q0311",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "instalacoes",
      "ambiente": "Gás e aquecimento",
      "pergunta": "A mangueira e o registro do gás estão dentro do prazo de validade e em bom estado?",
      "grupos_sensiveis": ["geral"],
      "tags": ["explosao", "gas", "manutencao"]
    },
    {
      "id": "Q0312",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "sobrado",
      "area": "instalacoes",
      "ambiente": "Gás e aquecimento",
      "pergunta": "Aquecedores a gás possuem chaminé e exaustão adequada para evitar intoxicação por monóxido de carbono?",
      "grupos_sensiveis": ["geral"],
      "tags": ["intoxicacao", "gas", "monoxido"]
    },

    {
      "id": "Q0400",
      "tipo_edificacao": ["apartamento", "conjunto_blocos"],
      "bloco": "apartamento",
      "area": "condominio",
      "ambiente": "Áreas comuns do prédio",
      "pergunta": "As escadas de emergência do prédio estão desobstruídas e possuem iluminação de emergência?",
      "grupos_sensiveis": ["geral"],
      "tags": ["incendio", "rota_fuga", "condominio"]
    },
    {
      "id": "Q0401",
      "tipo_edificacao": ["apartamento", "conjunto_blocos"],
      "bloco": "apartamento",
      "area": "condominio",
      "ambiente": "Áreas comuns do prédio",
      "pergunta": "Os extintores de incêndio do andar estão dentro da validade e acessíveis?",
      "grupos_sensiveis": ["geral"],
      "tags": ["incendio", "condominio"]
    },
    {
      "id": "Q0402",
      "tipo_edificacao": ["apartamento", "conjunto_blocos"],
      "bloco": "apartamento",
      "area": "condominio",
      "ambiente": "Áreas comuns do prédio",
      "pergunta": "O elevador possui manutenção em dia e não apresenta desníveis na parada?",
      "grupos_sensiveis": ["idoso", "pcd", "crianca"],
      "tags": ["queda", "elevador", "condominio"]
    },
    {
      "id": "Q0403",
      "tipo_edificacao": ["apartamento", "conjunto_blocos"],
      "bloco": "apartamento",
      "area": "condominio",
      "ambiente": "Áreas comuns do prédio",
      "pergunta": "As janelas do apartamento possuem redes de proteção (obrigatório para crianças e pets)?",
      "grupos_sensiveis": ["bebe", "crianca", "pets"],
      "tags": ["queda", "altura", "condominio"]
    },
    {
      "id": "Q1001",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "O quarto do bebê fica localizado próximo ao quarto dos pais ou responsáveis, facilitando o atendimento rápido em caso de anormalidade?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["localizacao_quarto", "resposta_rapida", "vigilancia"]
    },
    {
      "id": "Q1002",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "Há babá eletrônica ou sistema de monitoramento (câmera, aplicativo etc.) funcionando adequadamente no quarto do bebê?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["monitoramento", "tecnologia", "vigilancia"]
    },
    {
      "id": "Q1003",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "Fios da babá eletrônica, câmeras e carregadores não ficam ao alcance do bebê nem passam por cima do berço?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["estrangulamento", "eletricidade", "organizacao"]
    },
    {
      "id": "Q1004",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "O berço possui grades com espaçamento de no máximo 6 cm, evitando que o bebê prenda braços, pernas ou cabeça?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["aprisionamento", "queda", "berco"]
    },
    {
      "id": "Q1005",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "O colchão do berço é firme e bem ajustado, sem frestas entre o colchão e as grades?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["asfixia", "sono_seguro"]
    },
    {
      "id": "Q1006",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "O berço não possui travesseiros fofos, almofadas, protetores volumosos, cobertas em excesso ou bichos de pelúcia onde o bebê dorme?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["asfixia", "sufocacao", "sono_seguro"]
    },
    {
      "id": "Q1007",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "Se houver móbile ou brinquedos pendurados sobre o berço, eles ficam fora do alcance do bebê e sem peças pequenas destacáveis?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["asfixia", "engasgo", "queda_objetos"]
    },
    {
      "id": "Q1008",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "Há iluminação suave no quarto do bebê, permitindo que ele durma bem e que os responsáveis visualizem o ambiente à noite?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["iluminacao", "sono_seguro"]
    },
    {
      "id": "Q1009",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "Cortinas, persianas e cordões não ficam ao alcance do bebê, evitando risco de estrangulamento?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["estrangulamento", "janelas"]
    },
    {
      "id": "Q1010",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto do bebê",
      "pergunta": "Móveis próximos ao berço (cômodas, prateleiras, armários) estão firmemente fixados à parede para evitar tombamento caso o bebê ou criança se apoie?",
      "grupos_sensiveis": ["bebe"],
      "tags": ["queda_objetos", "esmagamento", "mobiliario"]
    },
    {
      "id": "Q1011",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "A criança é orientada e incentivada a guardar os brinquedos após o uso, evitando brinquedos espalhados pelo chão?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["educacao", "organizacao", "queda"]
    },
    {
      "id": "Q1012",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "O chão do quarto costuma ficar livre de objetos (sapatos, brinquedos, mochilas) nas rotas de passagem?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["queda", "tropeco", "organizacao"]
    },
    {
      "id": "Q1013",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "A cama da criança possui grade de proteção adequada à idade, prevenindo quedas durante o sono?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["queda", "cama", "sono_seguro"]
    },
    {
      "id": "Q1014",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "Se houver beliche, a cama superior possui grade de proteção e existem regras claras sobre qual idade pode utilizá-la?",
      "grupos_sensiveis": ["crianca", "adolescente"],
      "tags": ["queda_altura", "beliche"]
    },
    {
      "id": "Q1015",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "Se o quarto estiver em andar superior ou em apartamento, a cama não fica encostada ou muito próxima de janelas ou sacadas?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["queda_altura", "janelas"]
    },
    {
      "id": "Q1016",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "Telas ou grades de proteção das janelas do quarto de criança são verificadas periodicamente para garantir que não estão danificadas ou frouxas?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["manutencao", "queda_altura", "janelas"]
    },
    {
      "id": "Q1017",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "Prateleiras, estantes e guarda-roupas no quarto da criança estão firmemente fixados à parede para impedir tombamento caso a criança escale ou puxe?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["esmagamento", "queda_objetos", "mobiliario"]
    },
    {
      "id": "Q1018",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "Há uma luz de presença ou iluminação suave que permita à criança se locomover à noite sem tropeçar?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["iluminacao", "queda", "noite"]
    },
    {
      "id": "Q1019",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de criança",
      "pergunta": "Brinquedos no quarto seguem a faixa etária indicada e não apresentam peças pequenas soltas para crianças menores?",
      "grupos_sensiveis": ["crianca", "bebe"],
      "tags": ["engasgo", "asfixia", "brinquedos"]
    },
    {
      "id": "Q1020",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adolescentes",
      "pergunta": "O quarto do adolescente não acumula roupas, mochilas e objetos no chão nas rotas de circulação?",
      "grupos_sensiveis": ["adolescente"],
      "tags": ["queda", "tropeco", "organizacao"]
    },
    {
      "id": "Q1021",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adolescentes",
      "pergunta": "Sapatos, tênis e chinelos não ficam espalhados pelo quarto em áreas de passagem?",
      "grupos_sensiveis": ["adolescente"],
      "tags": ["queda", "organizacao"]
    },
    {
      "id": "Q1022",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adolescentes",
      "pergunta": "Não há restos de comida, embalagens e lixo acumulados que possam atrair insetos e pragas?",
      "grupos_sensiveis": ["adolescente", "geral"],
      "tags": ["higiene", "insetos", "saude"]
    },
    {
      "id": "Q1023",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adolescentes",
      "pergunta": "Cabos de carregadores, extensões e fios de equipamentos eletrônicos não atravessam áreas de circulação e estão organizados?",
      "grupos_sensiveis": ["adolescente", "geral"],
      "tags": ["queda", "choque_eletrico", "organizacao"]
    },
    {
      "id": "Q1024",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adolescentes",
      "pergunta": "O adolescente sabe que, em caso de emergência, não deve trancar a porta de forma que impeça ajuda rápida (como cadeados ou travas difíceis de abrir por terceiros)?",
      "grupos_sensiveis": ["adolescente"],
      "tags": ["emergencia", "acesso_quarto"]
    },
    {
      "id": "Q1025",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adultos",
      "pergunta": "Medicamentos de uso eventual ou contínuo não ficam em criado-mudo ou locais acessíveis a crianças?",
      "grupos_sensiveis": ["crianca", "bebe"],
      "tags": ["intoxicacao", "remedios", "criancas"]
    },
    {
      "id": "Q1026",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adultos",
      "pergunta": "Itens de higiene, cosméticos, maquiagens e produtos químicos (como acetona ou removedores) não ficam ao alcance de crianças?",
      "grupos_sensiveis": ["crianca", "bebe"],
      "tags": ["intoxicacao", "produtos_quimicos", "criancas"]
    },
    {
      "id": "Q1027",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adultos",
      "pergunta": "Materiais de costura (agulhas, linhas, alfinetes) e objetos cortantes (tesouras, lâminas) são guardados em locais fechados ou fora da altura das crianças?",
      "grupos_sensiveis": ["crianca", "bebe"],
      "tags": ["corte", "perfurocortante", "criancas"]
    },
    {
      "id": "Q1028",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adultos",
      "pergunta": "Objetos íntimos ou de uso pessoal que despertem a curiosidade de crianças (como isqueiros, cigarros, acessórios diversos) são mantidos fora do alcance delas?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["queimadura", "intoxicacao", "curiosidade_infantil"]
    },
    {
      "id": "Q1029",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adultos",
      "pergunta": "Se crianças ou bebês circulam com frequência no quarto de adultos, o piso ao lado da cama é mantido livre de obstáculos (sapatos, fios, malas)?",
      "grupos_sensiveis": ["crianca", "bebe", "adulto"],
      "tags": ["queda", "organizacao"]
    },
    {
      "id": "Q1030",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de adultos",
      "pergunta": "Tomadas, extensões e carregadores ao lado da cama estão em bom estado, sem fios desencapados ou sobrecarga?",
      "grupos_sensiveis": ["adulto", "crianca"],
      "tags": ["choque_eletrico", "incendio"]
    },
    {
      "id": "Q1031",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "A cama do idoso tem altura que permite que ele sente e toque os pés totalmente no chão sem esforço excessivo?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["mobilidade", "cama", "queda"]
    },
    {
      "id": "Q1032",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "Existem apoios próximos à cama (barras, poltronas firmes ou móveis estáveis) que auxiliem o idoso a levantar e deitar com segurança?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["apoio", "mobilidade", "queda"]
    },
    {
      "id": "Q1033",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "O quarto do idoso possui apenas a mobília necessária, sem móveis em excesso dificultando a circulação?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["queda", "organizacao"]
    },
    {
      "id": "Q1034",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "As quinas de móveis no quarto do idoso são arredondadas ou protegidas, reduzindo o risco de impacto em caso de desequilíbrio?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["impacto", "colisao", "mobiliario"]
    },
    {
      "id": "Q1035",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "O caminho entre a cama, a porta e o banheiro é livre de obstáculos (cadeiras, tapetes soltos, fios, móveis baixos)?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["queda", "rota_segura"]
    },
    {
      "id": "Q1036",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "Os tapetes, se existirem, são antiderrapantes, finos e mantidos sem pontas dobradas ou soltas?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["queda", "escorregamento", "tapete"]
    },
    {
      "id": "Q1037",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "O idoso utiliza calçados ou chinelos fechados, com sola antiderrapante, evitando modelos frouxos que possam sair do pé?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["queda", "calcados"]
    },
    {
      "id": "Q1038",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "A iluminação do quarto é suficiente durante o dia e à noite, com interruptores ao alcance da mão a partir da cama e na entrada do quarto?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["iluminacao", "queda", "acesso"]
    },
    {
      "id": "Q1039",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "Existe iluminação noturna (como luz de presença ou abajur) no trajeto entre a cama e o banheiro?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["iluminacao", "queda", "noite"]
    },
    {
      "id": "Q1040",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "As portas do quarto do idoso não são trancadas de forma que impeçam o acesso rápido em caso de emergência?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["emergencia", "acesso_quarto"]
    },
    {
      "id": "Q1041",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "As maçanetas do quarto do idoso são do tipo alavanca (mais fáceis de acionar) e não do tipo bolota?",
      "grupos_sensiveis": ["idoso", "pcd"],
      "tags": ["acessibilidade", "portas"]
    },
    {
      "id": "Q1042",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "As janelas são leves e fáceis de abrir e fechar, com algum dispositivo que evite fechamento brusco e esmagamento de dedos?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["esmagamento", "janelas"]
    },
    {
      "id": "Q1043",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "Existe algum sistema de chamada ou telefone ao alcance da cama (telefone, botão de alarme, campainha, celular) para emergências?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["emergencia", "comunicacao"]
    },
    {
      "id": "Q1044",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "Em caso de falta de energia, há uma lanterna ou iluminação de emergência acessível ao idoso no quarto?",
      "grupos_sensiveis": ["idoso"],
      "tags": ["iluminacao_emergencia", "queda"]
    },
    {
      "id": "Q1045",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de idosos",
      "pergunta": "As portas do quarto não mantêm chaves no cilindro que possam ser giradas por idosos ou crianças, causando travamento e dificultando o socorro?",
      "grupos_sensiveis": ["idoso", "crianca", "pcd"],
      "tags": ["aprisionamento", "emergencia"]
    },
    {
      "id": "Q1046",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "A porta do quarto e a circulação interna permitem a passagem confortável de cadeira de rodas ou andador, sem apertos ou obstáculos?",
      "grupos_sensiveis": ["pcd", "idoso"],
      "tags": ["acessibilidade", "circulacao", "cadeira_de_rodas"]
    },
    {
      "id": "Q1047",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Há espaço livre suficiente ao lado da cama para manobrar cadeira de rodas ou andador e realizar transferências com segurança?",
      "grupos_sensiveis": ["pcd"],
      "tags": ["acessibilidade", "mobilidade", "cama"]
    },
    {
      "id": "Q1048",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "A altura da cama é compatível com a necessidade da pessoa (por exemplo, semelhante à altura do assento da cadeira de rodas para facilitar transferências)?",
      "grupos_sensiveis": ["pcd"],
      "tags": ["transferencia", "mobilidade", "cama"]
    },
    {
      "id": "Q1049",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Existem apoios adicionais (barras de apoio, barras de transferência, cabeceiras firmes) nas áreas de entrada e saída da cama?",
      "grupos_sensiveis": ["pcd", "idoso"],
      "tags": ["apoio", "queda", "mobilidade"]
    },
    {
      "id": "Q1050",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Interruptores de luz e tomadas de uso frequente estão em altura acessível para a pessoa, sem necessidade de se esticar demais ou se abaixar?",
      "grupos_sensiveis": ["pcd", "idoso"],
      "tags": ["acessibilidade", "eletrica", "autonomia"]
    },
    {
      "id": "Q1051",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "O piso do quarto é firme, regular e antiderrapante, sem tapetes soltos que atrapalhem o deslizamento da cadeira de rodas ou causem queda?",
      "grupos_sensiveis": ["pcd", "idoso"],
      "tags": ["queda", "escorregamento", "cadeira_de_rodas"]
    },
    {
      "id": "Q1052",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Guarda-roupas e armários possuem prateleiras, cabideiros e gavetas em alturas acessíveis à pessoa com deficiência, sem necessidade de subir em bancos?",
      "grupos_sensiveis": ["pcd"],
      "tags": ["acessibilidade", "armazenamento"]
    },
    {
      "id": "Q1053",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Para pessoas com deficiência visual, o quarto oferece contraste entre paredes, portas e mobiliário, além de rotas livres e previsíveis?",
      "grupos_sensiveis": ["pcd"],
      "tags": ["baixa_visao", "contraste", "queda"]
    },
    {
      "id": "Q1054",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Não há quinas expostas ou pontiagudas em zonas de impacto que representem risco para usuários com mobilidade reduzida ou deficiência intelectual?",
      "grupos_sensiveis": ["pcd"],
      "tags": ["impacto", "colisao", "mobiliario"]
    },
    {
      "id": "Q1055",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Há recurso de chamada de ajuda ao alcance (botão de emergência, campainha, celular acessível ou dispositivo de voz) que a pessoa consiga acionar sozinha?",
      "grupos_sensiveis": ["pcd", "idoso"],
      "tags": ["emergencia", "autonomia", "comunicacao"]
    },
    {
      "id": "Q1056",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Para PCDs com deficiência intelectual ou autismo, o quarto é mantido organizado e previsível, com objetos potencialmente perigosos fora de alcance?",
      "grupos_sensiveis": ["pcd"],
      "tags": ["organizacao", "comportamento", "risco_autoagressao"]
    },
    {
      "id": "Q1057",
      "tipo_edificacao": ["sobrado", "apartamento", "conjunto_blocos"],
      "bloco": "quartos",
      "area": "area_interna",
      "ambiente": "Quarto de PCDs",
      "pergunta": "Se o quarto da pessoa com deficiência estiver em andar superior, existe solução segura de acesso (elevador residencial, plataforma, cadeira elevatória) ou o quarto foi priorizado em andar térreo?",
      "grupos_sensiveis": ["pcd", "idoso"],
      "tags": ["acessibilidade", "escadas", "mobilidade"]
    },
    {
      "id": "Q_SERV_01",
      "tipo_edificacao": ["todas"],
      "bloco": "areas_internas",
      "area": "servico",
      "ambiente": "Área de Serviço",
      "pergunta": "Produtos de limpeza e químicos estão guardados em armários altos ou trancados, fora do alcance de crianças e pets?",
      "grupos_sensiveis": ["crianca", "pet"],
      "tags": ["intoxicacao", "produtos_quimicos"]
    },
    {
      "id": "Q_SERV_02",
      "tipo_edificacao": ["todas"],
      "bloco": "areas_internas",
      "area": "servico",
      "ambiente": "Área de Serviço",
      "pergunta": "Baldes e bacias são mantidos vazios e virados para baixo quando não estão em uso (risco de afogamento)?",
      "grupos_sensiveis": ["bebe", "crianca"],
      "tags": ["afogamento", "agua"]
    },
    {
      "id": "Q_SERV_03",
      "tipo_edificacao": ["todas"],
      "bloco": "areas_internas",
      "area": "servico",
      "ambiente": "Área de Serviço",
      "pergunta": "O ferro de passar roupa é desligado e guardado frio, com o fio enrolado, longe de crianças?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["queimadura", "eletricidade"]
    },
    {
      "id": "Q_EXT_01",
      "tipo_edificacao": ["casa", "sobrado"],
      "bloco": "areas_externas",
      "area": "externa",
      "ambiente": "Quintal",
      "pergunta": "O quintal está livre de entulhos, buracos ou desníveis que possam causar quedas?",
      "grupos_sensiveis": ["idoso", "crianca"],
      "tags": ["queda", "limpeza"]
    },
    {
      "id": "Q_EXT_02",
      "tipo_edificacao": ["casa", "sobrado"],
      "bloco": "areas_externas",
      "area": "externa",
      "ambiente": "Quintal",
      "pergunta": "Existem plantas tóxicas acessíveis a crianças ou animais de estimação?",
      "grupos_sensiveis": ["crianca", "pet"],
      "tags": ["intoxicacao", "plantas"]
    },
    {
      "id": "Q_EXT_03",
      "tipo_edificacao": ["casa", "sobrado"],
      "bloco": "areas_externas",
      "area": "externa",
      "ambiente": "Piscina",
      "pergunta": "A piscina possui cerca de proteção de no mínimo 1,20m de altura com portão trancado?",
      "grupos_sensiveis": ["crianca", "pet"],
      "tags": ["afogamento", "piscina"]
    },
    {
      "id": "Q_EXT_04",
      "tipo_edificacao": ["casa", "sobrado"],
      "bloco": "areas_externas",
      "area": "externa",
      "ambiente": "Piscina",
      "pergunta": "Os ralos da piscina são do tipo anti-aprisionamento (evitam sucção de cabelos/corpo)?",
      "grupos_sensiveis": ["crianca", "adulto"],
      "tags": ["afogamento", "seguranca"]
    },
    {
      "id": "Q_EXT_05",
      "tipo_edificacao": ["casa", "sobrado"],
      "bloco": "areas_externas",
      "area": "externa",
      "ambiente": "Garagem",
      "pergunta": "O portão da garagem possui sensor de barreira para evitar fechamento sobre pessoas ou veículos?",
      "grupos_sensiveis": ["todos"],
      "tags": ["esmagamento", "portao"]
    },
    {
      "id": "Q_EXT_06",
      "tipo_edificacao": ["casa", "sobrado"],
      "bloco": "areas_externas",
      "area": "externa",
      "ambiente": "Garagem",
      "pergunta": "Ferramentas, óleos e produtos automotivos estão guardados em local fechado e longe de crianças?",
      "grupos_sensiveis": ["crianca"],
      "tags": ["intoxicacao", "ferramentas"]
    }
  ]
}
