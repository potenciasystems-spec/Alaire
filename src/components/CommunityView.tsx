import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  MapPin,
  Phone,
  ShoppingBag,
  Utensils,
} from 'lucide-react';
import { CommunityCategory, CommunityDirectoryItem } from '../types/content';

interface CommunityViewProps {
  items: CommunityDirectoryItem[];
  onAddBusiness: (item: Omit<CommunityDirectoryItem, 'id'>) => void;
}

const CATEGORY_CARDS: {
  category: CommunityCategory;
  description: string;
  icon: typeof Utensils;
  accentText: string;
  accentBg: string;
  borderHover: string;
}[] = [
  {
    category: 'Restaurantes',
    description: 'Los mejores lugares para comer en la región',
    icon: Utensils,
    accentText: 'text-light-tertiary dark:text-wave-magenta',
    accentBg: 'bg-light-tertiary/10 dark:bg-wave-magenta/15',
    borderHover: 'hover:border-light-tertiary dark:hover:border-wave-magenta',
  },
  {
    category: 'Comercios',
    description: 'Tiendas y servicios locales',
    icon: ShoppingBag,
    accentText: 'text-light-secondary dark:text-wave-blue',
    accentBg: 'bg-light-secondary/10 dark:bg-wave-blue/15',
    borderHover: 'hover:border-light-secondary dark:hover:border-wave-blue',
  },
  {
    category: 'Servicios',
    description: 'Profesionistas y empresas',
    icon: Briefcase,
    accentText: 'text-cyan-700 dark:text-wave-cyan',
    accentBg: 'bg-cyan-500/10 dark:bg-wave-cyan/15',
    borderHover: 'hover:border-cyan-600 dark:hover:border-wave-cyan',
  },
  {
    category: 'Eventos',
    description: 'Actividades y entretenimiento',
    icon: CalendarCheck,
    accentText: 'text-amber-700 dark:text-wave-amber',
    accentBg: 'bg-amber-500/10 dark:bg-wave-amber/15',
    borderHover: 'hover:border-amber-500 dark:hover:border-wave-amber',
  },
];

export function CommunityView({ items, onAddBusiness }: CommunityViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | CommunityCategory>('Todos');
  const [selectedCity, setSelectedCity] = useState('Todas');

  const [name, setName] = useState('');
  const [category, setCategory] = useState<CommunityCategory>('Restaurantes');
  const [zone, setZone] = useState('');
  const [city, setCity] = useState('Coatzacoalcos');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const countsByCategory = useMemo(() => {
    const counts: Record<CommunityCategory, number> = {
      Restaurantes: 0,
      Comercios: 0,
      Servicios: 0,
      Eventos: 0,
    };
    items.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const catOk = selectedCategory === 'Todos' || item.category === selectedCategory;
      const cityOk = selectedCity === 'Todas' || item.city === selectedCity;
      return catOk && cityOk;
    });
  }, [items, selectedCategory, selectedCity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || zone.trim().length < 2 || description.trim().length < 5) {
      setFeedback({
        type: 'error',
        text: 'Completa el nombre, zona y una breve descripción.',
      });
      return;
    }

    onAddBusiness({
      name: name.trim(),
      category,
      zone: zone.trim(),
      city,
      description: description.trim(),
      contact: contact.trim() || undefined,
      featured: false,
    });

    setName('');
    setZone('');
    setDescription('');
    setContact('');
    setSelectedCategory(category);
    setFeedback({
      type: 'success',
      text: 'Negocio o evento agregado al Directorio Local de Al Aire.',
    });
  };

  return (
    <div className="flex flex-col gap-10 pop-in-card">
      {/* Header matching attached HTML */}
      <section className="text-center flex flex-col items-center gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-light-secondary dark:text-wave-cyan">
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span>Comunidad Al Aire</span>
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-extrabold text-light-primary dark:text-white text-balance">
          Directorio Local
        </h1>
        <p className="text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl">
          Encuentra los mejores negocios y servicios de la región
        </p>
      </section>

      {/* 4 Category Cards (from attached HTML) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORY_CARDS.map((card) => {
          const Icon = card.icon;
          const isSelected = selectedCategory === card.category;
          const count = countsByCategory[card.category] || 0;

          return (
            <button
              key={card.category}
              type="button"
              onClick={() =>
                setSelectedCategory(isSelected ? 'Todos' : card.category)
              }
              className={`text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-2xl p-6 border transition-all duration-300 group hover:-translate-y-1 ${
                isSelected
                  ? 'border-light-primary dark:border-wave-cyan ring-1 ring-light-primary/20 dark:ring-wave-cyan/40'
                  : `border-light-outline-variant dark:border-dark-outline-variant ${card.borderHover}`
              }`}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${card.accentBg}`}
              >
                <Icon className={`w-6 h-6 ${card.accentText}`} aria-hidden="true" />
              </div>
              <h2 className="font-headline text-lg font-bold text-light-on-surface dark:text-white mb-1.5">
                {card.category}
              </h2>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-4">
                {card.description}
              </p>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="font-mono tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {count} {card.category === 'Eventos' ? 'eventos' : 'negocios'}
                </span>
                <ArrowRight
                  className={`w-4 h-4 ${card.accentText} group-hover:translate-x-1 transition-transform`}
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </section>

      {/* Filtered Directory List */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-wrap items-center gap-2">
            {(['Todos', 'Restaurantes', 'Comercios', 'Servicios', 'Eventos'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-light-primary dark:bg-wave-blue text-white'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['Todas', 'Coatzacoalcos', 'Minatitlán', 'Acayucan'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCity(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedCity === c
                    ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex flex-col justify-between gap-3 hover:border-light-secondary dark:hover:border-wave-cyan transition-colors"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-light-secondary dark:text-wave-cyan">
                    {item.category}
                  </span>
                  <span className="font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.city}
                  </span>
                </div>
                <h3 className="font-headline text-lg font-bold text-light-on-surface dark:text-white">
                  {item.name}
                </h3>
                <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-wrap items-center justify-between gap-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-light-tertiary dark:text-wave-magenta" aria-hidden="true" />
                  <span>{item.zone}</span>
                </span>
                {item.contact && (
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold text-light-on-surface dark:text-dark-on-surface">
                    <Phone className="w-3 h-3" aria-hidden="true" />
                    <span>{item.contact}</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Register Local Business / Event Form */}
      <section className="bg-brand-cream dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 flex flex-col gap-2">
          <h2 className="font-headline text-2xl font-bold text-light-primary dark:text-white text-balance">
            ¿Tienes un negocio o evento en la región?
          </h2>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Regístralo en el Directorio Local de Comunidad para que miles de personas en la plataforma te encuentren fácilmente.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre del negocio o evento"
            className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-secondary focus:outline-none"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CommunityCategory)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-secondary focus:outline-none"
          >
            <option value="Restaurantes">Restaurantes</option>
            <option value="Comercios">Comercios</option>
            <option value="Servicios">Servicios</option>
            <option value="Eventos">Eventos</option>
          </select>
          <input
            type="text"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            placeholder="Zona o colonia (ej. Centro)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-secondary focus:outline-none"
          />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-secondary focus:outline-none"
          >
            <option value="Coatzacoalcos">Coatzacoalcos</option>
            <option value="Minatitlán">Minatitlán</option>
            <option value="Acayucan">Acayucan</option>
          </select>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="WhatsApp o teléfono (opcional)"
            className="sm:col-span-2 w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-secondary focus:outline-none"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descripción breve de lo que ofreces"
            className="sm:col-span-2 w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-secondary focus:outline-none"
          />
          <div className="sm:col-span-2 flex flex-col gap-2">
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-light-primary dark:bg-wave-blue text-white text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              Registrar en el directorio
            </button>
            {feedback && (
              <p
                role="status"
                className={`text-xs font-semibold ${
                  feedback.type === 'error'
                    ? 'text-light-error dark:text-red-400'
                    : 'text-light-secondary dark:text-wave-cyan'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
