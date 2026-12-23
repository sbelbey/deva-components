// Primitivos: piezas chicas, sin conocer ninguna pantalla.
export { Alert } from './primitives/Alert';
export type { AlertProps } from './primitives/Alert';
export { Button, buttonClasses } from './primitives/Button';
export type { ButtonProps, ButtonSize, ButtonStyleOptions, ButtonTone, ButtonVariant } from './primitives/Button';
export { IconButton } from './primitives/IconButton';
export type { IconButtonProps } from './primitives/IconButton';
export { Tooltip } from './primitives/Tooltip';
export type { TooltipProps } from './primitives/Tooltip';
export { ColorModeSwitch } from './primitives/ColorModeSwitch';
export type { ColorMode, ColorModeSwitchProps } from './primitives/ColorModeSwitch';
export {
  ArrowLeftIcon,
  BellIcon,
  CalendarIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ClockIcon,
  CloseIcon,
  DownloadIcon,
  EditIcon,
  ErrorIcon,
  EyeIcon,
  FilterIcon,
  FirstPageIcon,
  InfoIcon,
  LastPageIcon,
  LockIcon,
  MinusIcon,
  MoreIcon,
  PlusIcon,
  PrintIcon,
  RefreshIcon,
  SearchIcon,
  TrashIcon,
  UploadIcon,
  UserIcon,
  WarnIcon,
} from './primitives/icons';
export { FileDropzone } from './primitives/FileDropzone';
export type { FileDropzoneProps } from './primitives/FileDropzone';
export { SearchField } from './primitives/SearchField';
export type { SearchFieldProps } from './primitives/SearchField';
export { SegmentedControl } from './primitives/SegmentedControl';
export type { SegmentedControlProps, SegmentedOption } from './primitives/SegmentedControl';
export { FieldGroup } from './primitives/FieldGroup';
export type { FieldGroupProps } from './primitives/FieldGroup';
export { RadioGroup } from './primitives/RadioGroup';
export type { RadioGroupProps, RadioOption } from './primitives/RadioGroup';
export { ToggleButton } from './primitives/ToggleButton';
export type { ToggleButtonProps } from './primitives/ToggleButton';
export { ToggleGroup } from './primitives/ToggleGroup';
export type { ToggleGroupProps, ToggleOption } from './primitives/ToggleGroup';
export { NumberField } from './primitives/NumberField';
export type { NumberFieldProps } from './primitives/NumberField';
export { MoneyField } from './primitives/MoneyField';
export type { MoneyFieldProps } from './primitives/MoneyField';
export { formatLocaleNumber, parseLocaleNumber } from './primitives/number';
export type { FormatLocaleNumberOptions } from './primitives/number';
export type { FieldSize } from './primitives/floatingLabel';
export { StatusDot } from './primitives/StatusDot';
export type { StatusDotProps } from './primitives/StatusDot';
export { PasswordInput } from './primitives/PasswordInput';
export type { PasswordInputProps } from './primitives/PasswordInput';
export { Spinner } from './primitives/Spinner';
export type { SpinnerProps } from './primitives/Spinner';
export { TextField } from './primitives/TextField';
export type { TextFieldProps } from './primitives/TextField';
export { Tip } from './primitives/Tip';
export type { TipProps } from './primitives/Tip';

// Componentes: se arman con primitivos y resuelven una pieza de pantalla.
export { AuthLayout } from './components/AuthLayout';
export type { AuthLayoutProps } from './components/AuthLayout';
export { BrandLockup } from './components/BrandLockup';
export type { BrandLockupProps } from './components/BrandLockup';
export { Cell, DataTable } from './components/DataTable';
export type {
  DataTableColumn,
  DataTableDensity,
  DataTablePagination,
  DataTableProps,
  DataTableSelection,
  DataTableSort,
  DataTableTone,
} from './components/DataTable';
export { RowActions } from './components/RowActions';
export type { RowActionsProps } from './components/RowActions';
export { EditableCell } from './components/EditableCell';
export type { EditableCellProps } from './components/EditableCell';
export { FilterToolbar } from './components/FilterToolbar';
export type { FilterToolbarProps } from './components/FilterToolbar';
export { ListPage } from './components/ListPage';
export type { ListPageProps } from './components/ListPage';
export { LoginForm } from './components/LoginForm';
export type { LoginCredentials, LoginFormProps } from './components/LoginForm';
export { PasswordField } from './components/PasswordField';
export type { PasswordFieldProps } from './components/PasswordField';

// Autocompletes: uno por tipo de dato, con el mismo comportamiento que en DEVA.
export { Combobox } from './autocomplete/Combobox';
export type { ComboboxFieldProps, ComboboxProps, ComboboxSearch } from './autocomplete/Combobox';
export { useComboboxText } from './autocomplete/useComboboxText';
export type { InputChangeReason } from './autocomplete/useComboboxText';
export { BiochemistAutocomplete } from './autocomplete/BiochemistAutocomplete';
export type { BiochemistAutocompleteProps } from './autocomplete/BiochemistAutocomplete';
export { DiagnosisAutocomplete } from './autocomplete/DiagnosisAutocomplete';
export type { DiagnosisAutocompleteProps } from './autocomplete/DiagnosisAutocomplete';
export { DoctorAutocomplete } from './autocomplete/DoctorAutocomplete';
export type { DoctorAutocompleteProps } from './autocomplete/DoctorAutocomplete';
export { InsuranceAutocomplete } from './autocomplete/InsuranceAutocomplete';
export type { InsuranceAutocompleteProps } from './autocomplete/InsuranceAutocomplete';
export { PatientDniAutocomplete } from './autocomplete/PatientDniAutocomplete';
export type { PatientDniAutocompleteProps } from './autocomplete/PatientDniAutocomplete';
export { StudyAutocomplete } from './autocomplete/StudyAutocomplete';
export type { StudyAutocompleteProps, StudyEnterTools } from './autocomplete/StudyAutocomplete';
export { WorksheetAutocomplete } from './autocomplete/WorksheetAutocomplete';
export type { WorksheetAutocompleteProps, WorksheetEnterTools } from './autocomplete/WorksheetAutocomplete';

// Fecha: campo por partes + calendario, como el de DEVA.
export { DatePicker } from './datepicker/DatePicker';
export type { DatePickerProps } from './datepicker/DatePicker';
export { Calendar } from './datepicker/Calendar';
export type { CalendarProps, Holiday } from './datepicker/Calendar';
export { dateError, dateRangeError } from './datepicker/dateUtils';
export type { DateLimits, Ymd } from './datepicker/dateUtils';
export { DateRangeField } from './datepicker/DateRangeField';
export type { DateRangeFieldProps, DateRangeValue } from './datepicker/DateRangeField';
export type { RangePreset } from './datepicker/RangeGroup';

// Hora y mes: se escriben por partes, como la fecha.
export { TimeField } from './datepicker/TimeField';
export type { TimeFieldProps } from './datepicker/TimeField';
export { TimeRangeField } from './datepicker/TimeRangeField';
export type { TimeRangeFieldProps, TimeRangeValue } from './datepicker/TimeRangeField';
export { timeError, timeRangeInfo } from './datepicker/timeUtils';
export type { TimeLimits } from './datepicker/timeUtils';
export { MonthField } from './datepicker/MonthField';
export type { MonthFieldProps } from './datepicker/MonthField';
export { MonthRangeField } from './datepicker/MonthRangeField';
export type { MonthRangeFieldProps, MonthRangeValue } from './datepicker/MonthRangeField';
export { monthError, monthRangeError } from './datepicker/monthUtils';
export type { MonthLimits } from './datepicker/monthUtils';

// Autocompletes múltiples (varios valores, con chips).
export {
  InsuranceMultiAutocomplete,
  StudyMultiAutocomplete,
  WorksheetMultiAutocomplete,
} from './autocomplete/MultiAutocompletes';
export { MultiCombobox } from './autocomplete/MultiCombobox';
export type { MultiComboboxProps } from './autocomplete/MultiCombobox';
export type {
  InsuranceMultiAutocompleteProps,
  StudyMultiAutocompleteProps,
  WorksheetMultiAutocompleteProps,
} from './autocomplete/MultiAutocompletes';

// Diálogos.
export { Dialog } from './components/Dialog';
export type { DialogCloseReason, DialogProps } from './components/Dialog';
export { ConfirmDialog } from './components/ConfirmDialog';
export type { ConfirmDialogProps } from './components/ConfirmDialog';
export { Sheet } from './components/Sheet';
export type { SheetCloseReason, SheetProps } from './components/Sheet';

// Avisos.
export { ToastProvider, useToast } from './components/Toast';
export type { ToastApi, ToastOptions, ToastPlacement, ToastProviderProps, ToastTone } from './components/Toast';

// Controles de formulario.
export { Checkbox } from './primitives/Checkbox';
export type { CheckboxProps } from './primitives/Checkbox';
export { Switch } from './primitives/Switch';
export type { SwitchProps } from './primitives/Switch';
export { Textarea } from './primitives/Textarea';
export type { TextareaProps } from './primitives/Textarea';

// Presentación: etiquetas, tarjetas, vacíos y carga.
export { Badge } from './primitives/Badge';
export type { BadgeProps, BadgeTone } from './primitives/Badge';
export { Card, CardContent, CardFooter, CardHeader } from './primitives/Card';
export type { CardHeaderProps, CardProps } from './primitives/Card';
export { Skeleton, SkeletonGroup, SkeletonText } from './primitives/Skeleton';
export type { SkeletonGroupProps, SkeletonProps, SkeletonTextProps } from './primitives/Skeleton';
export { EmptyState } from './components/EmptyState';
export type { EmptyStateProps } from './components/EmptyState';

// Selección, pestañas, menús y paginación.
export { Select } from './components/Select';
export type { SelectOption, SelectProps } from './components/Select';
export { TabPanel, Tabs } from './components/Tabs';
export type { TabItem, TabsProps } from './components/Tabs';
export { Menu } from './components/Menu';
export type { MenuEntry, MenuItem, MenuLabel, MenuProps, MenuTriggerProps } from './components/Menu';
export { ContextMenu } from './components/ContextMenu';
export type { ContextMenuProps } from './components/ContextMenu';
export { Pagination } from './components/Pagination';
export type { PaginationProps } from './components/Pagination';

// Separadores, avance, cuentas, personas, teclas y carga.
export { Divider } from './primitives/Divider';
export type { DividerProps } from './primitives/Divider';
export { ProgressBar } from './primitives/ProgressBar';
export type { ProgressBarProps } from './primitives/ProgressBar';
export { CounterBadge } from './primitives/CounterBadge';
export type { CounterBadgeProps } from './primitives/CounterBadge';
export { Avatar } from './primitives/Avatar';
export type { AvatarProps } from './primitives/Avatar';
export { Kbd } from './primitives/Kbd';
export type { KbdProps } from './primitives/Kbd';
export { DevaLoader } from './primitives/DevaLoader';
export type { DevaLoaderProps } from './primitives/DevaLoader';
export { LoadingOverlay } from './primitives/LoadingOverlay';
export type { LoadingOverlayProps } from './primitives/LoadingOverlay';

// Ventanita anclada a un botón.
export { Popover, usePopover } from './primitives/Popover';
export type { PopoverCloseReason, PopoverProps } from './primitives/Popover';

// Botón partido, indicadores, configuración, listas, plegables, pasos y aviso general.
export { SplitButton } from './components/SplitButton';
export type { SplitButtonOption, SplitButtonProps } from './components/SplitButton';
export { StatCard } from './components/StatCard';
export type { StatCardProps } from './components/StatCard';
export { StatGrid } from './components/StatGrid';
export type { StatGridProps } from './components/StatGrid';
export { Variation } from './components/Variation';
export type { VariationProps } from './components/Variation';
export { SettingsCard } from './components/SettingsCard';
export type { SettingsCardProps } from './components/SettingsCard';
export { List } from './components/List';
export type { ListProps } from './components/List';
export { ListItem } from './components/ListItem';
export type { ListItemProps } from './components/ListItem';
export { ListGroup } from './components/ListGroup';
export type { ListGroupProps } from './components/ListGroup';
export { Accordion } from './components/Accordion';
export type { AccordionProps } from './components/Accordion';
export { AccordionGroup } from './components/AccordionGroup';
export { Stepper } from './components/Stepper';
export type { StepperProps, StepperStep } from './components/Stepper';
export { Banner } from './components/Banner';
export type { BannerProps } from './components/Banner';

// Kit de listados: cabecera, superficies, barra de consulta, error y ficha lateral.
export { PageHeader } from './components/PageHeader';
export type { PageHeaderBackLink, PageHeaderProps } from './components/PageHeader';
export { Section } from './components/Section';
export type { SectionProps } from './components/Section';
export { FilterBar } from './components/FilterBar';
export type { FilterBarProps } from './components/FilterBar';
export { ErrorState } from './components/ErrorState';
export type { ErrorStateProps } from './components/ErrorState';
export { DetailDrawer } from './components/DetailDrawer';
export type { DetailDrawerProps } from './components/DetailDrawer';
export { DetailHeader } from './components/DetailHeader';
export type { DetailHeaderProps } from './components/DetailHeader';
export { DetailSection } from './components/DetailSection';
export type { DetailSectionProps } from './components/DetailSection';
export { DetailList } from './components/DetailList';
export type { DetailItem, DetailListProps } from './components/DetailList';

// Navegación y marco de la aplicación (sin router).
export type { NavEntry, NavGroup, NavItem, NavLinkProps, RenderLink } from './components/navigation/navItems';
export { SideNav } from './components/navigation/SideNav';
export type { NavSlot, SideNavProps } from './components/navigation/SideNav';
export { MobileNav } from './components/navigation/MobileNav';
export type { MobileNavProps } from './components/navigation/MobileNav';
export { NavTabs } from './components/navigation/NavTabs';
export type { NavTabsProps } from './components/navigation/NavTabs';
export { TopBar, TopBarButton } from './components/navigation/TopBar';
export type { TopBarButtonProps, TopBarProps } from './components/navigation/TopBar';
export { UserBadge, userLabel } from './components/navigation/UserBadge';
export type { UserBadgeProps } from './components/navigation/UserBadge';
export { AppShell } from './components/navigation/AppShell';
export type { AppShellProps } from './components/navigation/AppShell';
export { MenuIcon } from './primitives/icons';

// Paleta de categorías y calendario de eventos.
export {
  CATEGORY_BORDER,
  CATEGORY_SOFT,
  CATEGORY_SOLID,
  CATEGORY_TONES,
  chartColor,
  chartVars,
} from './charts/palette';
export type { CategoryTone } from './charts/palette';
export { EventCalendar } from './components/EventCalendar';
export type { EventCalendarProps } from './components/EventCalendar';
export type { CalendarView, RenderEventInfo } from './components/calendar/CalendarDay';
export { EventList } from './components/EventList';
export type { EventListProps } from './components/EventList';
export { eventsOnDay } from './components/calendar/calendarEvents';
export type { CalendarCategory, CalendarEvent } from './components/calendar/calendarEvents';

// Gráficos sin recharts (los de líneas y barras van en `deva-components/charts`).
export { ChartCard } from './components/ChartCard';
export type { ChartCardProps, ChartSeries, ChartTable } from './components/ChartCard';
export { BarList } from './components/BarList';
export type { BarListItem, BarListProps } from './components/BarList';
