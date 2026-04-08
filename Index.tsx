import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "@/lib/store";
import { Dumbbell, Zap, ChevronRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const profile = store.getProfile();
    if (profile) navigate("/dashboard");
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 animate-pulse-glow">
          <Dumbbell className="w-10 h-10 text-primary" />
        </div>
        <h1 className="font-display text-5xl font-bold mb-3">
          Shape<span className="text-gradient">AI</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xs mb-2">
          Treinos e dietas personalizadas com inteligência artificial
        </p>
        <div className="flex items-center gap-2 text-sm text-primary/80 mb-12">
          <Zap className="w-4 h-4" />
          <span>Resultados reais, planos inteligentes</span>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-10 safe-bottom">
        <button
          onClick={() => navigate("/onboarding")}
          className="w-full py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg flex items-center justify-center gap-2 btn-glow animate-pulse-glow"
        >
          Começar Agora
          <ChevronRight className="w-5 h-5" />
        </button>
        <p className="text-center text-xs text-muted-foreground mt-4">
          Gratuito • Sem cartão de crédito
        </p>
      </div>
    </div>
  );
};

export default Index;
