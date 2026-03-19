import Image from "next/image";
import { 
  Star, 
  BookOpen, 
  Lock, 
  Leaf, 
  XCircle, 
  Droplets, 
  Utensils, 
  ClipboardList, 
  Check, 
  CreditCard,
  Award,
  Stethoscope
} from "lucide-react";

export default function Home() {
  return (
    <div className="font-sans text-gray-800 antialiased bg-gray-50">
      {/* Hero Section */}
      <section className="hero-pattern pt-20 pb-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-center lg:text-left space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-brand-100 text-brand-700 rounded-full font-semibold text-sm mb-4">
                <Stethoscope className="text-brand-600 mr-2 w-4 h-4" /> Desenvolvido por Nutricionista Especialista
              </div>
              <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight text-gray-900">
                <span className="text-orange-500">Adeus Intestino Preso:</span><br/>O Guia Prático para Mulheres
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Descubra o que comer, o que evitar e tenha acesso a 07 cardápios práticos e receitas criadas pela nutricionista Leilane Aguiar para destravar o seu intestino.
              </p>
              <div className="pt-4">
                <a 
                  href="https://pay.kiwify.com.br/UpG8l72" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex justify-center items-center w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <BookOpen className="mr-2 w-5 h-5" /> Quero Regular Meu Intestino Agora!
                </a>
                <p className="text-sm text-gray-500 mt-4 flex items-center justify-center lg:justify-start">
                  <Lock className="text-green-500 mr-2 w-4 h-4" /> Compra 100% Segura pela Kiwify
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md mx-auto rounded-2xl shadow-2xl overflow-hidden border-4 border-white transform hover:-translate-y-2 transition-all duration-300">
                <Image 
                  src="/ebook mais leve intestino.png" 
                  alt="Capa do E-book Adeus Intestino Preso da Nutricionista Leilane Aguiar" 
                  width={500} 
                  height={700}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Autoridade Section */}
      <section className="py-16 bg-brand-50 border-y border-brand-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="w-12 h-12 text-brand-600 mx-auto mb-4" />
          <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-900">Método Validado por Anos de Prática Clínica</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Diferente de dicas soltas da internet, este material foi integralmente desenvolvido por uma <strong>Nutricionista com ampla experiência clínica</strong>. Cada página, desde a explicação de por que o intestino prende até os 07 cardápios e receitas recomendadas, é baseada em ciência e na vivência real de consultório ajudando pacientes a recuperarem o bem-estar e a qualidade de vida.
          </p>
        </div>
      </section>

      {/* Problemas Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-12 text-gray-900">Você se identifica com essas situações?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="flex items-start p-6 bg-red-50 rounded-xl border border-red-100">
              <XCircle className="text-red-500 w-6 h-6 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-gray-900">Intestino preso constante</h3>
                <p className="text-gray-600">Dificuldade para ir ao banheiro, passando dias sem conseguir evacuar normalmente.</p>
              </div>
            </div>
            <div className="flex items-start p-6 bg-red-50 rounded-xl border border-red-100">
              <XCircle className="text-red-500 w-6 h-6 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-gray-900">Inchaço e dores abdominais</h3>
                <p className="text-gray-600">Sensação de barriga estufada o dia inteiro e desconforto que afeta o seu humor.</p>
              </div>
            </div>
            <div className="flex items-start p-6 bg-red-50 rounded-xl border border-red-100">
              <XCircle className="text-red-500 w-6 h-6 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-gray-900">Dúvida sobre o que comer</h3>
                <p className="text-gray-600">Não sabe exatamente quais alimentos prendem e quais realmente ajudam a soltar o intestino.</p>
              </div>
            </div>
            <div className="flex items-start p-6 bg-red-50 rounded-xl border border-red-100">
              <XCircle className="text-red-500 w-6 h-6 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-gray-900">Falta de uma rotina</h3>
                <p className="text-gray-600">Sente que seu corpo está desregulado e não consegue criar um hábito intestinal saudável.</p>
              </div>
            </div>
          </div>
          <p className="text-xl font-semibold text-brand-600 mt-12">Se você respondeu SIM, o método da nutricionista foi feito para você.</p>
        </div>
      </section>

      {/* Benefícios Section (Baseado no Índice) */}
      <section className="py-24 bg-brand-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">O que você vai descobrir no e-book:</h2>
            <p className="text-xl text-brand-100">O passo a passo clínico traduzido para a sua rotina.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-brand-800 p-8 rounded-2xl hover:bg-brand-700 transition-colors border border-brand-700">
              <div className="w-14 h-14 bg-brand-500 rounded-full flex items-center justify-center text-2xl mb-6">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">A Raiz do Problema e a Água</h3>
              <p className="text-brand-100">Entenda exatamente porque o seu intestino prende, a importância crucial da hidratação para soltar o intestino e como calcular a ingestão de água adequada para você.</p>
            </div>
            <div className="bg-brand-800 p-8 rounded-2xl hover:bg-brand-700 transition-colors border border-brand-700">
              <div className="w-14 h-14 bg-brand-500 rounded-full flex items-center justify-center text-2xl mb-6">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">O Que Comer e Evitar</h3>
              <p className="text-brand-100">Descubra os alimentos aliados para soltar o intestino, quais evitar a todo custo para não prender e o segredo da rotina para estimular o hábito intestinal.</p>
            </div>
            <div className="bg-brand-800 p-8 rounded-2xl hover:bg-brand-700 transition-colors border border-brand-700">
              <div className="w-14 h-14 bg-brand-500 rounded-full flex items-center justify-center text-2xl mb-6">
                <ClipboardList className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Cardápios, Receitas e Lista</h3>
              <p className="text-brand-100">Acesse 07 cardápios ricos em fibras que regulam o intestino, diversas receitas exclusivas que funcionam e uma lista de compras prática para o supermercado.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-brand-600 p-8 text-center text-white">
              <h2 className="text-3xl font-bold mb-2">Acesso Imediato ao Material Completo</h2>
              <p className="text-brand-100">Oferta especial por tempo limitado</p>
            </div>
            <div className="p-8 md:p-12 text-center">
              <div className="flex justify-center items-center space-x-4 mb-8">
                <span className="text-gray-400 line-through text-xl">De R$ 47,00</span>
                <span className="text-5xl font-black text-gray-900">Por R$ 19,90</span>
              </div>
              
              <ul className="text-left space-y-4 mb-10 max-w-sm mx-auto">
                <li className="flex items-start text-gray-700">
                  <Check className="text-brand-500 w-5 h-5 mr-3 mt-0.5 flex-shrink-0" /> 
                  <span>E-book Completo (Guia Teórico e Prático)</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <Check className="text-brand-500 w-5 h-5 mr-3 mt-0.5 flex-shrink-0" /> 
                  <span>07 Cardápios Ricos em Fibras</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <Check className="text-brand-500 w-5 h-5 mr-3 mt-0.5 flex-shrink-0" /> 
                  <span>Receitas Exclusivas que Soltam o Intestino</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <Check className="text-brand-500 w-5 h-5 mr-3 mt-0.5 flex-shrink-0" /> 
                  <span>Lista de Compras Pronta e Direta</span>
                </li>
              </ul>

              <a 
                href="https://pay.kiwify.com.br/UpG8l72" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full py-5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xl rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                QUERO COMPRAR AGORA!
              </a>
              
              <div className="mt-6 flex flex-col items-center justify-center space-y-2">
                <div className="flex justify-center space-x-4 text-gray-400 text-2xl">
                  <CreditCard className="w-8 h-8" />
                  <span className="text-teal-400 font-bold text-xl flex items-center">PIX</span>
                </div>
                <span className="text-sm font-medium text-gray-600">Aceitamos Cartão de Crédito e PIX</span>
              </div>
              <p className="text-xs text-gray-500 mt-4">Pagamento 100% processado de forma segura pela Kiwify.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <p className="mb-4">&copy; {new Date().getFullYear()} Intestino Destravado. Todos os direitos reservados.</p>
          <p className="text-sm max-w-2xl mx-auto">
            Este produto não substitui o parecer profissional. Sempre consulte um médico ou nutricionista para tratar de assuntos relativos à sua saúde.
          </p>
        </div>
      </footer>
    </div>
  );
}