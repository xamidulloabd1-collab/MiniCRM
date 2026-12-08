import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Users, Target, Kanban, ShoppingCart, CheckSquare, BarChart3, ArrowRight, Check } from 'lucide-react';

export default function LandingPage() {
  const t = useTranslations('landing');

  const features = [
    { icon: Users, key: 'customers' },
    { icon: Target, key: 'leads' },
    { icon: Kanban, key: 'pipeline' },
    { icon: ShoppingCart, key: 'orders' },
    { icon: CheckSquare, key: 'tasks' },
    { icon: BarChart3, key: 'analytics' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl text-primary">MiniCRM</Link>
          <nav className="flex items-center gap-4">
            <Link href="/pricing" className="text-sm hover:text-primary">{t('pricing')}</Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90"
            >
              {t('getStarted')}
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          {t('heroTitle')}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          {t('heroDescription')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90"
          >
            {t('getStarted')}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 border rounded-lg font-medium hover:bg-accent"
          >
            {t('viewDemo')}
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">{t('featuresTitle')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.key} className="p-6 rounded-xl border bg-card hover:shadow-md transition-shadow">
              <f.icon className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold mb-2">{t(`features.${f.key}.title`)}</h3>
              <p className="text-sm text-muted-foreground">{t(`features.${f.key}.description`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © 2026 MiniCRM. {t('footer')}
      </footer>
    </div>
  );
}
