import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import logoBlue from 'deva-design/assets/deva-logo.png';
import logoWhite from 'deva-design/assets/deva-logo-white.png';
import {
  AppShell,
  BellIcon,
  BrandLockup,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ColorModeSwitch,
  DownloadIcon,
  EditIcon,
  FilterIcon,
  IconButton,
  MobileNav,
  NavTabs,
  PlusIcon,
  PrintIcon,
  SearchIcon,
  SegmentedControl,
  SideNav,
  Tabs,
  TopBar,
  TopBarButton,
  UserBadge,
  UserIcon,
  type NavEntry,
  type NavItem,
  type RenderLink,
} from '../../src/ui';

const logos = { blue: logoBlue, white: logoWhite };

const meta = {
  title: 'Componentes/Navegación',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'El marco de las aplicaciones de la familia DEVA, sin router: la app dice cuál es el activo (`activeId`) y, si quiere, cómo se dibuja un link (`renderLink`). `AppShell` arma la pantalla; `TopBar` es la barra azul; `SideNav` reemplaza al `Sidebar` de DEVA (react-pro-sidebar) y al de Nexus; `MobileNav` es el mismo menú en el celular; `NavTabs` es la segunda barra del portal; `UserBadge` dice quién está usando la computadora. Las pestañas verticales de Configuraciones son `Tabs` con `variant="boxed"`.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** En el catálogo los links no llevan a ningún lado. */
const stay: RenderLink = (_, props) => (
  <a
    {...props}
    onClick={(event) => {
      event.preventDefault();
      props.onClick?.(event);
    }}
  />
);

const hideable = [{ id: 'ocultar', label: 'Ocultar del menú', onSelect: () => undefined }];

const DEVA_MENU: NavEntry[] = [
  { id: 'ordenes', label: 'Órdenes', href: '/ordenes', icon: <CheckCircleIcon />, menu: hideable },
  { id: 'pacientes', label: 'Pacientes', href: '/pacientes', icon: <UserIcon />, menu: hideable },
  { id: 'nueva', label: 'Nueva orden', href: '/nueva', icon: <PlusIcon />, menu: hideable },
  {
    id: 'externos',
    label: 'Pedidos externos',
    href: '/externos',
    icon: <DownloadIcon />,
    badge: 3,
    badgeLabel: '3 pedidos por resolver',
    menu: hideable,
  },
  'separator',
  {
    id: 'resultados',
    label: 'Resultados',
    icon: <EditIcon />,
    items: [
      { id: 'cargar', label: 'Cargar resultados', href: '/cargar', icon: <EditIcon />, menu: hideable },
      { id: 'imprimir', label: 'Imprimir resultados', href: '/imprimir', icon: <PrintIcon />, menu: hideable },
    ],
  },
  {
    id: 'planillas',
    label: 'Planillas de Trabajo',
    icon: <FilterIcon />,
    items: [{ id: 'armar', label: 'Armar planillas', href: '/planillas', icon: <FilterIcon /> }],
  },
  'separator',
  { id: 'facturacion', label: 'Facturación', href: '/facturacion', icon: <SearchIcon />, menu: hideable },
  { id: 'caja', label: 'Caja del día', href: '/caja', icon: <CalendarIcon /> },
  {
    id: 'personal',
    label: 'Personal',
    href: '/personal',
    icon: <UserIcon />,
    badge: 120,
    badgeLabel: '120 pedidos pendientes',
  },
  { id: 'turnos', label: 'Turnos', href: '/turnos', icon: <ClockIcon /> },
  { id: 'comunicados', label: 'Comunicados', href: '/comunicados' },
];

const USER_MENU = [
  { id: 'perfil', label: 'Mi perfil', onSelect: () => undefined },
  { id: 'salir', label: 'Cerrar sesión', onSelect: () => undefined },
];

function AreaHeader({ collapsed }: { collapsed: boolean }) {
  const [area, setArea] = useState('operativo');
  if (collapsed) {
    return (
      <div className="flex justify-center py-1">
        <IconButton label="Cambiar a Gestión" icon={<FilterIcon />} tooltipPlacement="right" />
      </div>
    );
  }
  return (
    <div className="px-3 py-2">
      <SegmentedControl
        label="Área del menú"
        fullWidth
        options={[
          { value: 'operativo', label: 'Operativo' },
          { value: 'gestion', label: 'Gestión' },
        ]}
        value={area}
        onChange={setArea}
      />
    </div>
  );
}

const contentCards = (
  <div className="flex flex-col gap-3">
    <h1 className="text-xl font-semibold">Órdenes del día</h1>
    {['Ana Ejemplo', 'Bruno Muestra', 'Carla Prueba', 'Darío Ficticio'].map((name, index) => (
      <div key={name} className="flex justify-between gap-4 rounded-deva border border-deva-line bg-deva-surface p-4">
        <span className="min-w-0 truncate">
          {index + 101}. {name}
        </span>
        <span className="shrink-0 text-sm text-deva-ink-soft">Hemograma, glucemia</span>
      </div>
    ))}
  </div>
);

function DevaShell({ pinned: initialPinned = false }: { pinned?: boolean }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(initialPinned);
  const [active, setActive] = useState('ordenes');
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [hidden, setHidden] = useState<string[]>([]);
  const entries = DEVA_MENU.flatMap((entry): NavEntry[] => {
    if (entry === 'separator' || 'items' in entry) return [entry];
    if (hidden.includes(entry.id)) return [];
    const onSelect = () => setHidden((last) => [...last, entry.id]);
    return [{ ...entry, menu: entry.menu && [{ id: 'ocultar', label: 'Ocultar del menú', onSelect }] }];
  });
  const pick: RenderLink = (item, props) => (
    <a
      {...props}
      onClick={(event) => {
        event.preventDefault();
        setActive(item.id);
        props.onClick?.(event);
      }}
    />
  );
  return (
    <AppShell
      topBar={
        <TopBar
          height={60}
          onMenuClick={() => setOpen(true)}
          brand={<BrandLockup tone="white" logos={logos} logoClassName="h-8 w-auto max-sm:h-6" />}
          actions={
            <>
              <span className="min-w-0 max-md:hidden">
                <UserBadge name="Ana Ejemplo" role="Bioquímica" menu={USER_MENU} />
              </span>
              <span className="md:hidden">
                <UserBadge name="Ana Ejemplo" role="Bioquímica" menu={USER_MENU} compact />
              </span>
              <IconButton label="Comunicados" icon={<BellIcon />} tone="inherit" />
              <ColorModeSwitch mode={mode} onChange={setMode} hideLabel />
              <span className="max-sm:hidden">
                <TopBarButton>Cerrar sesión</TopBarButton>
              </span>
            </>
          }
        />
      }
      sideNav={
        <SideNav
          label="Menú principal"
          entries={entries}
          activeId={active}
          renderLink={pick}
          header={(state) => <AreaHeader {...state} />}
          footer={({ collapsed }) => (
            <p className="border-t border-deva-line py-2 text-center text-xs whitespace-nowrap text-deva-ink-soft">
              {collapsed ? '1.5.0' : 'DEVA 1.5.0'}
            </p>
          )}
          pinned={pinned}
          onPinnedChange={setPinned}
          pinnedPushes={false}
        />
      }
      mobileNav={
        <MobileNav
          open={open}
          onClose={() => setOpen(false)}
          entries={entries}
          activeId={active}
          renderLink={pick}
          footer={<p className="text-xs text-deva-ink-soft">DEVA 1.5.0</p>}
        />
      }
    >
      {contentCards}
      {Array.from({ length: 12 }, (_, index) => (
        <p key={index} className="mt-3 rounded-deva border border-deva-line bg-deva-surface p-4 text-sm">
          Orden anterior {index + 1}
        </p>
      ))}
    </AppShell>
  );
}

/** DEVA de escritorio: el menú angosto que se despliega al pasar el mouse o al entrar con Tab. */
export const MarcoDeva: Story = { render: () => <DevaShell /> };

/** Fijado: queda abierto y, como en DEVA, flota por encima del contenido (`pinnedPushes` para que empuje). */
export const MarcoDevaFijado: Story = { render: () => <DevaShell pinned /> };

const NEXUS_MENU: NavEntry[] = [
  { id: 'panel', label: 'Dashboard', href: '/', icon: <FilterIcon /> },
  { id: 'laboratorios', label: 'Laboratorios', href: '/laboratorios', icon: <SearchIcon /> },
  { id: 'redes', label: 'Redes de laboratorios', href: '/redes', icon: <DownloadIcon /> },
  { id: 'licencias', label: 'Licencias', href: '/licencias', icon: <CheckCircleIcon /> },
  { id: 'comunicados', label: 'Comunicados', href: '/comunicados', icon: <BellIcon />, badge: 2 },
];

const account = (
  <div className="border-b border-deva-line px-4 py-3 leading-tight">
    <p className="truncate text-sm font-semibold">Distribuidora de Ejemplo</p>
    <p className="text-xs text-deva-ink-soft">Administrador</p>
  </div>
);
const profile = (
  <div className="border-t border-deva-line p-3">
    <UserBadge name="Bruno Muestra" role="Administrador" tone="surface" onClick={() => undefined} />
  </div>
);

function NexusShell() {
  const [open, setOpen] = useState(false);
  return (
    <AppShell
      scroll="page"
      topBar={
        <TopBar
          onMenuClick={() => setOpen(true)}
          brand={<BrandLockup tone="white" logos={logos} product="Nexus" logoClassName="h-7 w-auto" />}
          actions={<TopBarButton>Salir</TopBarButton>}
        />
      }
      sideNav={
        <SideNav
          label="Menú principal"
          mode="fixed"
          entries={NEXUS_MENU}
          activeId="laboratorios"
          renderLink={stay}
          header={account}
          footer={profile}
        />
      }
      mobileNav={
        <MobileNav
          open={open}
          onClose={() => setOpen(false)}
          entries={NEXUS_MENU}
          activeId="laboratorios"
          renderLink={stay}
          header={account}
          footer={profile}
        />
      }
      maxWidth={960}
      contentPadding={24}
    >
      {contentCards}
    </AppShell>
  );
}

/** Nexus: menú siempre abierto y la página que scrollea. */
export const MarcoNexus: Story = { render: () => <NexusShell /> };

const SECTIONS: NavItem[] = [
  { id: 'nuevo', label: 'Nuevo pedido', href: '/nuevo', icon: <PlusIcon /> },
  { id: 'rondas', label: 'Rondas', href: '/rondas', icon: <ClockIcon />, badge: 4, badgeLabel: '4 rondas pendientes' },
  { id: 'historial', label: 'Historial', href: '/historial', icon: <SearchIcon /> },
  { id: 'resultados', label: 'Resultados', href: '/resultados', icon: <PrintIcon /> },
  { id: 'pacientes', label: 'Pacientes', href: '/pacientes', icon: <UserIcon /> },
];

/** El portal de pedidos: barra azul, segunda barra con las secciones y la bandeja a la derecha. */
export const MarcoPortal: Story = {
  render: () => (
    <AppShell
      scroll="page"
      topBar={
        <TopBar
          brand={<BrandLockup tone="white" logos={logos} product="Pedidos" logoClassName="h-7 w-auto" />}
          actions={<TopBarButton>Cerrar sesión</TopBarButton>}
        />
      }
      secondaryBar={
        <div className="flex items-center gap-2 border-b border-deva-line bg-deva-surface px-2 sm:px-6">
          <NavTabs
            label="Secciones"
            items={SECTIONS}
            activeId="rondas"
            renderLink={stay}
            collapseLabels="mobile"
            className="flex-1"
          />
          <UserBadge name="Carla Prueba" role="Clínica médica" tone="surface" compact />
        </div>
      }
      aside={
        <div className="w-72 border-l border-deva-line bg-deva-surface-2 p-4 text-sm max-xl:hidden">
          <h2 className="font-semibold">Rondas enviadas</h2>
          <p className="mt-2 text-deva-ink-soft">Ronda de las 8: 4 pedidos pendientes.</p>
        </div>
      }
      footer={<p className="border-t border-deva-line p-3 text-center text-xs text-deva-ink-soft">DEVA Pedidos</p>}
    >
      {contentCards}
    </AppShell>
  ),
};

function Box({ title, children, width = 'w-[290px]' }: { title: string; children: ReactNode; width?: string }) {
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="text-sm font-semibold">{title}</figcaption>
      <div className={`h-[560px] overflow-hidden rounded-deva border border-deva-line bg-deva-bg ${width}`}>
        {children}
      </div>
    </figure>
  );
}

/** Angosto, desplegado y fijado, lado a lado. */
export const MenuAngostoDesplegadoYFijado: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6 p-4">
      <Box title="Angosto" width="w-[90px]">
        <SideNav label="Menú angosto" mode="collapsed" entries={DEVA_MENU} activeId="cargar" renderLink={stay} />
      </Box>
      <Box title="Desplegado (270 px)">
        <SideNav
          label="Menú desplegado"
          mode="fixed"
          width={270}
          entries={DEVA_MENU}
          activeId="cargar"
          renderLink={stay}
        />
      </Box>
      <Box title="Fijado">
        <SideNav
          label="Menú fijado"
          pinned
          pinnedPushes
          entries={DEVA_MENU}
          activeId="personal"
          renderLink={stay}
          header={(state) => <AreaHeader {...state} />}
        />
      </Box>
    </div>
  ),
};

function OpenGroup() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    ref.current?.querySelector<HTMLButtonElement>('[data-nav-id="resultados"]')?.click();
  }, []);
  return (
    <div className="h-[560px]">
      <SideNav
        ref={ref}
        label="Menú angosto"
        mode="collapsed"
        entries={DEVA_MENU}
        activeId="imprimir"
        renderLink={stay}
      />
    </div>
  );
}

/** Angosto, un grupo abre sus ítems en una ventanita a la derecha. */
export const GrupoAbiertoEnAngosto: Story = { render: () => <OpenGroup /> };

/** El menú del celular, abierto. */
export const MenuDelCelular: Story = {
  render: () => (
    <div className="h-[600px]">
      <MobileNav
        open
        onClose={() => undefined}
        entries={DEVA_MENU}
        activeId="cargar"
        renderLink={stay}
        header={account}
        footer={profile}
      />
    </div>
  ),
};

/** Quién está logueado: en la barra, sobre superficie, con menú, compacto y con un nombre largo. */
export const Sesion: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-wrap items-center gap-3 rounded-deva bg-deva-bar p-4">
        <UserBadge name="Ana Ejemplo" role="Bioquímica" />
        <UserBadge name="Ana Ejemplo" role="Bioquímica" menu={USER_MENU} />
        <UserBadge name="Ana Ejemplo" role="Bioquímica" compact menu={USER_MENU} />
        <UserBadge name="María de los Ángeles Ejemplo Fernández de la Muestra" role="Administrativa" />
        <TopBarButton>Cerrar sesión</TopBarButton>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <UserBadge name="Bruno Muestra" role="Administrador" tone="surface" />
        <UserBadge name="Bruno Muestra" tone="surface" menu={USER_MENU} />
        <UserBadge name="Bruno Muestra" tone="surface" compact onClick={() => undefined} />
      </div>
    </div>
  ),
};

function Settings() {
  const [value, setValue] = useState('laboratorio');
  return (
    <div className="flex flex-wrap items-start gap-10 p-4">
      <Tabs
        label="Configuraciones"
        orientation="vertical"
        variant="boxed"
        value={value}
        onChange={setValue}
        tabs={[
          { id: 'laboratorio', label: 'Laboratorio', icon: <UserIcon /> },
          { id: 'impresion', label: 'Impresión', icon: <PrintIcon /> },
          { id: 'avisos', label: 'Avisos y comunicaciones', icon: <BellIcon />, badge: 3 },
          { id: 'turnos', label: 'Turnos', icon: <ClockIcon />, disabled: true },
        ]}
        renderPanel={(tab) => <p className="text-sm">Contenido de {tab.label}</p>}
      />
      <NavTabs label="Facturación" orientation="vertical" items={SECTIONS} activeId="rondas" renderLink={stay} />
      <NavTabs
        label="Secciones subrayadas"
        variant="underline"
        items={SECTIONS}
        activeId="historial"
        renderLink={stay}
      />
    </div>
  );
}

/** Las pestañas de Configuraciones y Facturación de DEVA (`Tabs` y `NavTabs` con recuadro) y la variante subrayada. */
export const PestanasDeSeccion: Story = { render: () => <Settings /> };
