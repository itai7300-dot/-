import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";
import SubmissionForm from "@/components/SubmissionForm";
import CostumeGallery from "@/components/CostumeGallery";
import { fetchSubmissions } from "@/lib/supabase-helpers";

const Index = () => {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchSubmissions();
      setSubmissions(data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="relative bg-gradient-to-bl from-primary/90 via-accent/80 to-secondary/90 text-primary-foreground py-16 px-4">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIzIiBmaWxsPSJ3aGl0ZSIvPjwvc3ZnPg==')]" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            🎭 גלריית תחפושות פורים 🎭
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
            שתפו את התחפושות שלכם עם כל הקהילה!
          </p>
        </div>
        <Link to="/admin" className="absolute top-4 left-4 z-20">
          <Button variant="ghost" size="icon" className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10">
            <ShieldCheck className="h-5 w-5" />
          </Button>
        </Link>
      </header>

      <main className="container mx-auto px-4 py-10 space-y-12">
        {/* Form Section */}
        <section className="max-w-xl mx-auto">
          <SubmissionForm onSuccess={load} />
        </section>

        {/* Gallery Section */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-8">🎨 הגלריה שלנו</h2>
          <CostumeGallery submissions={submissions} loading={loading} />
        </section>
      </main>

      <footer className="text-center py-6 text-sm text-muted-foreground border-t">
        פורים שמח! 🎉
      </footer>
    </div>
  );
};

export default Index;
