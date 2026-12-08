import * as React from 'react';
import {
  Avatar, AvatarGroup, AvatarLabelGroup, Badge, Button, ButtonGroup, ButtonUtility, Checkbox, Dropdown,
  FeaturedIcon, Input, Logo, ProgressBar, ProgressCircle, RadioGroup, Select, Slider, Tag, Toggle, Tooltip,
  type BadgeColor,
} from '@tourba/design-system';
import {
  ArrowUp, ArrowDown, Bell01, Download01, Droplets01, Edit01, Eye, LayersThree01, MarkerPin01, Moon01, Plus,
  SearchLg, Sun, Thermometer01, Trash01, Users01,
} from '@untitledui/icons';

type Parcel = {
  id: string; farmer: string; village: string; crop: string; cropColor: BadgeColor; ha: number;
  irrigation: number; status: 'Suivie' | 'À visiter' | 'Alerte';
};

const parcels: Parcel[] = [
  { id: 'P-1042', farmer: 'Fatima Zahra Alaoui', village: 'Ouled Teima', crop: 'Agrumes', cropColor: 'orange', ha: 12.4, irrigation: 82, status: 'Suivie' },
  { id: 'P-1038', farmer: 'Youssef Benali', village: 'Taroudant', crop: 'Olivier', cropColor: 'success', ha: 8.1, irrigation: 64, status: 'Suivie' },
  { id: 'P-1031', farmer: 'Khadija Amrani', village: 'Aït Melloul', crop: 'Maraîchage', cropColor: 'brand', ha: 3.6, irrigation: 41, status: 'À visiter' },
  { id: 'P-1027', farmer: 'Hassan El Idrissi', village: 'Biougra', crop: 'Arganier', cropColor: 'warning', ha: 21.0, irrigation: 18, status: 'Alerte' },
  { id: 'P-1019', farmer: 'Salma Ouazzani', village: 'Chtouka', crop: 'Céréales', cropColor: 'gray-blue', ha: 15.2, irrigation: 57, status: 'Suivie' },
];

const statusColor = { 'Suivie': 'success', 'À visiter': 'warning', 'Alerte': 'error' } as const;

function Kpi({ icon, label, value, delta, up }: { icon: typeof Users01; label: string; value: string; delta: string; up: boolean }) {
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-secondary bg-primary p-5 shadow-xs">
      <FeaturedIcon icon={icon} type="modern" color="gray" size="md" />
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-tertiary">{label}</span>
        <div className="flex items-end justify-between gap-4">
          <span className="text-display-sm font-semibold text-primary tabular-nums">{value}</span>
          <Badge type="modern" size="sm" color={up ? 'success' : 'error'} iconLeading={up ? ArrowUp : ArrowDown}>{delta}</Badge>
        </div>
      </div>
    </div>
  );
}

export function App() {
  const [dark, setDark] = React.useState(false);
  const [period, setPeriod] = React.useState('30d');
  const [coop, setCoop] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState('');
  const [cropFilter, setCropFilter] = React.useState<Record<string, boolean>>({ Agrumes: true, Olivier: true });
  const [area, setArea] = React.useState<[number, number]>([2, 20]);

  React.useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);

  const rows = parcels.filter((p) => (p.farmer + p.village + p.id).toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-secondary_subtle">
      <header className="border-b border-secondary bg-primary">
        <div className="mx-auto flex h-18 max-w-container items-center gap-8 px-8">
          <Logo height={32} />
          <nav aria-label="Principal" className="flex items-center gap-1">
            {['Tableau de bord', 'Parcelles', 'Agriculteurs', 'Rapports'].map((l) => (
              <a key={l} href="#" aria-current={l === 'Parcelles' ? 'page' : undefined}
                className="rounded-md px-3 py-2 text-md font-semibold text-secondary transition-colors hover:bg-primary_hover hover:text-secondary_hover aria-[current=page]:bg-active aria-[current=page]:text-secondary_hover focus-visible:focus-ring">
                {l}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <ButtonUtility hierarchy="tertiary" icon={dark ? Sun : Moon01} label={dark ? 'Thème clair' : 'Thème sombre'} onClick={() => setDark((d) => !d)} />
            <ButtonUtility hierarchy="tertiary" icon={Bell01} label="Notifications" />
            <Avatar size="md" name="Abdelilah Hadda" status="online" className="ml-3" />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-container flex-col gap-8 px-8 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-display-xs font-semibold text-primary">Parcelles</h1>
            <p className="text-md text-tertiary">Suivez l'irrigation et les visites terrain des parcelles de la coopérative.</p>
          </div>
          <div className="flex gap-3">
            <Button hierarchy="secondary" iconLeading={Download01}>Exporter</Button>
            <Button iconLeading={Plus}>Ajouter une parcelle</Button>
          </div>
        </div>

        <section aria-label="Indicateurs" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Kpi icon={LayersThree01} label="Parcelles suivies" value="248" delta="12%" up />
          <Kpi icon={MarkerPin01} label="Surface totale" value="1 932 ha" delta="4%" up />
          <Kpi icon={Droplets01} label="Irrigation moyenne" value="61 %" delta="3%" up={false} />
          <Kpi icon={Users01} label="Agriculteurs actifs" value="186" delta="8%" up />
        </section>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
          <section aria-labelledby="t-parcels" className="overflow-hidden rounded-xl border border-secondary bg-primary shadow-xs">
            <div className="flex flex-col gap-4 border-b border-secondary px-6 py-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h2 id="t-parcels" className="text-lg font-semibold text-primary">Toutes les parcelles</h2>
                  <Badge size="sm" color="brand">{rows.length} parcelles</Badge>
                </div>
                <ButtonGroup aria-label="Période" value={period} onChange={setPeriod} size="sm"
                  items={[{ value: '7d', label: '7 jours' }, { value: '30d', label: '30 jours' }, { value: '12m', label: '12 mois' }]} />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Input hideLabel label="Rechercher" placeholder="Rechercher un agriculteur, un village…" icon={SearchLg}
                  size="sm" value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-64 flex-1" />
                <Select hideLabel label="Coopérative" placeholder="Toutes les coopératives" size="sm" className="w-60"
                  value={coop} onChange={setCoop}
                  options={[
                    { value: 'souss', label: 'Coopérative Souss', supportingText: '112 parcelles' },
                    { value: 'chtouka', label: 'Coopérative Chtouka', supportingText: '79 parcelles' },
                    { value: 'haouz', label: 'Coopérative Haouz', supportingText: '57 parcelles' },
                  ]} />
              </div>
              <div className="flex flex-wrap gap-2">
                {['Agrumes', 'Olivier', 'Maraîchage', 'Arganier', 'Céréales'].map((c) => (
                  <Tag key={c} size="sm" checked={!!cropFilter[c]} onCheckedChange={(v) => setCropFilter((f) => ({ ...f, [c]: v }))}>{c}</Tag>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="border-b border-secondary bg-secondary">
                  <tr className="text-xs font-semibold text-quaternary">
                    <th scope="col" className="px-6 py-3 font-semibold">Agriculteur</th>
                    <th scope="col" className="px-6 py-3 font-semibold">Culture</th>
                    <th scope="col" className="px-6 py-3 text-right font-semibold">Surface</th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      <span className="inline-flex items-center gap-1">Irrigation <Tooltip title="Part des besoins en eau couverts sur la période"><span tabIndex={0} className="inline-flex rounded-xs text-fg-quaternary focus-visible:focus-ring" aria-label="À propos de l'irrigation"><Thermometer01 className="size-4" aria-hidden="true" /></span></Tooltip></span>
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">Statut</th>
                    <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary">
                  {rows.map((p) => (
                    <tr key={p.id} className="transition-colors hover:bg-primary_hover">
                      <td className="px-6 py-4">
                        <AvatarLabelGroup size="md" name={p.farmer} subtitle={`${p.id} · ${p.village}`} />
                      </td>
                      <td className="px-6 py-4"><Badge size="sm" color={p.cropColor}>{p.crop}</Badge></td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-tertiary tabular-nums">{p.ha.toLocaleString('fr-FR')} ha</td>
                      <td className="w-48 px-6 py-4"><ProgressBar value={p.irrigation} aria-label={`Irrigation ${p.farmer}`} /></td>
                      <td className="px-6 py-4"><Badge type="pill" size="sm" dot color={statusColor[p.status]}>{p.status}</Badge></td>
                      <td className="px-4 py-4 text-right">
                        <Dropdown trigger="icon" aria-label={`Actions pour ${p.id}`} align="end"
                          items={[
                            { label: 'Voir la parcelle', icon: Eye },
                            { label: 'Modifier', icon: Edit01, shortcut: '⌘E' },
                            'divider',
                            { label: 'Supprimer', icon: Trash01, destructive: true },
                          ]} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {rows.length === 0 && <p className="px-6 py-10 text-center text-sm text-tertiary">Aucune parcelle ne correspond à « {query} ».</p>}
            </div>
          </section>

          <aside className="flex flex-col gap-6">
            <section aria-labelledby="t-season" className="flex flex-col items-center gap-4 rounded-xl border border-secondary bg-primary p-6 shadow-xs">
              <div className="flex w-full items-center justify-between">
                <h2 id="t-season" className="text-lg font-semibold text-primary">Saison 2026</h2>
                <AvatarGroup size="xs" max={3} people={[{ name: 'Fatima Zahra Alaoui' }, { name: 'Youssef Benali' }, { name: 'Khadija Amrani' }, { name: 'Hassan El Idrissi' }, { name: 'Salma Ouazzani' }]} />
              </div>
              <ProgressCircle value={68} size="xs" shape="half" label="Visites réalisées" />
              <p className="text-center text-sm text-tertiary">169 visites sur 248 prévues. Prochaine tournée lundi à Biougra.</p>
            </section>

            <section aria-labelledby="t-new" className="flex flex-col gap-5 rounded-xl border border-secondary bg-primary p-6 shadow-xs">
              <div className="flex flex-col gap-1">
                <h2 id="t-new" className="text-lg font-semibold text-primary">Filtrer par profil</h2>
                <p className="text-sm text-tertiary">Affinez la liste avant l'export.</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-secondary">Surface (ha)</span>
                <Slider aria-label="Surface" min={0} max={30} value={area} onChange={setArea} label="bottom" formatValue={(v) => `${v} ha`} />
              </div>
              <RadioGroup label="Irrigation" variant="card" defaultValue="drip" size="sm"
                items={[
                  { value: 'drip', label: 'Goutte-à-goutte', hint: '62 % des parcelles', icon: Droplets01 },
                  { value: 'flood', label: 'Gravitaire', hint: '28 % des parcelles', icon: LayersThree01 },
                ]} />
              <Checkbox label="Inclure les parcelles en jachère" hint="Elles n'entrent pas dans le taux d'irrigation." />
              <Toggle label="Alertes uniquement" />
              <div className="flex gap-3 pt-1">
                <Button hierarchy="secondary" fullWidth>Réinitialiser</Button>
                <Button hierarchy="secondary" fullWidth>Appliquer</Button>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
