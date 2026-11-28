import {
  Equipment,
  MovementPattern,
  MuscleGroup,
  PrismaClient,
} from '@prisma/client';

const prisma = new PrismaClient();

interface SeedExercise {
  slug: string;
  name: string;
  equipment: Equipment;
  primaryMuscle: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  movementPattern: MovementPattern;
  instructions: string;
}

interface SeedWorkoutExercise {
  exerciseSlug: string;
  targetSets: number;
  repsMin: number;
  repsMax: number;
  restSeconds: number;
  rpeTarget: number;
  notes?: string;
}

interface SeedWorkoutDay {
  name: string;
  dayOrder: number;
  notes?: string;
  exercises: SeedWorkoutExercise[];
}

interface SeedWorkoutPlan {
  slug: string;
  name: string;
  description: string;
  scientificNotes: string;
  daysPerWeek: number;
  days: SeedWorkoutDay[];
}

const EXERCISES: SeedExercise[] = [
  // CHEST - HORIZONTAL_PUSH (5)
  {
    slug: 'supino-reto-barra',
    name: 'Supino Reto com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS, MuscleGroup.TRICEPS],
    movementPattern: MovementPattern.HORIZONTAL_PUSH,
    instructions:
      'Mantenha escápulas retraídas e deprimidas, desça a barra controladamente até a linha média do peitoral e empurre com explosão.',
  },
  {
    slug: 'supino-reto-halteres',
    name: 'Supino Reto com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS, MuscleGroup.TRICEPS],
    movementPattern: MovementPattern.HORIZONTAL_PUSH,
    instructions:
      'Desça os halteres em ângulo de ~45° dos cotovelos buscando alongamento profundo do peitoral antes de subir.',
  },
  {
    slug: 'supino-inclinado-halteres',
    name: 'Supino Inclinado com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS, MuscleGroup.TRICEPS],
    movementPattern: MovementPattern.HORIZONTAL_PUSH,
    instructions:
      'Ajuste o banco entre 30° e 45° para enfatizar a porção clavicular do peitoral sem sobrecarga excessiva nos deltoides.',
  },
  {
    slug: 'supino-inclinado-barra',
    name: 'Supino Inclinado com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS, MuscleGroup.TRICEPS],
    movementPattern: MovementPattern.HORIZONTAL_PUSH,
    instructions:
      'Banco a 30°, controle a fase excêntrica por 2 segundos e toque suavemente a parte superior do tórax.',
  },
  {
    slug: 'supino-maquina',
    name: 'Supino Reto na Máquina Articulada',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS, MuscleGroup.TRICEPS],
    movementPattern: MovementPattern.HORIZONTAL_PUSH,
    instructions:
      'Ajuste o assento para que as manoplas fiquem alinhadas ao meio do peitoral e mantenha os ombros encaixados no banco.',
  },

  // CHEST - ISOLATION_PUSH (3)
  {
    slug: 'crucifixo-cabo',
    name: 'Crucifixo no Cabo (Cross-Over)',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Mantenha leve flexão fixa nos cotovelos e realize adução horizontal focando na contração máxima no centro.',
  },
  {
    slug: 'peck-deck',
    name: 'Voador / Peck Deck',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Ajuste os braços da máquina para alinhamento com o peitoral e controle o retorno para manter tensão constante.',
  },
  {
    slug: 'crucifixo-inclinado-halteres',
    name: 'Crucifixo Inclinado com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.CHEST,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Banco a 30°, abra os braços em arco amplo até sentir o alongamento do peitoral e retorne sem bater os halteres.',
  },

  // BACK_LATS - VERTICAL_PULL (4)
  {
    slug: 'puxada-frontal-pegada-aberta',
    name: 'Puxada Frontal Pegada Aberta',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.BACK_LATS,
    secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.VERTICAL_PULL,
    instructions:
      'Inicie deprimindo as escápulas e puxe os cotovelos em direção às costelas até a barra chegar próximo ao queixo/clavícula.',
  },
  {
    slug: 'barra-fixa-pronada',
    name: 'Barra Fixa Pronada',
    equipment: Equipment.BODYWEIGHT,
    primaryMuscle: MuscleGroup.BACK_LATS,
    secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.BACK_UPPER, MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.VERTICAL_PULL,
    instructions:
      'Parta de extensão completa dos braços, leve o peito em direção à barra evitando balanço excessivo do tronco.',
  },
  {
    slug: 'puxada-triangulo',
    name: 'Puxada com Triângulo (Pegada Neutra)',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.BACK_LATS,
    secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.VERTICAL_PULL,
    instructions:
      'Mantenha o tronco levemente inclinado para trás e puxe o triângulo em direção ao esterno com foco nos dorsais.',
  },
  {
    slug: 'pulldown-polia',
    name: 'Pulldown com Corda na Polia Alta',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.BACK_LATS,
    secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.ABS],
    movementPattern: MovementPattern.VERTICAL_PULL,
    instructions:
      'Braços quase estendidos; conduza a carga em arco descendente usando a extensão do ombro sem dobrar os cotovelos.',
  },

  // BACK_UPPER - HORIZONTAL_PULL (4)
  {
    slug: 'remada-curvada-barra',
    name: 'Remada Curvada com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.BACK_UPPER,
    secondaryMuscles: [MuscleGroup.BACK_LATS, MuscleGroup.BICEPS, MuscleGroup.REAR_DELTS],
    movementPattern: MovementPattern.HORIZONTAL_PULL,
    instructions:
      'Tronco inclinado a ~45° com coluna neutra; puxe a barra em direção ao umbigo apertando as escápulas no topo.',
  },
  {
    slug: 'remada-baixa-triangulo',
    name: 'Remada Baixa na Polia com Triângulo',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.BACK_UPPER,
    secondaryMuscles: [MuscleGroup.BACK_LATS, MuscleGroup.BICEPS],
    movementPattern: MovementPattern.HORIZONTAL_PULL,
    instructions:
      'Permita leve protração escapular no alongamento e puxe o triângulo até o abdômen mantendo o tronco estável.',
  },
  {
    slug: 'remada-maquina-articulada',
    name: 'Remada Sentada na Máquina Articulada',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.BACK_UPPER,
    secondaryMuscles: [MuscleGroup.BACK_LATS, MuscleGroup.BICEPS, MuscleGroup.REAR_DELTS],
    movementPattern: MovementPattern.HORIZONTAL_PULL,
    instructions:
      'Apoie o peito firmemente no suporte frontal e conduza os cotovelos para trás buscando máxima retração escapular.',
  },
  {
    slug: 'remada-unilateral-halter',
    name: 'Remada Unilateral com Halter (Serrote)',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.BACK_UPPER,
    secondaryMuscles: [MuscleGroup.BACK_LATS, MuscleGroup.BICEPS, MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.HORIZONTAL_PULL,
    instructions:
      'Apoie mão e joelho no banco, puxe o halter em direção ao quadril mantendo o cotovelo próximo ao corpo.',
  },

  // FRONT_DELTS - VERTICAL_PUSH (3)
  {
    slug: 'desenvolvimento-militar-barra',
    name: 'Desenvolvimento Militar com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.FRONT_DELTS,
    secondaryMuscles: [MuscleGroup.SIDE_DELTS, MuscleGroup.TRICEPS, MuscleGroup.ABS],
    movementPattern: MovementPattern.VERTICAL_PUSH,
    instructions:
      'Contraia glúteos e abdômen para estabilizar a lombar e empurre a barra verticalmente acima da cabeça.',
  },
  {
    slug: 'desenvolvimento-halteres',
    name: 'Desenvolvimento Sentado com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.FRONT_DELTS,
    secondaryMuscles: [MuscleGroup.SIDE_DELTS, MuscleGroup.TRICEPS],
    movementPattern: MovementPattern.VERTICAL_PUSH,
    instructions:
      'Banco a ~80°; mantenha os cotovelos ligeiramente à frente do plano escapular e controle a descida até a altura das orelhas.',
  },
  {
    slug: 'desenvolvimento-maquina',
    name: 'Desenvolvimento na Máquina',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.FRONT_DELTS,
    secondaryMuscles: [MuscleGroup.SIDE_DELTS, MuscleGroup.TRICEPS],
    movementPattern: MovementPattern.VERTICAL_PUSH,
    instructions:
      'Ajuste o assento para alinhar as manoplas aos ombros e empurre sem hiperestender os cotovelos no topo.',
  },

  // SIDE_DELTS - ISOLATION_PUSH (3)
  {
    slug: 'elevacao-lateral-halteres',
    name: 'Elevação Lateral com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.SIDE_DELTS,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Eleve os halteres no plano escapular (30° à frente) até a altura dos ombros evitando impulso com o tronco.',
  },
  {
    slug: 'elevacao-lateral-polia',
    name: 'Elevação Lateral Unilateral na Polia',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.SIDE_DELTS,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Polia na altura do punho; cruze levemente à frente do corpo para maximizar a tensão no alongamento do deltoide lateral.',
  },
  {
    slug: 'elevacao-lateral-maquina',
    name: 'Elevação Lateral na Máquina',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.SIDE_DELTS,
    secondaryMuscles: [MuscleGroup.FRONT_DELTS],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Pressione as almofadas com os cotovelos mantendo os ombros baixos e controlando a fase excêntrica.',
  },

  // REAR_DELTS - ISOLATION_PULL (3)
  {
    slug: 'crucifixo-inverso-maquina',
    name: 'Crucifixo Inverso na Máquina',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.REAR_DELTS,
    secondaryMuscles: [MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Segure com pegada neutra e empurre os braços para trás mantendo o foco na porção posterior dos ombros.',
  },
  {
    slug: 'face-pull-polia',
    name: 'Face Pull na Polia com Corda',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.REAR_DELTS,
    secondaryMuscles: [MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Puxe a corda em direção à testa abrindo as mãos e realizando rotação externa dos ombros ao final.',
  },
  {
    slug: 'elevacao-posterior-halteres',
    name: 'Crucifixo Inverso Inclinado com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.REAR_DELTS,
    secondaryMuscles: [MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Apoie o peito no banco inclinado a 30° e abra os braços lateralmente sem juntar excessivamente as escápulas.',
  },

  // BICEPS - ISOLATION_PULL (5)
  {
    slug: 'rosca-direta-barra-w',
    name: 'Rosca Direta com Barra W',
    equipment: Equipment.EZ_BAR,
    primaryMuscle: MuscleGroup.BICEPS,
    secondaryMuscles: [MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Mantenha os cotovelos fixos ao lado do tronco e faça flexão completa sem balançar a lombar.',
  },
  {
    slug: 'rosca-alternada-halteres',
    name: 'Rosca Alternada com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.BICEPS,
    secondaryMuscles: [MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Inicie em pegada neutra e realize supinação completa durante a subida para recrutar o bíceps integralmente.',
  },
  {
    slug: 'rosca-scott-maquina',
    name: 'Rosca Scott na Máquina',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.BICEPS,
    secondaryMuscles: [MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Apoie os tríceps por inteiro no suporte, estenda quase totalmente na descida e contraia no topo.',
  },
  {
    slug: 'rosca-martelo-halteres',
    name: 'Rosca Martelo com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.BICEPS,
    secondaryMuscles: [MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Mantenha pegada neutra durante todo o movimento para enfatizar braquial, braquiorradial e cabeça longa.',
  },
  {
    slug: 'rosca-polia-baixa',
    name: 'Rosca Direta na Polia Baixa',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.BICEPS,
    secondaryMuscles: [MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'A tensão contínua do cabo favorece o pico de contração; controle 2 segundos na descida.',
  },

  // TRICEPS - ISOLATION_PUSH (4)
  {
    slug: 'triceps-polia-barra',
    name: 'Tríceps na Polia com Barra Reta',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.TRICEPS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Cotovelos fixos junto ao tronco; estenda completamente os braços empurrando a barra para baixo.',
  },
  {
    slug: 'triceps-corda-polia',
    name: 'Tríceps Corda na Polia Alta',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.TRICEPS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Ao final da extensão, afaste as pontas da corda lateralmente para aumentar a contração da cabeça lateral.',
  },
  {
    slug: 'triceps-frances-halter',
    name: 'Tríceps Francês Unilateral/Bilateral com Halter',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.TRICEPS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Com o braço acima da cabeça, flexione o cotovelo ao máximo para alongar intensamente a cabeça longa do tríceps.',
  },
  {
    slug: 'triceps-testa-barra-w',
    name: 'Tríceps Testa com Barra W',
    equipment: Equipment.EZ_BAR,
    primaryMuscle: MuscleGroup.TRICEPS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_PUSH,
    instructions:
      'Deitado no banco reto, incline levemente os braços para trás para manter tensão no alongamento e desça atrás da testa.',
  },

  // QUADS - KNEE_DOMINANT (4)
  {
    slug: 'agachamento-livre-barra',
    name: 'Agachamento Livre com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.QUADS,
    secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.ABS],
    movementPattern: MovementPattern.KNEE_DOMINANT,
    instructions:
      'Pés na largura dos ombros, coluna neutra e joelhos alinhados aos pés; desça quebrando a paralela com controle.',
  },
  {
    slug: 'leg-press-45',
    name: 'Leg Press 45°',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.QUADS,
    secondaryMuscles: [MuscleGroup.GLUTES],
    movementPattern: MovementPattern.KNEE_DOMINANT,
    instructions:
      'Posicione os pés mais baixos na plataforma para maior flexão de joelho sem tirar o quadril do encosto.',
  },
  {
    slug: 'agachamento-hack',
    name: 'Agachamento no Hack Machine',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.QUADS,
    secondaryMuscles: [MuscleGroup.GLUTES],
    movementPattern: MovementPattern.KNEE_DOMINANT,
    instructions:
      'Costas bem apoiadas no carrinho; execute amplitude máxima aproveitando a estabilidade da máquina.',
  },
  {
    slug: 'bulgaro-halteres',
    name: 'Agachamento Búlgaro com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.QUADS,
    secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS],
    movementPattern: MovementPattern.KNEE_DOMINANT,
    instructions:
      'Pé traseiro apoiado no banco; desça verticalmente levando o joelho da frente além da ponta do pé se confortável.',
  },

  // QUADS - ISOLATION_LEGS (3)
  {
    slug: 'cadeira-extensora',
    name: 'Cadeira Extensora',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.QUADS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Alinhe o eixo do joelho ao pivô da máquina e segure 1 segundo no pico de extensão para ativar o reto femoral.',
  },
  {
    slug: 'extensora-unilateral',
    name: 'Cadeira Extensora Unilateral',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.QUADS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Execute uma perna por vez para corrigir assimetrias de força e manter foco neuromuscular total.',
  },
  {
    slug: 'sissy-squat-maquina',
    name: 'Sissy Squat no Apoio / Máquina',
    equipment: Equipment.BODYWEIGHT,
    primaryMuscle: MuscleGroup.QUADS,
    secondaryMuscles: [MuscleGroup.ABS],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Mantenha o quadril estendido e projete os joelhos à frente alongando intensamente o quadríceps.',
  },

  // HAMSTRINGS - HIP_HINGE (3)
  {
    slug: 'stiff-barra',
    name: 'Stiff com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.HAMSTRINGS,
    secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.HIP_HINGE,
    instructions:
      'Joelhos semiflexionados fixos; empurre o quadril para trás deslizando a barra rente às pernas até o máximo alongamento.',
  },
  {
    slug: 'levantamento-terra-romeno-halteres',
    name: 'Levantamento Terra Romeno (RDL) com Halteres',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.HAMSTRINGS,
    secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.HIP_HINGE,
    instructions:
      'Mantenha coluna neutra e halteres próximos às coxas, flexionando o quadril até sentir tensão máxima nos posteriores.',
  },
  {
    slug: 'good-morning-barra',
    name: 'Good Morning com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.HAMSTRINGS,
    secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.BACK_UPPER],
    movementPattern: MovementPattern.HIP_HINGE,
    instructions:
      'Barra apoiada no trapézio; realize dobradiça de quadril controlada mantendo o abdômen contraído.',
  },

  // HAMSTRINGS - ISOLATION_LEGS (3)
  {
    slug: 'mesa-flexora',
    name: 'Mesa Flexora',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.HAMSTRINGS,
    secondaryMuscles: [MuscleGroup.CALVES],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Mantenha o quadril pressionado contra o banco sem compensar com a lombar durante a flexão dos joelhos.',
  },
  {
    slug: 'cadeira-flexora',
    name: 'Cadeira Flexora (Sentado)',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.HAMSTRINGS,
    secondaryMuscles: [MuscleGroup.CALVES],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Por manter o quadril flexionado, favorece maior estiramento dos isquiotibiais; controle o retorno lentamente.',
  },
  {
    slug: 'flexora-em-pe-maquina',
    name: 'Flexora Unilateral em Pé',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.HAMSTRINGS,
    secondaryMuscles: [MuscleGroup.GLUTES],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Apoie a coxa no suporte e flexione o joelho de forma controlada evitando impulsionar com o quadril.',
  },

  // GLUTES - HIP_HINGE (3)
  {
    slug: 'elevacao-pelvica-barra',
    name: 'Elevação Pélvica com Barra (Hip Thrust)',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.GLUTES,
    secondaryMuscles: [MuscleGroup.HAMSTRINGS],
    movementPattern: MovementPattern.HIP_HINGE,
    instructions:
      'Apoie as escápulas no banco, queixo próximo ao peito e suba até alinhar tronco e coxas com retroversão pélvica no topo.',
  },
  {
    slug: 'elevacao-pelvica-maquina',
    name: 'Elevação Pélvica na Máquina',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.GLUTES,
    secondaryMuscles: [MuscleGroup.HAMSTRINGS],
    movementPattern: MovementPattern.HIP_HINGE,
    instructions:
      'Firme os calcanhares na plataforma e segure 1 segundo no topo contraindo fortemente os glúteos.',
  },
  {
    slug: 'extensao-quadril-banco-romano',
    name: 'Extensão de Quadril no Banco Romano 45°',
    equipment: Equipment.BODYWEIGHT,
    primaryMuscle: MuscleGroup.GLUTES,
    secondaryMuscles: [MuscleGroup.HAMSTRINGS],
    movementPattern: MovementPattern.HIP_HINGE,
    instructions:
      'Pés levemente rodados para fora e coluna levemente arredondada no topo para priorizar glúteos em vez da lombar.',
  },

  // CALVES - ISOLATION_LEGS (3)
  {
    slug: 'panturrilha-em-pe-maquina',
    name: 'Panturrilha em Pé na Máquina',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.CALVES,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Faça pausa de 1 a 2 segundos no alongamento máximo embaixo para eliminar o reflexo elástico do tendão.',
  },
  {
    slug: 'panturrilha-sentado-banco',
    name: 'Panturrilha Sentado (Sóleo)',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.CALVES,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Com os joelhos a 90°, enfatiza o músculo sóleo; amplitude máxima na descida e na subida.',
  },
  {
    slug: 'panturrilha-leg-press',
    name: 'Panturrilha no Leg Press 45°',
    equipment: Equipment.MACHINE,
    primaryMuscle: MuscleGroup.CALVES,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_LEGS,
    instructions:
      'Joelhos estendidos (sem travar) e ponta dos pés na borda inferior da plataforma com cadência controlada.',
  },

  // ABS - CORE (3)
  {
    slug: 'abdominal-supra-polia',
    name: 'Abdominal Supra na Polia (Cable Crunch)',
    equipment: Equipment.CABLE,
    primaryMuscle: MuscleGroup.ABS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.CORE,
    instructions:
      'Ajoelhado, flexione a coluna torácica e lombar aproximando as costelas da pelve sem puxar com os braços.',
  },
  {
    slug: 'elevacao-pernas-barra',
    name: 'Elevação de Pernas na Barra Fixa',
    equipment: Equipment.BODYWEIGHT,
    primaryMuscle: MuscleGroup.ABS,
    secondaryMuscles: [MuscleGroup.FOREARMS],
    movementPattern: MovementPattern.CORE,
    instructions:
      'Eleve as pernas realizando retroversão pélvica no topo para recrutar o reto abdominal além dos flexores do quadril.',
  },
  {
    slug: 'prancha-isometrica',
    name: 'Prancha Abdominal Isométrica',
    equipment: Equipment.BODYWEIGHT,
    primaryMuscle: MuscleGroup.ABS,
    secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.FRONT_DELTS],
    movementPattern: MovementPattern.CORE,
    instructions:
      'Mantenha pelve neutra, glúteos contraídos e abdômen firme evitando queda da lombar.',
  },

  // FOREARMS - ISOLATION_PULL (3)
  {
    slug: 'rosca-punho-barra',
    name: 'Rosca de Punho com Barra',
    equipment: Equipment.BARBELL,
    primaryMuscle: MuscleGroup.FOREARMS,
    secondaryMuscles: [],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Antebraços apoiados no banco; flexione os punhos controladamente focando nos flexores do antebraço.',
  },
  {
    slug: 'rosca-inversa-barra-w',
    name: 'Rosca Inversa com Barra W',
    equipment: Equipment.EZ_BAR,
    primaryMuscle: MuscleGroup.FOREARMS,
    secondaryMuscles: [MuscleGroup.BICEPS],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Pegada pronada mantendo punhos firmes e alinhados para trabalhar extensores e braquiorradial.',
  },
  {
    slug: 'farmer-walk-halteres',
    name: 'Caminhada do Fazendeiro (Farmer Walk)',
    equipment: Equipment.DUMBBELL,
    primaryMuscle: MuscleGroup.FOREARMS,
    secondaryMuscles: [MuscleGroup.BACK_UPPER, MuscleGroup.ABS],
    movementPattern: MovementPattern.ISOLATION_PULL,
    instructions:
      'Segure halteres pesados com postura ereta e escápulas encaixadas realizando passadas firmes.',
  },
];

const WORKOUT_PLANS: SeedWorkoutPlan[] = [
  {
    slug: 'full-body-3x',
    name: 'Full Body 3x (Ciência Aplicada)',
    description:
      'Divisão de corpo inteiro 3 vezes por semana (ex: Seg / Qua / Sex), ideal para máxima eficiência de tempo e alta frequência de estímulo.',
    scientificNotes:
      'Baseado em evidências de síntese proteica muscular (MPS): estimular cada grupo muscular 3x por semana com 10–14 séries semanais otimiza ganhos de força e hipertrofia com excelente recuperação sistêmica entre sessões (48h de intervalo).',
    daysPerWeek: 3,
    days: [
      {
        name: 'Treino A — Base Força & Quadríceps',
        dayOrder: 1,
        notes: 'Foco em compostos principais com 2–3 min de descanso.',
        exercises: [
          {
            exerciseSlug: 'agachamento-livre-barra',
            targetSets: 4,
            repsMin: 6,
            repsMax: 8,
            restSeconds: 180,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'supino-reto-barra',
            targetSets: 4,
            repsMin: 6,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'remada-curvada-barra',
            targetSets: 4,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 120,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'desenvolvimento-halteres',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'mesa-flexora',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'rosca-martelo-halteres',
            targetSets: 3,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'panturrilha-em-pe-maquina',
            targetSets: 4,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'abdominal-supra-polia',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
        ],
      },
      {
        name: 'Treino B — Posterior & Superior',
        dayOrder: 2,
        notes: 'Ênfase em cadeia posterior, peitoral superior e dorsais.',
        exercises: [
          {
            exerciseSlug: 'levantamento-terra-romeno-halteres',
            targetSets: 4,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'supino-inclinado-halteres',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'puxada-frontal-pegada-aberta',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'leg-press-45',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'elevacao-lateral-halteres',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'rosca-direta-barra-w',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'triceps-corda-polia',
            targetSets: 4,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 75,
            rpeTarget: 9,
          },
        ],
      },
      {
        name: 'Treino C — Estabilidade & Hipertrofia',
        dayOrder: 3,
        notes: 'Uso estratégico de máquinas para alta proximidade da falha com segurança.',
        exercises: [
          {
            exerciseSlug: 'agachamento-hack',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 150,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'supino-maquina',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'puxada-triangulo',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'remada-baixa-triangulo',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'stiff-barra',
            targetSets: 3,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 120,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'elevacao-pelvica-barra',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'elevacao-lateral-polia',
            targetSets: 5,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'face-pull-polia',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'panturrilha-sentado-banco',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
        ],
      },
    ],
  },
  {
    slug: 'upper-lower-4x',
    name: 'Upper / Lower 4x (Hipertrofia Equilibrada)',
    description:
      'Divisão clássico-científica de 4 dias (Superiores / Inferiores), equilibrando estímulo de força e hipertrofia 2x por semana.',
    scientificNotes:
      'Estudos de frequência semanal apontam 2 estímulos semanais por grupamento com 12–16 séries como padrão-ouro para praticantes intermediários. Permite sessões focadas sem fadiga residual excessiva nos dias de membros inferiores.',
    daysPerWeek: 4,
    days: [
      {
        name: 'Upper A — Força & Empurrar/Puxar',
        dayOrder: 1,
        exercises: [
          {
            exerciseSlug: 'supino-reto-barra',
            targetSets: 4,
            repsMin: 6,
            repsMax: 8,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'remada-curvada-barra',
            targetSets: 4,
            repsMin: 6,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'desenvolvimento-halteres',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'puxada-frontal-pegada-aberta',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'elevacao-lateral-halteres',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'rosca-direta-barra-w',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'triceps-polia-barra',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 75,
            rpeTarget: 9,
          },
        ],
      },
      {
        name: 'Lower A — Quadríceps Dominante',
        dayOrder: 2,
        exercises: [
          {
            exerciseSlug: 'agachamento-livre-barra',
            targetSets: 4,
            repsMin: 6,
            repsMax: 8,
            restSeconds: 180,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'levantamento-terra-romeno-halteres',
            targetSets: 3,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'leg-press-45',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'mesa-flexora',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'cadeira-extensora',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'panturrilha-em-pe-maquina',
            targetSets: 5,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'abdominal-supra-polia',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
        ],
      },
      {
        name: 'Upper B — Hipertrofia & Volume',
        dayOrder: 3,
        exercises: [
          {
            exerciseSlug: 'supino-inclinado-halteres',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'puxada-triangulo',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'crucifixo-cabo',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'remada-maquina-articulada',
            targetSets: 4,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'elevacao-lateral-polia',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'face-pull-polia',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'rosca-alternada-halteres',
            targetSets: 4,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'triceps-frances-halter',
            targetSets: 4,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 60,
            rpeTarget: 9,
          },
        ],
      },
      {
        name: 'Lower B — Posterior & Glúteos',
        dayOrder: 4,
        exercises: [
          {
            exerciseSlug: 'stiff-barra',
            targetSets: 4,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'agachamento-hack',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 150,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'elevacao-pelvica-barra',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'cadeira-flexora',
            targetSets: 4,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'panturrilha-sentado-banco',
            targetSets: 5,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'elevacao-pernas-barra',
            targetSets: 4,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
        ],
      },
    ],
  },
  {
    slug: 'push-pull-legs-6x',
    name: 'Push / Pull / Legs 6x (Volume Avançado)',
    description:
      'Divisão em 6 dias semanais (Empurrar / Puxar / Pernas x2) para atletas intermediários e avançados com alta capacidade de recuperação.',
    scientificNotes:
      'Ao separar padrões biomecânicos de empurrar, puxar e pernas, permite atingir 14–18 séries semanais por músculo sem que sessões individuais ultrapassem o limiar de volume produtivo (junk volume).',
    daysPerWeek: 6,
    days: [
      {
        name: 'Push A — Peito, Ombros & Tríceps',
        dayOrder: 1,
        exercises: [
          {
            exerciseSlug: 'supino-reto-barra',
            targetSets: 4,
            repsMin: 6,
            repsMax: 8,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'supino-inclinado-halteres',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'desenvolvimento-militar-barra',
            targetSets: 3,
            repsMin: 6,
            repsMax: 10,
            restSeconds: 120,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'elevacao-lateral-halteres',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'triceps-testa-barra-w',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'triceps-corda-polia',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
        ],
      },
      {
        name: 'Pull A — Costas, Posterior de Ombro & Bíceps',
        dayOrder: 2,
        exercises: [
          {
            exerciseSlug: 'barra-fixa-pronada',
            targetSets: 4,
            repsMin: 6,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'remada-curvada-barra',
            targetSets: 4,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'remada-baixa-triangulo',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'crucifixo-inverso-maquina',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'rosca-direta-barra-w',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'rosca-martelo-halteres',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 60,
            rpeTarget: 9,
          },
        ],
      },
      {
        name: 'Legs A — Quadríceps & Panturrilha',
        dayOrder: 3,
        exercises: [
          {
            exerciseSlug: 'agachamento-livre-barra',
            targetSets: 4,
            repsMin: 6,
            repsMax: 8,
            restSeconds: 180,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'leg-press-45',
            targetSets: 4,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'cadeira-extensora',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'mesa-flexora',
            targetSets: 4,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'panturrilha-em-pe-maquina',
            targetSets: 5,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'abdominal-supra-polia',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
        ],
      },
      {
        name: 'Push B — Hipertrofia Inclinada & Laterais',
        dayOrder: 4,
        exercises: [
          {
            exerciseSlug: 'supino-inclinado-barra',
            targetSets: 4,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'supino-maquina',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'crucifixo-cabo',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'desenvolvimento-halteres',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'elevacao-lateral-polia',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'triceps-frances-halter',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'triceps-polia-barra',
            targetSets: 3,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
        ],
      },
      {
        name: 'Pull B — Largura Dorsal & Braços',
        dayOrder: 5,
        exercises: [
          {
            exerciseSlug: 'puxada-frontal-pegada-aberta',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'remada-maquina-articulada',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'puxada-triangulo',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 90,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'face-pull-polia',
            targetSets: 4,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'rosca-scott-maquina',
            targetSets: 4,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'rosca-alternada-halteres',
            targetSets: 3,
            repsMin: 10,
            repsMax: 12,
            restSeconds: 60,
            rpeTarget: 9,
          },
        ],
      },
      {
        name: 'Legs B — Posteriores, Glúteos & Core',
        dayOrder: 6,
        exercises: [
          {
            exerciseSlug: 'stiff-barra',
            targetSets: 4,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 150,
            rpeTarget: 8,
          },
          {
            exerciseSlug: 'agachamento-hack',
            targetSets: 3,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 150,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'elevacao-pelvica-barra',
            targetSets: 4,
            repsMin: 8,
            repsMax: 12,
            restSeconds: 120,
            rpeTarget: 8.5,
          },
          {
            exerciseSlug: 'cadeira-flexora',
            targetSets: 4,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 75,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'panturrilha-sentado-banco',
            targetSets: 5,
            repsMin: 12,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 9,
          },
          {
            exerciseSlug: 'elevacao-pernas-barra',
            targetSets: 4,
            repsMin: 10,
            repsMax: 15,
            restSeconds: 60,
            rpeTarget: 8.5,
          },
        ],
      },
    ],
  },
];

async function main() {
  console.log('Iniciando seed do IronFit...');

  const exerciseMap = new Map<string, string>();

  for (const item of EXERCISES) {
    const exercise = await prisma.exercise.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        equipment: item.equipment,
        primaryMuscle: item.primaryMuscle,
        secondaryMuscles: item.secondaryMuscles,
        movementPattern: item.movementPattern,
        instructions: item.instructions,
        isCustom: false,
      },
      create: {
        slug: item.slug,
        name: item.name,
        equipment: item.equipment,
        primaryMuscle: item.primaryMuscle,
        secondaryMuscles: item.secondaryMuscles,
        movementPattern: item.movementPattern,
        instructions: item.instructions,
        isCustom: false,
      },
    });
    exerciseMap.set(item.slug, exercise.id);
  }

  for (const planData of WORKOUT_PLANS) {
    const plan = await prisma.workoutPlan.upsert({
      where: { slug: planData.slug },
      update: {
        name: planData.name,
        description: planData.description,
        scientificNotes: planData.scientificNotes,
        daysPerWeek: planData.daysPerWeek,
        isTemplate: true,
        isActive: false,
        userId: null,
      },
      create: {
        slug: planData.slug,
        name: planData.name,
        description: planData.description,
        scientificNotes: planData.scientificNotes,
        daysPerWeek: planData.daysPerWeek,
        isTemplate: true,
        isActive: false,
        userId: null,
      },
    });

    await prisma.workoutDay.deleteMany({
      where: { planId: plan.id },
    });

    for (const dayData of planData.days) {
      await prisma.workoutDay.create({
        data: {
          planId: plan.id,
          name: dayData.name,
          dayOrder: dayData.dayOrder,
          notes: dayData.notes,
          exercises: {
            create: dayData.exercises.map((ex, index) => {
              const exerciseId = exerciseMap.get(ex.exerciseSlug);
              if (!exerciseId) {
                throw new Error(
                  `Exercício não encontrado no catálogo: ${ex.exerciseSlug}`,
                );
              }
              return {
                exerciseId,
                order: index + 1,
                targetSets: ex.targetSets,
                repsMin: ex.repsMin,
                repsMax: ex.repsMax,
                restSeconds: ex.restSeconds,
                rpeTarget: ex.rpeTarget,
                notes: ex.notes,
              };
            }),
          },
        },
      });
    }
  }

  console.log(
    `Seed concluído: ${EXERCISES.length} exercícios e ${WORKOUT_PLANS.length} fichas científicas prontas.`,
  );
}

main()
  .catch((error) => {
    console.error('Erro ao executar seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
