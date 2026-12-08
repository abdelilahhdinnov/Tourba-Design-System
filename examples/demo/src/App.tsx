import * as React from 'react';
import {
  Alert, AvatarGroup, AvatarLabelGroup, Badge, Button, ButtonGroup, ButtonUtility, Card, Checkbox, Dropdown, Input,
  Logo, Modal, ProgressBar, ProgressCircle, RadioGroup, Select, Sidebar, Slider, Stat, Table, Tabs, Tag, Toggle,
  type BadgeColor, type TableColumn,
} from '@tourba/design-system';
import {
  AlertCircle, Bell01, Calendar, Download01, Droplets01, Edit01, Eye, HomeLine, LayersThree01, LifeBuoy01,
  MarkerPin01, PieChart03, Plus, SearchLg, Settings01, Trash01, Users01,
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
  { id: 'P-1019', farmer: 'Salma Ouazzani', village: 'Chtouka', crop: 'Céréales', cropColor: 'blue', ha: 15.2, irrigation: 57, status: 'Suivie' },
];

const statusColor = { 'Suivie': 'success', 'À visiter': 'warning', 'Alerte': 'error' } as const;

export function App() {
  const [page, setPage] = React.useState('parcels');
  const [view, setView] = React.useState('all');
  const [period, setPeriod] = React.useState('30d');
  const [coop, setCoop] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState('');
  const [cropFilter, setCropFilter] = React.useState<Record<string, boolean>>({ Agrumes: true, Olivier: true });
  const [area, setArea] = React.useState<[number, number]>([2, 20]);
  const [alert, setAlert] = React.useState(true);
  const [toDelete, setToDelete] = React.useState<Parcel | null>(null);

  const rows = parcels
    .filter((p) => view === 'all' || (view === 'alerts' ? p.status === 'Alerte' : p.status === 'À visiter'))
    .filter((p) => (p.farmer + p.village + p.id).toLowerCase().includes(query.toLowerCase()));

  const columns: TableColumn<Parcel>[] = [
    { key: 'farmer', header: 'Agriculteur', sortable: true, render: (p) => <AvatarLabelGroup size="md" name={p.farmer} subtitle={`${p.id} · ${p.village}`} /> },
    { key: 'crop', header: 'Culture', render: (p) => <Badge size="sm" color={p.cropColor}>{p.crop}</Badge> },
    { key: 'ha', header: 'Surface', align: 'right', sortable: true, render: (p) => <span className="whitespace-nowrap">{p.ha.toLocaleString('fr-FR')} ha</span> },
    { key: 'irrigation', header: 'Irrigation', sortable: true, width: 200, render: (p) => <ProgressBar value={p.irrigation} aria-label={`Irrigation ${p.farmer}`} /> },
    { key: 'status', header: 'Statut', render: (p) => <Badge size="sm" dot color={statusColor[p.status]}>{p.status}</Badge> },
    {
      key: 'actions', header: <span className="sr-only">Actions</span>, width: 64, align: 'right',
      render: (p) => (
        <Dropdown trigger="icon" aria-label={`Actions pour ${p.id}`} align="end"
          items={[
            { label: 'Voir la parcelle', icon: Eye },
            { label: 'Modifier', icon: Edit01, shortcut: '⌘E' },
            'divider',
            { label: 'Supprimer', icon: Trash01, destructive: true, onSelect: () => setToDelete(p) },
          ]} />
      ),
    },
  ];

  return (
    <div className="flex h-screen bg-secondary">
      <Sidebar
        activeId={page} onSelect={setPage} label="Principal"
        header={<Logo height={32} />}
        footer={<AvatarLabelGroup size="md" name="Salma Ait Ouali" subtitle="Coopérative Souss" />}
        sections={[
          { items: [
            { id: 'home', label: 'Tableau de bord', icon: HomeLine },
            { id: 'parcels', label: 'Parcelles', icon: LayersThree01, badge: 248 },
            { id: 'farmers', label: 'Agriculteurs', icon: Users01 },
            { id: 'visits', label: 'Visites terrain', icon: Calendar, dot: true },
            { id: 'reports', label: 'Rapports', icon: PieChart03 },
          ] },
          { title: 'Support', items: [
            { id: 'help', label: "Centre d'aide", icon: LifeBuoy01 },
            { id: 'settings', label: 'Paramètres', icon: Settings01 },
          ] },
        ]}
      />

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-container flex-col gap-8 px-8 py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-display-xs font-semibold text-primary">Parcelles</h1>
              <p className="text-md text-tertiary">Suivez l'irrigation et les visites terrain des parcelles de la coopérative.</p>
            </div>
            <div className="flex items-center gap-3">
              <ButtonUtility hierarchy="secondary" icon={Bell01} label="Notifications" />
              <Button hierarchy="secondary" iconLeading={Download01}>Exporter</Button>
              <Button iconLeading={Plus}>Ajouter une parcelle</Button>
            </div>
          </div>

          {alert && (
            <Alert tone="warning" title="1 parcelle sous 20 % d'irrigation" onDismiss={() => setAlert(false)}
              actions={<Button hierarchy="link-color" size="sm" onClick={() => setView('alerts')}>Voir la parcelle</Button>}>
              Planifiez une visite à Biougra avant vendredi.
            </Alert>
          )}

          <section aria-label="Indicateurs" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card><Stat icon={LayersThree01} label="Parcelles suivies" value="248" delta="12 %" trend="up" caption="vs mois dernier" /></Card>
            <Card><Stat icon={MarkerPin01} label="Surface totale" value="1 932 ha" delta="4 %" trend="up" caption="vs mois dernier" /></Card>
            <Card><Stat icon={Droplets01} label="Irrigation moyenne" value="61 %" delta="3 %" trend="down" caption="vs plan" /></Card>
            <Card><Stat icon={AlertCircle} label="Alertes ouvertes" value="7" delta="2" trend="up" invert caption="cette semaine" /></Card>
          </section>

          <div className="grid grid-cols-1 gap-6 2xl:grid-cols-[1fr_360px]">
            <div className="flex min-w-0 flex-col gap-4">
              <Tabs aria-label="Vue" value={view} onChange={setView}
                items={[{ id: 'all', label: 'Toutes' }, { id: 'visit', label: 'À visiter', badge: 1 }, { id: 'alerts', label: 'Alertes', badge: 1 }]} />
              <Table
                title="Parcelles" badge={<Badge size="sm" color="brand">{rows.length} parcelles</Badge>}
                actions={<ButtonGroup aria-label="Période" value={period} onChange={setPeriod} size="sm"
                  items={[{ value: '7d', label: '7 jours' }, { value: '30d', label: '30 jours' }, { value: '12m', label: '12 mois' }]} />}
                toolbar={<>
                  <Input hideLabel label="Rechercher" placeholder="Rechercher un agriculteur, un village…" icon={SearchLg}
                    size="sm" value={query} onChange={(e) => setQuery(e.target.value)} className="min-w-64 flex-1" />
                  <Select hideLabel label="Coopérative" placeholder="Toutes les coopératives" size="sm" className="w-60"
                    value={coop} onChange={setCoop}
                    options={[
                      { value: 'souss', label: 'Coopérative Souss', supportingText: '112 parcelles' },
                      { value: 'chtouka', label: 'Coopérative Chtouka', supportingText: '79 parcelles' },
                      { value: 'haouz', label: 'Coopérative Haouz', supportingText: '57 parcelles' },
                    ]} />
                  <div className="flex w-full flex-wrap gap-2">
                    {['Agrumes', 'Olivier', 'Maraîchage', 'Arganier', 'Céréales'].map((c) => (
                      <Tag key={c} size="sm" checked={!!cropFilter[c]} onCheckedChange={(v) => setCropFilter((f) => ({ ...f, [c]: v }))}>{c}</Tag>
                    ))}
                  </div>
                </>}
                columns={columns} rows={rows} rowKey={(p) => p.id}
                empty={`Aucune parcelle ne correspond à « ${query} ».`}
                footer={<><span>Page 1 sur 50</span><div className="flex gap-3"><Button hierarchy="secondary" size="sm" disabled>Précédent</Button><Button hierarchy="secondary" size="sm">Suivant</Button></div></>}
              />
            </div>

            <aside className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-1 2xl:content-start">
              <Card title="Saison 2026" actions={<AvatarGroup size="xs" max={3} people={[{ name: 'Fatima Zahra Alaoui' }, { name: 'Youssef Benali' }, { name: 'Khadija Amrani' }, { name: 'Hassan El Idrissi' }, { name: 'Salma Ouazzani' }]} />}>
                <div className="flex flex-col items-center gap-4">
                  <ProgressCircle value={68} size="xs" shape="half" label="Visites réalisées" />
                  <p className="text-center text-sm text-tertiary">169 visites sur 248 prévues. Prochaine tournée lundi à Biougra.</p>
                </div>
              </Card>

              <Card title="Filtrer par profil" description="Affinez la liste avant l'export."
                footer={<><Button hierarchy="secondary">Réinitialiser</Button><Button hierarchy="secondary">Appliquer</Button></>}>
                <div className="flex flex-col gap-6">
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
                </div>
              </Card>
            </aside>
          </div>
        </div>
      </main>

      <Modal open={!!toDelete} onClose={() => setToDelete(null)} size="sm" icon={AlertCircle} iconColor="error"
        title={`Supprimer la parcelle ${toDelete?.id ?? ''} ?`}
        description="Ses visites et son historique d'irrigation seront supprimés. Cette action est définitive."
        footer={<><Button hierarchy="secondary" onClick={() => setToDelete(null)}>Annuler</Button><Button destructive onClick={() => setToDelete(null)}>Supprimer</Button></>} />
    </div>
  );
}
