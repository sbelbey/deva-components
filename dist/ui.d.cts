import * as react from 'react';
import { HTMLAttributes, ReactNode, ButtonHTMLAttributes, ReactElement, SVGProps, InputHTMLAttributes, FieldsetHTMLAttributes, ForwardRefExoticComponent, RefAttributes, Ref, FocusEvent, KeyboardEvent, TextareaHTMLAttributes, MouseEvent, LiHTMLAttributes, AnchorHTMLAttributes, FormEvent } from 'react';
import { a as SearchOption, B as BiochemistLike, e as DiagnosisLike, D as DoctorLike, I as InsuranceLike, P as PatientLike, g as DniScanResult, c as StudyLike, d as StudyProfileLike, E as ExactStudyMatch, W as WorksheetLike } from './number-CfGcn1Gp.cjs';
export { F as FormatLocaleNumberOptions, A as formatLocaleNumber, a8 as parseLocaleNumber } from './number-CfGcn1Gp.cjs';
import { D as DataTableProps } from './ChartCard-BxxYhpaW.cjs';
export { b as ChartCard, C as ChartCardProps, a as ChartSeries, c as ChartTable, d as DataTableColumn, e as DataTableDensity, f as DataTablePagination, g as DataTableSelection, h as DataTableSort, i as DataTableTone } from './ChartCard-BxxYhpaW.cjs';

interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    tone?: 'error' | 'warn' | 'ok' | 'info';
    variant?: 'soft' | 'outline' | 'solid';
    /** Título en negrita arriba del texto. */
    title?: ReactNode;
    children: ReactNode;
    /** Botón o link a la derecha; en angosto baja debajo del texto. */
    action?: ReactNode;
    /** Muestra la cruz para cerrar. */
    onClose?: () => void;
    closeLabel?: string;
    /** Reemplaza el ícono del tono; `false` lo saca. */
    icon?: ReactNode | false;
    /** Sin esquinas redondas (de lado a lado). */
    square?: boolean;
    /** Más bajo. */
    dense?: boolean;
}
/** Mensaje en bloque. Los errores se anuncian solos a lectores de pantalla (`role="alert"`). */
declare function Alert({ tone, variant, title, children, action, onClose, closeLabel, icon, square, dense, role, className, ...props }: AlertProps): react.JSX.Element;

type ButtonVariant = 'solid' | 'outline' | 'quiet';
type ButtonTone = 'default' | 'action' | 'neutral' | 'danger' | 'warn' | 'inherit';
type ButtonSize = 'sm' | 'md' | 'lg';
interface ButtonStyleOptions {
    /** `solid`: acción principal. `outline`: con borde. `quiet`: sin fondo. */
    variant?: ButtonVariant;
    /** `default` es acción en `solid` y `outline`, y neutro en `quiet`. `inherit`: sobre un fondo de color. */
    tone?: ButtonTone;
    /** Alto: 36, 44 o 48 px. */
    size?: ButtonSize;
    /** Ocupa todo el ancho del contenedor. */
    fullWidth?: boolean;
    /** Para ubicarlo (margen, ancho), no para pisar estilos. */
    className?: string;
}
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleOptions {
    /** Muestra el spinner encima del texto (sin cambiar de ancho) y bloquea el botón. */
    loading?: boolean;
    /** Texto del spinner para lectores de pantalla. */
    loadingLabel?: string;
    /** Ícono decorativo antes del texto. */
    startIcon?: ReactNode;
    /** Ícono decorativo después del texto. */
    endIcon?: ReactNode;
}
/** Las clases de `Button`, para usarlas en un link del router de cada app. */
declare function buttonClasses({ variant, tone, size, fullWidth, className, }?: ButtonStyleOptions): string;
/** Botón de la familia DEVA. Por defecto es `type="button"`: el envío se pide con `type="submit"`. */
declare const Button: react.ForwardRefExoticComponent<ButtonProps & react.RefAttributes<HTMLButtonElement>>;

type FloatingSide = 'top' | 'bottom' | 'left' | 'right';
type FloatingAlign = 'start' | 'center' | 'end';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label' | 'aria-pressed'> {
    /** Nombre accesible del botón (y texto del globito). */
    label: string;
    icon: ReactNode;
    /** 32, 40 o 48 px. */
    size?: 'sm' | 'md' | 'lg';
    /** `inherit`: sobre un fondo de color (la barra azul, un aviso). */
    tone?: 'neutral' | 'action' | 'danger' | 'inherit';
    variant?: ButtonVariant;
    /** Globito: `true` muestra `label`, un texto muestra ese texto y `false` lo apaga. */
    tooltip?: boolean | string;
    tooltipPlacement?: FloatingSide;
    /** Botón de dos estados (`aria-pressed`). */
    pressed?: boolean;
    /** Spinner en lugar del ícono, y bloqueado. */
    loading?: boolean;
    /** Ubica el botón (margen, posición): va en el contenedor del globito. */
    className?: string;
}
/** Botón redondo de un solo ícono. `label` es obligatorio: sin él no tendría nombre. */
declare const IconButton: react.ForwardRefExoticComponent<IconButtonProps & react.RefAttributes<HTMLButtonElement>>;

interface TooltipProps {
    /** Texto del globito. Sin `content` no aparece nada. */
    content?: ReactNode;
    /** Un solo elemento, que reciba el foco. */
    children: ReactElement;
    placement?: FloatingSide;
    /** Espera del mouse antes de mostrarlo, en ms. */
    delay?: number;
    /** El texto ya es el nombre del botón: no se repite como descripción y el globito no tapa el mouse. */
    decorative?: boolean;
    /** Forzarlo abierto o cerrado. */
    open?: boolean;
    /** Del contenedor. */
    className?: string;
}
/**
 * Globito de ayuda sobre un botón u otro control. No aparece con el dedo: nada imprescindible va acá. (Para un texto
 * con ayuda que también ande en el celular está `Tip`.)
 */
declare function Tooltip({ content, children, placement, delay, decorative, open, className, }: TooltipProps): react.JSX.Element;

type ColorMode = 'light' | 'dark';
interface ColorModeSwitchProps {
    mode: ColorMode;
    /** Recibe el modo nuevo. Aplicarlo y guardarlo (navegador, cuenta) es de la app. */
    onChange: (next: ColorMode) => void;
    /** Texto de la etiqueta y del lector de pantalla. */
    label?: string;
    /** Deja la etiqueta sólo para lectores de pantalla (barra azul, pantallas chicas). */
    hideLabel?: boolean;
    disabled?: boolean;
    className?: string;
}
/** Switch sol/luna para alternar entre modo claro y oscuro. */
declare function ColorModeSwitch({ mode, onChange, label, hideLabel, disabled, className, }: ColorModeSwitchProps): react.JSX.Element;

type IconProps = SVGProps<SVGSVGElement>;
declare function FirstPageIcon(props: IconProps): react.JSX.Element;
declare function LastPageIcon(props: IconProps): react.JSX.Element;
declare function EyeIcon({ off, ...props }: IconProps & {
    off?: boolean;
}): react.JSX.Element;
declare function UserIcon(props: IconProps): react.JSX.Element;
declare function LockIcon(props: IconProps): react.JSX.Element;
declare function SearchIcon(props: IconProps): react.JSX.Element;
declare function CloseIcon(props: IconProps): react.JSX.Element;
declare function ChevronRightIcon(props: IconProps): react.JSX.Element;
declare function ChevronDownIcon(props: IconProps): react.JSX.Element;
declare function FilterIcon(props: IconProps): react.JSX.Element;
declare function UploadIcon(props: IconProps): react.JSX.Element;
declare function WarnIcon(props: IconProps): react.JSX.Element;
declare function InfoIcon(props: IconProps): react.JSX.Element;
declare function CheckCircleIcon(props: IconProps): react.JSX.Element;
declare function ErrorIcon(props: IconProps): react.JSX.Element;
declare function CheckIcon(props: IconProps): react.JSX.Element;
declare function PlusIcon(props: IconProps): react.JSX.Element;
declare function MinusIcon(props: IconProps): react.JSX.Element;
declare function EditIcon(props: IconProps): react.JSX.Element;
declare function TrashIcon(props: IconProps): react.JSX.Element;
declare function PrintIcon(props: IconProps): react.JSX.Element;
declare function MoreIcon(props: IconProps): react.JSX.Element;
declare function RefreshIcon(props: IconProps): react.JSX.Element;
declare function DownloadIcon(props: IconProps): react.JSX.Element;
declare function ArrowLeftIcon(props: IconProps): react.JSX.Element;
declare function ChevronLeftIcon(props: IconProps): react.JSX.Element;
declare function ChevronUpIcon(props: IconProps): react.JSX.Element;
declare function CalendarIcon(props: IconProps): react.JSX.Element;
declare function ClockIcon(props: IconProps): react.JSX.Element;
declare function BellIcon(props: IconProps): react.JSX.Element;
declare function MenuIcon(props: IconProps): react.JSX.Element;

interface FileDropzoneProps {
    /** Nombre para lectores de pantalla (el del input de archivo). */
    label: string;
    /** Tipo MIME aceptado, por ejemplo `application/pdf`. */
    accept: string;
    /** Extensión aceptada si el sistema no informa el tipo, por ejemplo `.pdf`. */
    extension?: string;
    /** Se llama con el archivo elegido o soltado. */
    onFile: (file: File) => void;
    /** Se llama si lo soltado no es del tipo aceptado. */
    onReject?: (message: string) => void;
    rejectMessage?: string;
    /** Leyendo el archivo: se ve el progreso y no se acepta otro. */
    busy?: boolean;
    title?: string;
    hint?: ReactNode;
    busyTitle?: string;
    className?: string;
}
/**
 * Zona para elegir o arrastrar un archivo. Toda la zona es un botón (clic,
 * Enter o Espacio abren el selector del sistema) y también acepta que se
 * suelte el archivo encima.
 */
declare function FileDropzone({ label, accept, extension, onFile, onReject, rejectMessage, busy, title, hint, busyTitle, className, }: FileDropzoneProps): react.JSX.Element;

interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> {
    value: string;
    onChange: (value: string) => void;
    /** Nombre para lectores de pantalla ("Buscar paciente"). */
    label: string;
    clearLabel?: string;
    /** Clases del contenedor (ancho, margen). */
    wrapperClassName?: string;
}
/** Buscador de las pantallas de lista: lupa, sin etiqueta flotante y con «borrar» cuando hay texto. */
declare const SearchField: react.ForwardRefExoticComponent<SearchFieldProps & react.RefAttributes<HTMLInputElement>>;

interface GroupMessageProps {
    /** Texto de ayuda debajo del grupo. */
    helperText?: ReactNode;
    /** Un texto lo muestra como error; `true` pone en error la ayuda. */
    error?: ReactNode;
}
interface FieldGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'role' | 'children'>, GroupMessageProps {
    /** Título del grupo. */
    label: string;
    /** El título queda sólo para lectores de pantalla. */
    hideLabel?: boolean;
    /** En fila; baja de renglón si no entra. */
    row?: boolean;
    required?: boolean;
    children: ReactNode;
}
/**
 * Varios controles bajo un mismo título (el `FormControl` + `FormLabel` de MUI de DEVA). Es un `<fieldset>`:
 * `disabled` apaga todo lo de adentro.
 */
declare function FieldGroup(props: FieldGroupProps): react.JSX.Element;

interface SegmentedOption<T extends string> {
    value: T;
    label: string;
    /** Ícono decorativo antes del texto. */
    icon?: ReactNode;
    disabled?: boolean;
}
interface SegmentedControlProps<T extends string> extends GroupMessageProps {
    /** Nombre del grupo para lectores de pantalla ("Estado"). */
    label: string;
    value: T;
    options: readonly SegmentedOption<T>[];
    onChange: (value: T) => void;
    disabled?: boolean;
    /** `sm`: 40 px (listas). `md`: 44 px (formularios). */
    size?: 'sm' | 'md';
    /** Ocupa el contenedor, con todas del mismo ancho. */
    fullWidth?: boolean;
    className?: string;
}
/**
 * Una opción entre pocas, siempre a la vista (en vez de un desplegable). La
 * elegida se levanta sobre el fondo; las demás quedan en gris.
 */
declare function SegmentedControl<T extends string>({ label, value, options, onChange, disabled, size, fullWidth, helperText, error, className, }: SegmentedControlProps<T>): react.JSX.Element;

interface RadioOption<T extends string> {
    value: T;
    label: string;
    /** Segunda línea que explica la opción. */
    description?: ReactNode;
    disabled?: boolean;
}
interface RadioGroupProps<T extends string> extends GroupMessageProps {
    label: string;
    /** El título queda sólo para lectores de pantalla. */
    hideLabel?: boolean;
    /** `null`: todavía no se eligió. */
    value: T | null;
    onChange: (value: T) => void;
    options: readonly RadioOption<T>[];
    orientation?: 'vertical' | 'horizontal';
    size?: 'sm' | 'md';
    /** `card`: cada opción en un recuadro que se toca entero. */
    variant?: 'plain' | 'card';
    disabled?: boolean;
    required?: boolean;
    /** Nombre del campo en formularios; si no viene se arma solo. */
    name?: string;
    /** Para ubicarlo (margen, ancho). */
    className?: string;
}
/** Una sola opción entre varias, todas a la vista. Son radios nativos: flechas, Espacio y Tab andan solos. */
declare function RadioGroup<T extends string>({ label, value, onChange, options, orientation, size, variant, disabled, required, name, ...group }: RadioGroupProps<T>): react.JSX.Element;

interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
    pressed: boolean;
    /** Se llama con el estado contrario. */
    onChange: (pressed: boolean) => void;
    /** Ícono decorativo; encendido lo reemplaza el tilde. */
    icon?: ReactNode;
    size?: 'sm' | 'md';
    fullWidth?: boolean;
}
/** Botón de dos estados: el «checkbox» grande de los formularios de DEVA y los filtros como «Con alertas». */
declare const ToggleButton: react.ForwardRefExoticComponent<ToggleButtonProps & react.RefAttributes<HTMLButtonElement>>;

interface ToggleOption<T extends string> {
    value: T;
    label: string;
    icon?: ReactNode;
    /** Marca que se ve siempre antes del texto (el tilde no la reemplaza): el color de una categoría. */
    adornment?: ReactNode;
    disabled?: boolean;
}
interface ToggleGroupProps<T extends string> extends GroupMessageProps {
    label: string;
    /** El título queda sólo para lectores de pantalla. */
    hideLabel?: boolean;
    value: readonly T[];
    /** Los elegidos, en el orden de las opciones. */
    onChange: (value: T[]) => void;
    options: readonly ToggleOption<T>[];
    /** Deja apagar todas. Por defecto la última encendida no se puede apagar. */
    allowEmpty?: boolean;
    size?: 'sm' | 'md';
    /** Todas del mismo ancho, ocupando el contenedor. */
    fullWidth?: boolean;
    disabled?: boolean;
    /** Para ubicarlo (margen, ancho). */
    className?: string;
}
/** Varias opciones a la vez, cada una un botón suelto (para que se note que no es excluyente). */
declare function ToggleGroup<T extends string>({ label, value, onChange, options, allowEmpty, size, fullWidth, ...group }: ToggleGroupProps<T>): react.JSX.Element;

/** `md`: 56 px. `sm`: 40 px (filtros y tablas). */
type FieldSize = 'md' | 'sm';

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /** Etiqueta flotante: vive dentro del borde y sube al enfocar o al tener valor. */
    label: string;
    /** Ícono a la izquierda (ya dimensionado, por ejemplo `<UserIcon />`). */
    startIcon?: ReactNode;
    /** Contenido a la derecha, dentro del borde (por ejemplo un botón). */
    endAdornment?: ReactNode;
    /** Texto de ayuda o error debajo del campo. */
    helperText?: ReactNode;
    /** El valor no es válido: borde rojo, y el texto de ayuda se anuncia como error. */
    error?: boolean;
    /** Nombre anterior de `helperText`; si vienen los dos manda `helperText`. */
    helper?: string;
    /** `warn`: aviso (Bloq Mayús). `error`: lo mismo que `error`. */
    helperTone?: 'default' | 'warn' | 'error';
    /** `md`: 56 px. `sm`: 40 px, también con la etiqueta a la vista. */
    size?: FieldSize;
    /** La etiqueta queda sólo para lectores de pantalla y el `placeholder` se ve. */
    hideLabel?: boolean;
    /** Clases del contenedor (ancho, margen). */
    wrapperClassName?: string;
    /** @deprecated Es `size="sm" hideLabel`. */
    compact?: boolean;
    /** Cuántos botones de ícono hay en `endAdornment` (da el lugar a la derecha). */
    endSize?: 1 | 2;
}
/**
 * Campo de texto con etiqueta flotante, como los "outlined" de MUI que usa el
 * login de DEVA. Acepta los atributos de un `<input>` y `ref`. Sin `placeholder`
 * mientras la etiqueta está a la vista: lo reemplaza ella.
 */
declare const TextField: ForwardRefExoticComponent<TextFieldProps & RefAttributes<HTMLInputElement>>;

interface NumberFieldProps extends Omit<TextFieldProps, 'value' | 'defaultValue' | 'onChange' | 'type' | 'inputMode' | 'min' | 'max' | 'step' | 'prefix' | 'endAdornment' | 'endSize'> {
    value: number | null;
    /** Se llama mientras se escribe, también con valores fuera de rango. Vacío o incompleto es `null`. */
    onChange: (value: number | null) => void;
    /** Máximo de decimales; `0` para enteros. */
    decimals?: number;
    /** Decimales que se muestran siempre al salir del campo (importes: 2). */
    minDecimals?: number;
    /** Fuera de rango se avisa al salir del campo. Con `min` de 0 o más no se puede escribir el menos. */
    min?: number;
    max?: number;
    /** Con `step`, las flechas arriba y abajo suman y restan. */
    step?: number;
    /** Texto fijo adentro del campo, antes del número (`$`). No es parte del valor. */
    prefix?: string;
    /** Texto fijo adentro del campo, después del número (`%`, `min`). */
    suffix?: string;
    /** `end`: a la derecha, para columnas de tablas. */
    align?: 'start' | 'end';
}
/**
 * Campo para un número, con coma decimal. Es de texto y no `type="number"`: ahí la rueda del mouse cambia el valor
 * sin querer. No deja escribir lo que no puede ser un número; al enfocar muestra «1500,5» seleccionado y al salir
 * «1.500,50».
 */
declare const NumberField: react.ForwardRefExoticComponent<NumberFieldProps & react.RefAttributes<HTMLInputElement>>;

interface MoneyFieldProps extends Omit<NumberFieldProps, 'label' | 'prefix' | 'decimals' | 'minDecimals'> {
    /** Por defecto «Importe». */
    label?: string;
}
/**
 * Importe en pesos: «$», dos decimales y desde 0. Cero es un valor (en DEVA, «sin coseguro»); vacío es `null`.
 * Para pagos, coseguro y valor de la UB.
 */
declare const MoneyField: react.ForwardRefExoticComponent<MoneyFieldProps & react.RefAttributes<HTMLInputElement>>;

interface StatusDotProps {
    tone?: 'ok' | 'warn' | 'danger' | 'muted';
    children: ReactNode;
    className?: string;
}
/** Estado en una palabra con un punto de color. El color acompaña al texto, nunca lo reemplaza. */
declare function StatusDot({ tone, children, className }: StatusDotProps): react.JSX.Element;

interface PasswordInputProps extends Omit<TextFieldProps, 'type' | 'endAdornment' | 'endSize' | 'label' | 'hideLabel' | 'compact'> {
    /** Sin etiqueta es el campo bajo de formularios densos: se nombra con `aria-label` o el `placeholder`. */
    label?: string;
    /** `true`: la etiqueta del campo queda sólo para lectores de pantalla. Un texto: nombre del ojo para ocultar. */
    hideLabel?: boolean | string;
    /** Nombre del ojo para mostrar. */
    showLabel?: string;
}
/**
 * Campo de contraseña con el ojo para mostrar u ocultar lo escrito. El botón no
 * envía el formulario, queda fuera del orden de tabulación y su etiqueta dice
 * lo que va a pasar al tocarlo.
 */
declare const PasswordInput: react.ForwardRefExoticComponent<PasswordInputProps & react.RefAttributes<HTMLInputElement>>;

interface SpinnerProps {
    /** Texto para lectores de pantalla ("Ingresando"). */
    label?: string;
    className?: string;
}
/**
 * Indicador de carga circular. Hereda el color del texto (`currentColor`) y mide 20 px, salvo que `className` traiga su
 * propio `size-*`.
 */
declare function Spinner({ label, className }: SpinnerProps): react.JSX.Element;

interface TipProps {
    /** Texto de ayuda. Sin `content` se muestran sólo los hijos. */
    content?: ReactNode;
    children: ReactNode;
    className?: string;
}
/**
 * Tooltip con texto de ayuda: aparece al pasar el mouse, al enfocar con teclado
 * y al tocar (en móvil no hay hover). Se cierra al salir, al perder el foco y
 * con Escape.
 */
declare function Tip({ content, children, className }: TipProps): react.JSX.Element;

interface AuthLayoutProps {
    /** Contenido del panel de marca (pantallas anchas): normalmente un `BrandLockup stacked tone="white"`. */
    brand: ReactNode;
    /** Marca chica que reemplaza al panel en pantallas angostas: un `BrandLockup tone="blue"`. */
    mobileBrand?: ReactNode;
    /** Frase bajo la marca en el panel (qué es el producto). */
    tagline?: string;
    /** Texto al pie del panel ("Versión 1.3.13", "Un producto de Certia"). */
    panelFooter?: string;
    /** Esquina superior derecha del formulario: el `ColorModeSwitch` de la app. */
    topRight?: ReactNode;
    title: string;
    subtitle?: string;
    /** Formulario más ancho (por ejemplo, el primer ingreso de DEVA con 10 campos). */
    wide?: boolean;
    children: ReactNode;
}
/**
 * Plantilla de toda pantalla sin sesión (login, primer ingreso, recuperar
 * contraseña): panel de marca con degradado a la izquierda y formulario a la
 * derecha. En pantallas angostas el panel desaparece y queda la marca chica
 * arriba del formulario. La plantilla no sabe de autenticación: cada app le
 * pasa su marca, su selector de modo y el contenido.
 */
declare function AuthLayout({ brand, mobileBrand, tagline, panelFooter, topRight, title, subtitle, wide, children, }: AuthLayoutProps): react.JSX.Element;

interface BrandLockupProps {
    /** Nombre del producto que va después del logo ("Pedidos", "Nexus"…). Sin nombre, queda sólo el logo (DEVA de escritorio). */
    product?: string;
    /** 'white' sobre la barra o fondos de color, 'blue' sobre fondos claros. */
    tone: 'white' | 'blue';
    /** Las dos versiones del logo oficial (se importan de `deva-design/assets`). */
    logos: {
        blue: string;
        white: string;
    };
    /** Descriptor debajo del logo, alineado a la derecha (panel grande del login). */
    stacked?: boolean;
    className?: string;
    /** Tamaño del logo, por ejemplo `h-7`. */
    logoClassName?: string;
    /** Tamaño del texto, por ejemplo `text-lg`. */
    textClassName?: string;
}
/**
 * Lockup de la familia DEVA: logo oficial | nombre del producto. Cada producto
 * es un módulo de DEVA, no una marca aparte: se distingue sólo por el nombre.
 */
declare function BrandLockup({ product, tone, logos, stacked, className, logoClassName, textClassName, }: BrandLockupProps): react.JSX.Element;

/** Celda de dos líneas: lo principal en negrita y el detalle debajo. */
declare function Cell({ primary, secondary }: {
    primary: ReactNode;
    secondary?: ReactNode;
}): react.JSX.Element;
/**
 * Tabla sobre una sola superficie con un borde fino: sin sombra ni cajas anidadas. Ordena, pagina, marca, abre filas y
 * muestra totales, carga y error. Reemplaza las grillas (`DataGrid`) y las tablas de MUI.
 */
declare function DataTable<T>(props: DataTableProps<T>): react.JSX.Element;

interface RowActionsProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * Flecha de «la fila se abre». `DataTable` con `onRowClick` ya la pone sola: es para las listas que no la traen.
     */
    chevron?: boolean;
}
/**
 * Los botones de una fila, alineados a la derecha. Ni los botones ni el hueco entre ellos abren la fila (un botón
 * apagado tampoco); la flecha sí.
 */
declare function RowActions({ chevron, children, className, ...rest }: RowActionsProps): react.JSX.Element;

interface EditableCellBase {
    /** Qué se está editando y de qué fila («Orden de impresión de Glucemia»). */
    label: string;
    disabled?: boolean;
    className?: string;
}
type EditableCellProps = EditableCellBase & ({
    type?: 'text';
    value: string | null | undefined;
    /** Si falla (rechaza o tira), la celda vuelve al valor anterior y muestra el motivo. */
    onSave: (value: string) => unknown;
    /** El motivo por el que no se puede guardar, o `null`. */
    validate?: (value: string) => string | null | undefined;
    decimals?: never;
} | {
    type: 'number';
    value: number | null | undefined;
    onSave: (value: number | null) => unknown;
    validate?: (value: number | null) => string | null | undefined;
    /** `0` para enteros. */
    decimals?: number;
});
/**
 * Celda que se edita en el lugar (el `processRowUpdate` de las grillas de DEVA). En reposo es un botón con subrayado
 * punteado: doble clic, Enter o empezar a escribir lo pasan a campo; un clic sólo lo enfoca. Enter y Tab guardan,
 * Escape descarta y salir del campo guarda.
 */
declare function EditableCell(props: EditableCellProps): react.JSX.Element;

interface FilterToolbarProps {
    /** El `SearchField` de la pantalla. */
    search?: ReactNode;
    /** La opción principal, siempre a la vista (`SegmentedControl`). */
    primaryFilter?: ReactNode;
    /** Botones de la barra («Buscar»), entre los filtros y «Filtros». */
    actions?: ReactNode;
    /** Filtros secundarios: quedan plegados detrás del botón «Filtros». */
    moreFilters?: ReactNode;
    /** Cuántos de los filtros plegados están en uso (se ve en el botón). */
    activeMoreFilters?: number;
    onClearMoreFilters?: () => void;
    /** Plegado controlado desde afuera (para recordar la preferencia). Sin esto arranca plegada. */
    moreFiltersOpen?: boolean;
    onMoreFiltersOpenChange?: (open: boolean) => void;
    filtersLabel?: string;
    clearLabel?: string;
    /** Clases del contenedor (margen, ancho). */
    className?: string;
}
/**
 * Barra de arriba de una lista: buscador, la opción principal a la vista y,
 * plegados, el resto de los filtros. Los plegados avisan con un número cuántos
 * están en uso, para que no haya un filtro activo que no se vea.
 */
declare function FilterToolbar({ search, primaryFilter, actions, moreFilters, activeMoreFilters, onClearMoreFilters, moreFiltersOpen, onMoreFiltersOpenChange, filtersLabel, clearLabel, className, }: FilterToolbarProps): react.JSX.Element;

interface ListPageProps {
    title: string;
    subtitle?: string;
    /** Acciones principales de la pantalla (arriba a la derecha). */
    actions?: ReactNode;
    children: ReactNode;
}
/**
 * Marco de las pantallas de lista: sin banner ni caja alrededor. El título va
 * sobre el fondo de la página, ocupa todo el ancho disponible y el contenido
 * se apoya en superficies propias (`FilterToolbar`, `DataTable`).
 */
declare function ListPage({ title, subtitle, actions, children }: ListPageProps): react.JSX.Element;

interface LoginCredentials {
    username: string;
    password: string;
}
interface LoginFormProps {
    /** Se llama con usuario (sin espacios en los bordes) y contraseña. Si devuelve una promesa, el botón queda cargando hasta que termine. */
    onSubmit: (credentials: LoginCredentials) => void | Promise<void>;
    /** Error de la app (credenciales incorrectas, sin conexión…). */
    error?: string | null;
    /** Forzar el estado de carga desde afuera (si la app maneja su propio `loading`). */
    loading?: boolean;
    usernameLabel?: string;
    passwordLabel?: string;
    submitLabel?: string;
    loadingLabel?: string;
    /** Mensaje cuando falta usuario o contraseña; el formulario no llama a `onSubmit`. */
    requiredMessage?: string;
    /** Enlace "¿Olvidaste tu contraseña?" de la app (un `<Link>` del router, por ejemplo), alineado a la derecha. */
    forgotPassword?: ReactNode;
    /** Texto de ayuda bajo la contraseña. */
    passwordHint?: ReactNode;
    /** Contenido debajo del botón (ayuda, enlaces). */
    footer?: ReactNode;
}
/**
 * Formulario de ingreso de la familia DEVA: usuario, contraseña (con ojo y aviso
 * de Bloq Mayús), error y botón con carga. Pensado para ir dentro de
 * `AuthLayout`. No sabe de redes ni sesiones: la app resuelve `onSubmit`.
 */
declare function LoginForm({ onSubmit, error, loading, usernameLabel, passwordLabel, submitLabel, loadingLabel, requiredMessage, forgotPassword, passwordHint, footer, }: LoginFormProps): react.JSX.Element;

interface PasswordFieldProps extends Omit<TextFieldProps, 'type' | 'endAdornment' | 'hideLabel'> {
    showLabel?: string;
    /** `true`: la etiqueta del campo queda sólo para lectores de pantalla. Un texto: nombre del ojo para ocultar. */
    hideLabel?: boolean | string;
    /** Aviso cuando el teclado tiene Bloq Mayús activado. */
    capsLockMessage?: string;
}
/**
 * Contraseña con etiqueta flotante: candado, ojo para mostrar u ocultar y aviso
 * de Bloq Mayús. Se arma con `TextField`; para formularios densos, sin etiqueta
 * flotante, está el primitivo `PasswordInput`.
 */
declare const PasswordField: react.ForwardRefExoticComponent<PasswordFieldProps & react.RefAttributes<HTMLInputElement>>;

/** Por qué cambia el texto del input: lo tipeó la persona, lo puso el componente (al elegir o salir) o lo borró. */
type InputChangeReason = 'input' | 'reset' | 'clear';
/**
 * Texto del input y texto con el que filtra el hook de búsqueda. Cuando el
 * componente pone la etiqueta del valor elegido (reason 'reset') no se filtra
 * por ella: así al abrir la lista se ven todas las opciones.
 *
 * Es el mismo comportamiento que `useSkinText` de las pieles MUI de DEVA.
 */
declare function useComboboxText(options?: {
    /** Texto libre que viene de afuera (freeSolo controlado). */
    freeText?: string;
    /** Se llama sólo cuando la persona tipea o borra (no en 'reset'). */
    onFreeTextChange?: (text: string) => void;
}): {
    text: string;
    filterText: string;
    setText: (value: string, filter?: boolean) => void;
    onHookInput: (value: string) => void;
    onInputChange: (value: string, reason: InputChangeReason) => void;
};

/** Lo que el hook de búsqueda le da a la base. */
interface ComboboxSearch<T> {
    options: SearchOption<T>[];
    getOptionById: (id: string | null | undefined) => SearchOption<T> | undefined;
}
/** Atributos de campo que comparten todos los autocompletes. */
interface ComboboxFieldProps {
    label: string;
    disabled?: boolean;
    /** Marca el campo con error y muestra `helperText` en rojo. */
    error?: boolean;
    helperText?: ReactNode;
    placeholder?: string;
    /** `md`: 56 px. `sm`: 40 px para tablas y filtros, con la etiqueta a la vista. */
    size?: 'md' | 'sm';
    /** La etiqueta queda sólo para lectores de pantalla y se ve el `placeholder`. */
    hideLabel?: boolean;
    required?: boolean;
    name?: string;
    id?: string;
    inputRef?: Ref<HTMLInputElement>;
    autoFocus?: boolean;
    /** Ícono al principio del input. */
    startIcon?: ReactNode;
    /** Muestra el texto de carga mientras la lista no llegó. */
    loading?: boolean;
    noOptionsText?: ReactNode;
    loadingText?: ReactNode;
    /** Ancho mínimo (px) del desplegable: en campos angostos evita que las opciones largas se partan palabra por palabra. */
    listboxMinWidth?: number;
    /** Clases del contenedor (ancho, margen). */
    className?: string;
}
interface ComboboxProps<T> extends ComboboxFieldProps {
    search: ComboboxSearch<T>;
    /** Texto del input (lo maneja `useComboboxText`). */
    text: string;
    onInputChange: (value: string, reason: InputChangeReason) => void;
    /** Id de la opción elegida. */
    value: string | null | undefined;
    /** Se llama sólo al elegir o borrar una opción (id `null`), nunca mientras se tipea. */
    onChange: (id: string | null, raw?: T) => void;
    /** Deja escribir texto libre; el texto se confirma con `onCommitText` (Enter) o desde `onBlur`. */
    freeSolo?: boolean;
    /** freeSolo: si el valor no está entre las opciones, se muestra tal cual (por ejemplo un DNI nuevo). */
    showUnknownValue?: boolean;
    /** freeSolo: Enter con texto que no es una opción. */
    onCommitText?: (text: string) => void;
    onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
    /** Muestra la `secondary` de cada opción (por ejemplo "Suspendida" o el nombre del paciente). */
    showSecondary?: boolean;
    inputMode?: 'numeric' | 'text' | 'search';
    /** Teclas sobre el campo (por ejemplo, elegir por código exacto). */
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    /** Algo más al final del input, antes de los botones (un spinner). */
    endAdornment?: ReactNode;
    /** Texto del input con la opción ya elegida, si tiene que ser distinto de la etiqueta de la lista. */
    getInputLabel?: (option: SearchOption<T>) => string;
    /**
     * Enter mientras se está buscando (texto que no es la etiqueta del elegido):
     * no envía el formulario. Los autocompletes con su propio manejo del Enter
     * (estudio, planilla) lo apagan.
     */
    preventEnterWhileSearching?: boolean;
}
/**
 * Base de todos los autocompletes: un campo con lista desplegable que se
 * comporta como el Autocomplete de MUI que usa DEVA.
 *
 * - El valor es el **id** de la opción; se compara por id, nunca por etiqueta.
 * - Mientras se tipea no se llama a `onChange`: el id cambia sólo al elegir o
 *   al borrar todo el texto.
 * - Sin `freeSolo` no se guarda nunca el texto tipeado: al salir del campo
 *   vuelve la etiqueta de lo elegido.
 * - Teclado: flechas, Inicio/Fin, RePág/AvPág, Enter elige la opción resaltada,
 *   Escape cierra (sin cerrar el diálogo de afuera).
 */
declare function Combobox<T>({ search, text, onInputChange, value, onChange, freeSolo, showUnknownValue, onCommitText, onBlur, showSecondary, inputMode, onKeyDown, endAdornment, getInputLabel, preventEnterWhileSearching, label, disabled, error, helperText, placeholder, size, hideLabel, required, name, id, inputRef, autoFocus, startIcon, loading, noOptionsText, loadingText, listboxMinWidth, className, }: ComboboxProps<T>): react.JSX.Element;

interface BiochemistAutocompleteProps<T extends BiochemistLike = BiochemistLike> extends ComboboxFieldProps {
    /** Id del bioquímico elegido. */
    value: string | null | undefined;
    /** Se llama sólo al elegir (o borrar) una opción, nunca mientras se tipea. */
    onChange: (id: string | null, raw?: T) => void;
    /** Bioquímicos del laboratorio. */
    biochemists: readonly T[] | null | undefined;
}
/**
 * Autocomplete de bioquímico (misma lógica que en DEVA).
 *
 * - El valor es el **id**. Dos bioquímicos con la misma etiqueta "matrícula - nombre apellido"
 *   son dos opciones.
 * - Busca por matrícula, nombre, apellido y DNI, con varios términos.
 * - Mientras se tipea `value` no cambia y el texto tipeado no se guarda nunca.
 */
declare function BiochemistAutocomplete<T extends BiochemistLike = BiochemistLike>(props: BiochemistAutocompleteProps<T>): react.JSX.Element;

interface DiagnosisAutocompleteProps<T extends DiagnosisLike = DiagnosisLike> extends ComboboxFieldProps {
    /** Id del diagnóstico elegido. */
    value: string | null | undefined;
    /** Se llama sólo al elegir (o borrar) una opción, nunca mientras se tipea. */
    onChange: (id: string | null, raw?: T) => void;
    /** Lista de diagnósticos. */
    diagnoses: readonly T[] | null | undefined;
    /** Deja escribir texto libre (Orden digital). */
    freeSolo?: boolean;
    /** freeSolo: texto que pone el padre (por ejemplo el CIE10 de la receta). */
    freeText?: string;
    /** freeSolo: texto tipeado, en vivo. */
    onFreeTextChange?: (text: string) => void;
    /** Enter o Tab con un código exacto elige ese diagnóstico. */
    selectByExactCode?: boolean;
}
/**
 * Autocomplete de diagnóstico (misma lógica que en DEVA).
 *
 * - El valor es el **id** del diagnóstico; nunca se parte "code - name" por '-'.
 * - Busca por code ignorando los puntos ("a099" encuentra A09.9) y por nombre.
 * - Con `freeSolo` el texto tipeado se avisa con `onFreeTextChange` y `freeText` lo puede
 *   cambiar el padre. Sin `freeSolo` el texto tipeado no se guarda nunca.
 */
declare function DiagnosisAutocomplete<T extends DiagnosisLike = DiagnosisLike>(props: DiagnosisAutocompleteProps<T>): react.JSX.Element;

interface DoctorAutocompleteProps<T extends DoctorLike = DoctorLike> extends ComboboxFieldProps {
    /** Id del médico elegido. */
    value: string | null | undefined;
    /** Se llama sólo al elegir (o borrar) una opción, nunca mientras se tipea. */
    onChange: (id: string | null, raw?: T) => void;
    /** Lista de médicos. */
    doctors: readonly T[] | null | undefined;
    /** Enter o Tab con una matrícula exacta elige ese médico. */
    selectByExactCode?: boolean;
}
/**
 * Autocomplete de médico (misma lógica que en DEVA).
 *
 * - El valor es el **id** del médico. Dos médicos con la misma etiqueta son dos opciones.
 * - Busca por apellido, nombre y matrícula, con varios términos en cualquier orden
 *   ("gomez juan" encuentra "1234 - Juan Gómez").
 * - Mientras se tipea `value` no cambia y el texto tipeado no se guarda nunca.
 */
declare function DoctorAutocomplete<T extends DoctorLike = DoctorLike>(props: DoctorAutocompleteProps<T>): react.JSX.Element;

interface InsuranceAutocompleteProps<T extends InsuranceLike = InsuranceLike> extends ComboboxFieldProps {
    /** Id de la obra social elegida. */
    value: string | null | undefined;
    /** Se llama sólo al elegir (o borrar) una opción, nunca mientras se tipea. */
    onChange: (id: string | null, raw?: T) => void;
    /** Lista de obras sociales. */
    insurances: readonly T[] | null | undefined;
    /** Codes suspendidos hoy en el laboratorio: se ofrecen igual, marcadas «Suspendida». */
    suspendedCodes?: readonly number[] | null;
    /** Etiqueta propia (por defecto "code - abreviatura"). */
    getLabel?: (insurance: T) => string;
    /** Enter o Tab con un código exacto elige esa obra social. */
    selectByExactCode?: boolean;
}
/**
 * Autocomplete de obra social (misma lógica que en DEVA).
 *
 * - El valor es el **id**; se compara por id, nunca por la etiqueta "code - abreviatura".
 * - Mientras se tipea `value` no cambia.
 * - Busca por code, abreviatura y nombre. Las suspendidas se ofrecen igual, marcadas
 *   «Suspendida» (la orden pasa a particular).
 * - Escribir el número y Enter (o Tab) elige la coincidencia exacta.
 */
declare function InsuranceAutocomplete<T extends InsuranceLike = InsuranceLike>(props: InsuranceAutocompleteProps<T>): react.JSX.Element;

interface PatientDniAutocompleteProps<T extends PatientLike = PatientLike> extends ComboboxFieldProps {
    /** DNI elegido (texto o número). */
    value: string | number | null | undefined;
    /** DNI como texto (`null` al borrar), sólo al elegir o confirmar. */
    onChange: (dni: string | null, raw?: T) => void;
    /** Lista de pacientes o DNIs. Sin lista, es un input libre. */
    patients: readonly T[] | null | undefined;
    /** Escaneo con '!' al salir del campo o con Enter. */
    onScan?: (scan: DniScanResult | null, rawText: string) => void;
    /** Texto tipeado, en vivo (para pantallas que lo usan como filtro mientras se escribe). */
    onTextChange?: (text: string) => void;
    /** Se llama al salir del campo, después de confirmar el DNI. */
    onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
}
/**
 * Autocomplete de DNI del paciente (misma lógica que en DEVA).
 *
 * - El valor es el DNI. `onChange` lo recibe como texto: cada pantalla lo guarda como quiera.
 * - Es texto libre (`freeSolo`): un DNI que no está en la lista es un paciente nuevo. El DNI
 *   tipeado se confirma al salir del campo o con Enter, no mientras se tipea; borrar todo lo
 *   limpia enseguida.
 * - Escaneo del DNI: lo que empieza con '!' es el lector de código de barras. Mientras dura no
 *   se busca y al salir del campo o con Enter se llama a `onScan` con el DNI y los datos leídos
 *   (o `null` si no se reconoce). El texto crudo del escaneo nunca llega a `onChange`.
 * - Escaneo que no se reconoce: se borra el texto crudo (vuelve el DNI que ya estaba, si había)
 *   y el campo avisa «No se pudo leer el DNI escaneado» hasta que se vuelva a tipear.
 */
declare function PatientDniAutocomplete<T extends PatientLike = PatientLike>(props: PatientDniAutocompleteProps<T>): react.JSX.Element;

type AnyProfile = StudyProfileLike<any>;
/** Herramientas para el Enter (code exacto / atajo de perfil). */
interface StudyEnterTools<T extends StudyLike> {
    /** Estudio por code exacto ("475" o "475 - ..."). */
    findByExactCode: (rawValue: string) => T | undefined;
    /** Primero el atajo de perfil y después el code exacto. */
    resolveExact: (rawValue: string) => ExactStudyMatch<T, AnyProfile> | null;
    /** Vacía el texto del input. */
    reset: () => void;
}
interface StudyAutocompleteProps<T extends StudyLike = StudyLike> extends Omit<ComboboxFieldProps, 'noOptionsText' | 'loadingText'> {
    /** Id del estudio elegido. */
    value: string | null | undefined;
    /** Se llama sólo al elegir (o borrar) una opción, nunca mientras se tipea. */
    onChange: (id: string | null, raw?: T) => void;
    /** Lista de estudios (sin sub-ítems de compuestos, salvo `includeSubItems`). */
    studies: readonly T[] | null | undefined;
    /** Incluir los sub-ítems sintéticos de compuestos ("151…"): gestión del catálogo, gráficos, equipos. */
    includeSubItems?: boolean;
    /** Ids que no se ofrecen (por ejemplo, los ya agregados). */
    excludeIds?: readonly string[];
    /** Exclusión fija extra. */
    filter?: (study: T) => boolean;
    /** Etiqueta propia de la lista (por defecto "code - name"). */
    getLabel?: (study: T) => string;
    /** Si `getLabel` depende de algo que cambia, ponelo acá. */
    labelDeps?: readonly unknown[];
    /** Perfiles / atajos: se muestran antes que los estudios. */
    profiles?: readonly AnyProfile[] | null;
    /** Se llama al elegir un perfil (en vez de `onChange`). */
    onProfileSelect?: (profile: AnyProfile) => void;
    /** Deja escribir texto libre (no se guarda: sólo cuentan las opciones). */
    freeSolo?: boolean;
    /** Selector para «agregar»: después de elegir vacía el input (el padre guarda el valor en otra lista). */
    clearOnSelect?: boolean;
    /** Texto del input con el estudio ya elegido, si tiene que ser distinto de la etiqueta de la lista. */
    selectedLabel?: (study: T) => string;
    /**
     * Enter en el input. Si se pasa, el Enter no envía el formulario y se llama con el texto tipeado
     * (para agregar por code exacto o por atajo de perfil). Con una opción resaltada con las flechas
     * el Enter la elige y `onEnter` no se llama.
     */
    onEnter?: (text: string, tools: StudyEnterTools<T>) => void;
    noOptionsText?: React.ReactNode;
}
/**
 * Autocomplete de estudio (misma lógica que en DEVA).
 *
 * - El valor es el **id** del estudio: nunca se compara por etiqueta ni por code, así que dos
 *   estudios con el mismo code son dos opciones.
 * - Mientras se tipea `value` no cambia: el id sólo cambia al elegir una opción.
 * - Busca por code, nombre, abreviatura y atajo de perfil.
 */
declare function StudyAutocomplete<T extends StudyLike = StudyLike>(props: StudyAutocompleteProps<T>): react.JSX.Element;

/** Herramientas para el Enter (code exacto). */
interface WorksheetEnterTools<T extends WorksheetLike> {
    /** Planilla por code exacto ("12"). */
    findByCode: (code: number | string | null | undefined) => T | undefined;
    /** Vacía el texto del input. */
    reset: () => void;
}
interface WorksheetAutocompleteProps<T extends WorksheetLike = WorksheetLike> extends ComboboxFieldProps {
    /** Planillas de trabajo. */
    worksheets: readonly T[] | null | undefined;
    /** Id de la planilla elegida (`null` con `clearOnSelect`). */
    value: string | null | undefined;
    /** Se llama sólo al elegir (o borrar) una opción, nunca mientras se tipea. */
    onChange: (id: string | null, raw?: T) => void;
    /** Vacía el input después de elegir (selector para agregar a una lista, como Imprimir planillas). */
    clearOnSelect?: boolean;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    /**
     * Enter en el input sin una opción resaltada, con el texto tipeado (por ejemplo "12" o lo que
     * manda un lector), para agregar por code exacto. Si se pasa, el Enter no envía el formulario.
     * Con una opción resaltada con las flechas el Enter la elige y `onEnter` no se llama.
     */
    onEnter?: (text: string, tools: WorksheetEnterTools<T>) => void;
    endAdornment?: React.ReactNode;
}
/**
 * Autocomplete de planilla de trabajo "code - name" (misma lógica que en DEVA).
 *
 * - El valor es el **id**. Los sitios que mandan o guardan el code lo toman de la planilla
 *   elegida (`raw.code`), nunca partiendo la etiqueta por " - ".
 * - Busca por code y nombre, con varios términos y sin acentos.
 */
declare function WorksheetAutocomplete<T extends WorksheetLike = WorksheetLike>(props: WorksheetAutocompleteProps<T>): react.JSX.Element;

/** Día calendario sin hora ni huso (mes de 1 a 12). */
interface Ymd {
    y: number;
    m: number;
    d: number;
}
interface DateLimits {
    /** `YYYY-MM-DD` o ISO. */
    minDate?: string;
    maxDate?: string;
    disablePast?: boolean;
    disableFuture?: boolean;
    /** Recibe `YYYY-MM-DD`. */
    isDateDisabled?: (date: string) => boolean;
}
/** Por qué una fecha no se puede usar, o `null` si se puede (o si todavía no es una fecha). */
declare function dateError(date: string | null | undefined, limits: DateLimits): string | null;
/**
 * Por qué un rango de fechas no sirve, o `null` (también con una punta vacía). `maxDays` cuenta los dos extremos.
 * Los textos son los de la caja de DEVA.
 */
declare function dateRangeError(from: string | null | undefined, to: string | null | undefined, { maxDays }?: {
    maxDays?: number;
}): string | null;

/** Un feriado: la fecha sola o con nombre. */
type Holiday = string | {
    date: string;
    name?: string;
};
interface CalendarProps {
    /** Día elegido (si hay). */
    selected: Ymd | null;
    onSelect: (day: Ymd) => void;
    /** Días que no se pueden elegir (por ejemplo el futuro). */
    isDisabled?: (day: Ymd) => boolean;
    /** Primer y último día posibles: apagan los botones de mes y recortan la lista de años. */
    min?: Ymd | null;
    max?: Ymd | null;
    /** Rango que se sombrea, con los extremos rellenos. */
    range?: {
        from: Ymd | null;
        to: Ymd | null;
    };
    holidays?: readonly Holiday[];
    /** Escape o clic afuera: lo maneja quien abre el calendario. */
    onEscape?: () => void;
}
/**
 * Calendario del mes: semanas desde el lunes, días de otros meses atenuados,
 * hoy con borde y el elegido relleno. Con el título se pasa a la lista de años.
 * Teclado: flechas mueven el día (±1 y ±7), RePág/AvPág el mes, Enter elige.
 * Los días apagados reciben foco (para poder pasar por ellos) pero no se eligen.
 */
declare function Calendar({ selected, onSelect, isDisabled, min, max, range, holidays, onEscape, }: CalendarProps): react.JSX.Element;

/** Lo que comparten los campos que se escriben por partes. */
interface SectionFieldBaseProps {
    label: string;
    disabled?: boolean;
    error?: boolean;
    helperText?: ReactNode;
    /** Obligatorio: asterisco en la etiqueta y `aria-required` en las partes. */
    required?: boolean;
    /** Ícono al principio del campo. */
    startIcon?: ReactNode;
    /** `md`: 56 px. `sm`: 40 px, con la etiqueta a la vista. */
    size?: FieldSize;
    /** La etiqueta queda sólo para lectores de pantalla. */
    hideLabel?: boolean;
    /** Botón para borrar cuando hay algo escrito. */
    clearable?: boolean;
    id?: string;
    name?: string;
    /** Clases del contenedor (ancho, margen). */
    className?: string;
}

interface DatePickerProps extends SectionFieldBaseProps, DateLimits {
    /** Fecha: un ISO (como la guarda DEVA) o `YYYY-MM-DD`. Vacío o `null` = sin fecha. */
    value: string | null | undefined;
    /**
     * Se llama con la fecha elegida o escrita completa, y con `''` al vaciar el campo. Nunca con fechas a medias ni que
     * no existen: en ese caso la app se queda con el valor anterior, y la señal es el error que se ve al salir.
     */
    onChange: (value: string) => void;
    /** `iso`: medianoche local en ISO (como DEVA). `date`: `YYYY-MM-DD`. */
    outputFormat?: 'iso' | 'date';
    /** Feriados: se marcan en el calendario y se listan abajo (no los deshabilita). */
    holidays?: readonly Holiday[];
    /** @deprecated Es `size="sm" hideLabel`. */
    compact?: boolean;
    /**
     * Si el campo arranca vacío, se completa con hoy. En DEVA es lo habitual, salvo en fechas donde
     * vacío es un valor real (por ejemplo la fecha de nacimiento de un internado).
     */
    autoDefaultToday?: boolean;
}
/**
 * Selector de fecha `DD-MM-AAAA`, igual al de DEVA: el campo se escribe por partes (día, mes, año)
 * y también se elige en un calendario.
 *
 * - Escribir: al teclear los dígitos se completa la parte y pasa a la siguiente (un día que empieza
 *   con 4 o más es `04`; un `1` espera el segundo dígito). Flechas arriba y abajo suben y bajan la
 *   parte; izquierda y derecha cambian de parte; Retroceso la vacía. Se puede pegar la fecha entera.
 * - Sólo se avisa con `onChange` cuando la fecha está completa y existe, o cuando se vacía todo el
 *   campo (`''`). Una fecha a medias no se avisa.
 * - Los límites apagan días en el calendario; escribir una fecha fuera de rango se avisa igual (la valida el
 *   formulario, con `dateError`) y al salir del campo se ve el motivo. Lo mismo si quedó incompleta o no existe.
 */
declare function DatePicker(props: DatePickerProps): react.JSX.Element;

interface RangeGroupProps {
    /** Nombre del grupo. */
    label: string;
    /** El nombre queda sólo para lectores de pantalla. */
    hideLabel?: boolean;
    helperText?: ReactNode;
    /** Error del rango: se ve una vez, debajo de los dos campos. */
    error?: string | null;
    className?: string;
}
interface RangePreset {
    label: string;
    range: () => {
        from: string;
        to: string;
    };
}

interface DateRangeValue {
    from: string;
    to: string;
}
interface DateRangeFieldProps extends Omit<RangeGroupProps, 'error'> {
    value: DateRangeValue;
    /** Se llama con cada cambio, también si el rango no sirve: el que decide si consulta es quien lo usa. */
    onChange: (value: DateRangeValue) => void;
    /** Error propio; tiene prioridad sobre el del rango. */
    error?: string;
    fromLabel?: string;
    toLabel?: string;
    /** Máximo de días, contando los dos extremos. */
    maxDays?: number;
    presets?: readonly RangePreset[];
    size?: FieldSize;
    disabled?: boolean;
    required?: boolean;
    disableFuture?: boolean;
    minDate?: string;
    maxDate?: string;
    holidays?: readonly Holiday[];
    outputFormat?: 'iso' | 'date';
}
/** «Desde» y «Hasta» de fecha: dos `DatePicker` con un error común y el rango sombreado en el calendario. */
declare function DateRangeField({ value, onChange, error, fromLabel, toLabel, maxDays, presets, outputFormat, size, disabled, required, disableFuture, minDate, maxDate, holidays, ...group }: DateRangeFieldProps): react.JSX.Element;

interface TimeLimits {
    /** `HH:mm`. */
    min?: string;
    max?: string;
}
/** Por qué una hora no se puede usar, o `null` si se puede (o si está incompleta). */
declare function timeError(value: string | null | undefined, { min, max }: TimeLimits): string | null;
/**
 * Cuánto dura un turno de `start` a `end`; si termina antes (o a la misma hora) de empezar, cruza la medianoche.
 * Con una punta incompleta, `null`. La misma cuenta y el mismo texto que Personal en DEVA.
 */
declare function timeRangeInfo(start: string, end: string): {
    minutes: number;
    crossesMidnight: boolean;
    text: string;
} | null;

interface TimeFieldProps extends SectionFieldBaseProps, TimeLimits {
    /** `HH:mm` (24 horas). Vacío o `null` = sin hora. */
    value: string | null | undefined;
    /**
     * Se llama con la hora completa, y con `''` al vaciar el campo. Con la hora a medias la app se queda con el valor
     * anterior, y la señal es el error que se ve al salir.
     */
    onChange: (value: string) => void;
    /** De a cuántos minutos lista el reloj (5). Escribiendo se puede cualquiera. */
    minuteStep?: number;
}
/**
 * Campo de hora `HH:mm` de 24 horas, con reloj para elegir. Se escribe por partes como la fecha; `:` pasa a los
 * minutos y se puede pegar la hora entera.
 */
declare function TimeField(props: TimeFieldProps): react.JSX.Element;

interface TimeRangeValue {
    start: string;
    end: string;
}
interface TimeRangeFieldProps extends Omit<RangeGroupProps, 'error'>, TimeLimits {
    value: TimeRangeValue;
    onChange: (value: TimeRangeValue) => void;
    /** Error propio; tiene prioridad sobre el del orden de las horas. */
    error?: string;
    startLabel?: string;
    endLabel?: string;
    /** Terminar antes de empezar cruza la medianoche y vale (turnos de Personal). */
    allowOvernight?: boolean;
    /** Debajo: «Dura 8 h». */
    showDuration?: boolean;
    required?: boolean;
    /** Si el final es obligatorio; sin decirlo, igual que `required`. En los eventos es optativo. */
    endRequired?: boolean;
    size?: FieldSize;
    disabled?: boolean;
    minuteStep?: number;
}
/** «Desde» y «Hasta» de hora, para turnos y eventos. */
declare function TimeRangeField({ value, onChange, error, startLabel, endLabel, allowOvernight, showDuration, required, endRequired, size, disabled, minuteStep, min, max, helperText, ...group }: TimeRangeFieldProps): react.JSX.Element;

interface MonthLimits {
    /** `YYYY-MM`. */
    minMonth?: string;
    maxMonth?: string;
    disableFuture?: boolean;
}
/** Por qué un mes no se puede usar, o `null`. */
declare function monthError(value: string | null | undefined, limits: MonthLimits): string | null;
/** Como `dateRangeError`, por meses. `maxMonths` cuenta los dos extremos. */
declare function monthRangeError(from: string | null | undefined, to: string | null | undefined, { maxMonths }?: {
    maxMonths?: number;
}): string | null;

interface MonthFieldProps extends SectionFieldBaseProps, MonthLimits {
    /** `YYYY-MM`. Vacío o `null` = sin mes. */
    value: string | null | undefined;
    /**
     * Se llama con el mes completo, y con `''` al vaciar el campo. Con el mes a medias o inexistente la app se queda con
     * el valor anterior, y la señal es el error que se ve al salir.
     */
    onChange: (value: string) => void;
}
/**
 * Campo de mes: «diciembre de 2026». El mes se escribe con números o con su primera letra, el año con cuatro cifras,
 * y también se elige en una grilla de doce meses.
 */
declare function MonthField(props: MonthFieldProps): react.JSX.Element;

interface MonthRangeValue {
    from: string;
    to: string;
}
interface MonthRangeFieldProps extends Omit<RangeGroupProps, 'error'> {
    value: MonthRangeValue;
    /** Se llama con cada cambio, también si el rango no sirve. */
    onChange: (value: MonthRangeValue) => void;
    /** Error propio; tiene prioridad sobre el del rango. */
    error?: string;
    fromLabel?: string;
    toLabel?: string;
    /** Máximo de meses, contando los dos extremos. */
    maxMonths?: number;
    presets?: readonly RangePreset[];
    size?: FieldSize;
    disabled?: boolean;
    required?: boolean;
    disableFuture?: boolean;
    minMonth?: string;
    maxMonth?: string;
}
/** «Desde» y «Hasta» de mes (tendencias): dos `MonthField` con un error común. */
declare function MonthRangeField({ value, onChange, error, fromLabel, toLabel, maxMonths, presets, size, disabled, required, disableFuture, minMonth, maxMonth, ...group }: MonthRangeFieldProps): react.JSX.Element;

interface InsuranceMultiAutocompleteProps<T extends InsuranceLike = InsuranceLike> extends ComboboxFieldProps {
    /** Ids elegidos. */
    value: readonly string[];
    /** Ids y objetos de todo lo que queda elegido; nunca mientras se tipea. */
    onChange: (ids: string[], raws: T[]) => void;
    /** Lista de obras sociales. */
    insurances: readonly T[] | null | undefined;
    /** Codes suspendidos hoy: se ofrecen igual, marcadas «Suspendida». */
    suspendedCodes?: readonly number[] | null;
    /** Etiqueta propia (por defecto "code - abreviatura"). */
    getLabel?: (insurance: T) => string;
    /** No ofrecer las ya elegidas. */
    hideSelected?: boolean;
    limitTags?: number;
}
/**
 * Varias obras sociales (misma lógica que `InsuranceMultiAutocomplete` de DEVA): chips con «quitar»,
 * busca por code, abreviatura y nombre, y las suspendidas se ofrecen marcadas.
 */
declare function InsuranceMultiAutocomplete<T extends InsuranceLike = InsuranceLike>(props: InsuranceMultiAutocompleteProps<T>): react.JSX.Element;
interface StudyMultiAutocompleteProps<T extends StudyLike = StudyLike> extends Omit<ComboboxFieldProps, 'noOptionsText' | 'loadingText'> {
    /** Ids elegidos. */
    value: readonly string[];
    /** Ids y objetos de todo lo que queda elegido; nunca mientras se tipea. */
    onChange: (ids: string[], raws: T[]) => void;
    /** Lista de estudios (sin sub-ítems de compuestos, salvo `includeSubItems`). */
    studies: readonly T[] | null | undefined;
    /** Incluir los sub-ítems sintéticos de compuestos ("151…"). */
    includeSubItems?: boolean;
    /** Ids que no se ofrecen. */
    excludeIds?: readonly string[];
    /** Exclusión fija extra. */
    filter?: (study: T) => boolean;
    /** Etiqueta propia (por defecto "code - name"). */
    getLabel?: (study: T) => string;
    /** Si `getLabel` depende de algo que cambia, ponelo acá. */
    labelDeps?: readonly unknown[];
    /** No ofrecer los ya elegidos. */
    hideSelected?: boolean;
    limitTags?: number;
    /**
     * Enter en el input. Si se pasa, el Enter no envía el formulario y se llama con el texto tipeado (para
     * agregar por code exacto o por atajo de perfil). Con una opción resaltada con las flechas el Enter la
     * elige y `onEnter` no se llama.
     */
    onEnter?: (text: string, tools: StudyEnterTools<T>) => void;
    noOptionsText?: React.ReactNode;
}
/** Varios estudios (misma lógica que `StudyMultiAutocomplete` de DEVA): chips con «quitar» y Enter por code exacto. */
declare function StudyMultiAutocomplete<T extends StudyLike = StudyLike>(props: StudyMultiAutocompleteProps<T>): react.JSX.Element;
interface WorksheetMultiAutocompleteProps<T extends WorksheetLike = WorksheetLike> extends ComboboxFieldProps {
    /** Planillas de trabajo. */
    worksheets: readonly T[] | null | undefined;
    /** Ids elegidos. */
    value: readonly string[];
    /** Ids y objetos de todo lo que queda elegido; nunca mientras se tipea. */
    onChange: (ids: string[], raws: T[]) => void;
}
/**
 * Varias planillas de trabajo "code - name" (misma lógica que `WorksheetMultiAutocomplete` de DEVA):
 * el valor son ids, busca por code y nombre sin acentos y elegir una ya elegida la quita.
 */
declare function WorksheetMultiAutocomplete<T extends WorksheetLike = WorksheetLike>(props: WorksheetMultiAutocompleteProps<T>): react.JSX.Element;

interface MultiComboboxProps<T> extends ComboboxFieldProps {
    search: ComboboxSearch<T>;
    /** Texto del input (lo maneja `useComboboxText`). */
    text: string;
    onInputChange: (value: string, reason: InputChangeReason) => void;
    /** Ids elegidos. */
    value: readonly string[];
    /** Se llama al elegir o quitar una opción, con todos los ids y objetos que quedan. Nunca mientras se tipea. */
    onChange: (ids: string[], raws: T[]) => void;
    /** No ofrecer las ya elegidas (como `filterSelectedOptions` de MUI). Sin esto, elegir una elegida la quita. */
    hideSelected?: boolean;
    /** Sin foco, muestra sólo esta cantidad de chips y un «+N» con el resto. */
    limitTags?: number;
    /** Muestra la `secondary` de cada opción (por ejemplo «Suspendida»). */
    showSecondary?: boolean;
    /** Teclas sobre el campo (por ejemplo, Enter para agregar por código exacto). */
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    /** Enter mientras se está buscando (hay texto): no envía el formulario. Se apaga con un manejo propio del Enter. */
    preventEnterWhileSearching?: boolean;
}
/**
 * Base de los autocompletes de varios valores: lo elegido queda como chips con «quitar» dentro del
 * campo y el texto sirve para seguir buscando. Se comporta como el Autocomplete `multiple` de MUI
 * que usa DEVA.
 *
 * - El valor es un array de **ids**; `onChange` avisa ids y objetos de todo lo que queda.
 * - Mientras se tipea no se avisa nada; al elegir se vacía el texto y se cierra la lista.
 * - Retroceso con el texto vacío quita el último; con las flechas izquierda y derecha se recorren los
 *   chips y Retroceso o Suprimir sobre uno lo quita.
 * - `hideSelected` oculta lo elegido de la lista; si no, elegirlo de nuevo lo quita.
 * - `limitTags` resume los chips cuando el campo no tiene el foco.
 */
declare function MultiCombobox<T>({ search, text, onInputChange, value, onChange, hideSelected, limitTags, showSecondary, onKeyDown, preventEnterWhileSearching, label, disabled, error, helperText, placeholder, size, hideLabel, required, name, id, inputRef, autoFocus, loading, noOptionsText, loadingText, listboxMinWidth, className, }: MultiComboboxProps<T>): react.JSX.Element;

/** Por qué se pidió cerrar: Escape, clic en el fondo o el botón «Cerrar» de la cabecera. */
type ModalCloseReason = 'escape' | 'backdrop' | 'close';

type DialogCloseReason = ModalCloseReason;
interface DialogProps {
    open: boolean;
    /** Se llama cuando la persona pide cerrar, con el motivo. Cerrarlo de verdad es cosa del padre. */
    onClose: (reason: DialogCloseReason) => void;
    title: string;
    /** Texto corto bajo el título; también describe el diálogo para lectores de pantalla. */
    description?: string;
    children?: ReactNode;
    /** Acciones al pie (botones). */
    footer?: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    /**
     * `false` mientras guarda o procesa: Escape, el fondo y la cruz no cierran (como `disableEscapeKeyDown` y
     * `onClose` ignorado en MUI).
     */
    dismissible?: boolean;
    /** Cruz «Cerrar» en la cabecera (sólo si se puede cerrar). */
    showClose?: boolean;
    className?: string;
}
/**
 * Diálogo modal de la familia DEVA, igual al de MUI que usa DEVA: foco que entra y no se escapa, Escape y clic
 * en el fondo piden cerrar (con el motivo), el scroll de la página queda trabado y el foco vuelve a donde estaba.
 * Con varios apilados responde sólo el de arriba.
 */
declare function Dialog({ open, onClose, title, description, children, footer, size, dismissible, showClose, className, }: DialogProps): react.ReactPortal | null;

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    children?: ReactNode;
    confirmLabel: string;
    /** Texto del botón que no hace nada y vuelve. */
    cancelLabel?: string;
    /** `danger` para acciones destructivas (borrar, descartar); `primary` para el resto. */
    tone?: 'danger' | 'primary';
    /** Procesando: se bloquean los botones, la acción muestra el progreso y no se puede cerrar. */
    busy?: boolean;
    busyLabel?: string;
    onConfirm: () => void;
    onClose: () => void;
}
/**
 * Confirmación de una acción (el `ConfirmDialog` del portal de pedidos). El foco arranca en «Volver», no en la
 * acción, para que un Enter apurado no borre nada.
 */
declare function ConfirmDialog({ open, title, children, confirmLabel, cancelLabel, tone, busy, busyLabel, onConfirm, onClose, }: ConfirmDialogProps): react.JSX.Element;

type SheetCloseReason = ModalCloseReason;
interface SheetProps {
    open: boolean;
    /** Se llama cuando la persona pide cerrar, con el motivo. Cerrarlo de verdad es cosa del padre. */
    onClose: (reason: SheetCloseReason) => void;
    title: string;
    /** Texto corto bajo el título; también describe el panel para lectores de pantalla. */
    description?: string;
    children?: ReactNode;
    /** Acciones al pie (botones). */
    footer?: ReactNode;
    /** Borde al que se ancla el panel. */
    side?: 'right' | 'left' | 'bottom';
    /** Ancho a los costados, alto abajo. */
    size?: 'sm' | 'md' | 'lg';
    /** `false` mientras guarda o procesa: Escape, el fondo y la cruz no cierran. */
    dismissible?: boolean;
    className?: string;
}
/**
 * Panel lateral de la familia DEVA (el Drawer de MUI de DEVA y el Sheet de shadcn de Nexus): lo mismo que el
 * `Dialog` (foco que entra y no se escapa y vuelve, Escape y clic en el fondo piden cerrar con el motivo, scroll
 * de la página trabado, con varios apilados responde sólo el de arriba) pero anclado a un borde.
 */
declare function Sheet({ open, onClose, title, description, children, footer, side, size, dismissible, className, }: SheetProps): react.ReactPortal | null;

type ToastTone = 'info' | 'success' | 'warn' | 'danger';
type ToastPlacement = 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';
interface ToastOptions {
    title?: string;
    message: ReactNode;
    tone?: ToastTone;
    /** Milisegundos hasta que se cierra solo. `0` (o negativo o infinito): no se cierra solo. */
    duration?: number;
    /** Botón dentro del aviso («Deshacer»). Al apretarlo se ejecuta y el aviso se cierra. */
    action?: {
        label: string;
        onClick: () => void;
    };
    /** Con un id que ya está en pantalla se actualiza ese aviso en vez de sumar otro. */
    id?: string;
}
interface ToastApi {
    /** Muestra (o actualiza) un aviso y devuelve su id. */
    toast: (options: ToastOptions) => string;
    /** Cierra el aviso con ese id; sin id, cierra todos. */
    dismiss: (id?: string) => void;
}
interface ToastProviderProps {
    children?: ReactNode;
    /** Esquina o borde donde se apilan los avisos. */
    placement?: ToastPlacement;
    /** Máximo de avisos a la vista: al pasarse sale el más viejo. */
    limit?: number;
}
/**
 * Sistema de avisos de la familia DEVA (el Snackbar/Alert de MUI de DEVA, Sonner de Nexus). Se pone una vez en la
 * raíz y cualquier pantalla llama a `useToast().toast({ message })`. Los avisos se anuncian sin robar el foco, se
 * cierran solos a los 5 segundos (o a mano), se pausan mientras se los mira o se los toca con el teclado, el
 * mismo `id` actualiza en vez de duplicar y se ven a lo sumo `limit`.
 */
declare function ToastProvider({ children, placement, limit }: ToastProviderProps): react.JSX.Element;
/** Acceso a los avisos desde cualquier pantalla dentro de un `ToastProvider`. */
declare function useToast(): ToastApi;

interface CheckboxProps {
    checked: boolean;
    /** Se llama con el valor nuevo. La casilla no cambia sola: muestra lo que le pasan. */
    onChange: (checked: boolean) => void;
    label?: ReactNode;
    /** «Algunos marcados» (la casilla que marca todos): se muestra con un guion y se anuncia como mixta. */
    indeterminate?: boolean;
    ariaLabel?: string;
    disabled?: boolean;
    error?: boolean;
    helperText?: string;
    name?: string;
    id?: string;
    className?: string;
    /** Reemplaza el acomodo de la etiqueta, que pasa a ocupar todo (una fila de lista). */
    labelClassName?: string;
    /** Si la etiqueta trae más que el nombre: cuál es el nombre y qué lo describe. */
    labelledBy?: string;
    describedBy?: string;
}
/**
 * Casilla de verificación (la de MUI de DEVA). Es un `<input type="checkbox">` de verdad: Espacio la cambia y
 * entra en los formularios. Con `indeterminate` se anuncia como «parcialmente marcada».
 */
declare function Checkbox({ checked, onChange, label, indeterminate, ariaLabel, disabled, error, helperText, name, id, className, labelClassName, labelledBy, describedBy, }: CheckboxProps): react.JSX.Element;

interface SwitchProps {
    checked: boolean;
    /** Se llama con el valor nuevo. El interruptor no cambia solo: muestra lo que le pasan. */
    onChange: (checked: boolean) => void;
    label?: ReactNode;
    /** Explicación bajo el texto; también describe el interruptor para lectores de pantalla. */
    description?: ReactNode;
    /** Nombre para lectores de pantalla cuando no hay texto visible. */
    ariaLabel?: string;
    disabled?: boolean;
    name?: string;
    id?: string;
    className?: string;
}
/**
 * Interruptor encendido/apagado (el Switch de MUI de DEVA y el de Radix de Nexus). Es un `<input type="checkbox"
 * role="switch">` de verdad: Espacio lo cambia, entra en los formularios y toda la fila (interruptor y texto) es
 * clickeable.
 */
declare function Switch({ checked, onChange, label, description, ariaLabel, disabled, name, id, className, }: SwitchProps): react.JSX.Element;

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> {
    /** Etiqueta flotante, como `TextField`. */
    label: string;
    value: string;
    /** Se llama con el texto escrito. */
    onChange: (value: string) => void;
    /** Renglones visibles al arrancar. */
    rows?: number;
    /** El campo crece con el contenido (hasta `maxRows`, después scrollea), como `minRows`/`maxRows` de MUI. */
    autoGrow?: boolean;
    maxRows?: number;
    /** Contador «escrito / máximo»; necesita `maxLength`. */
    showCount?: boolean;
    error?: boolean;
    helperText?: ReactNode;
    /** `md`: el de siempre. `sm`: arranca en 40 px con un renglón (`rows={1}`). */
    size?: FieldSize;
    /** La etiqueta queda sólo para lectores de pantalla y el `placeholder` se ve. */
    hideLabel?: boolean;
    /** Clases del contenedor (ancho, margen). */
    wrapperClassName?: string;
}
/** Área de texto de varios renglones, con la etiqueta flotante de `TextField`. */
declare function Textarea({ label, value, onChange, rows, autoGrow, maxRows, showCount, maxLength, error, helperText, size, hideLabel, placeholder, required, 'aria-describedby': describedBy, wrapperClassName, className, id, ...props }: TextareaProps): react.JSX.Element;

type BadgeTone = 'neutral' | 'info' | 'success' | 'warn' | 'danger';
interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    children?: ReactNode;
    tone?: BadgeTone;
    size?: 'sm' | 'md';
    /** `soft` fondo suave, `solid` color pleno, `outline` sólo borde. */
    variant?: 'soft' | 'solid' | 'outline';
    /** Ícono decorativo antes del texto. */
    icon?: ReactNode;
    /** Puntito de color antes del texto (estado). */
    dot?: boolean;
    /** Si se pasa, es un Chip: muestra un botón «quitar» que llama a esta función. */
    onRemove?: () => void;
    /** Nombre del botón quitar para lectores de pantalla («Quitar Hemograma»). */
    removeLabel?: string;
}
/**
 * Etiqueta corta de estado o categoría (el Badge de shadcn de Nexus y el Chip de MUI de DEVA). Con `onRemove` es un
 * Chip: el botón quitar es un `<button>` con nombre accesible; Backspace y Delete no quitan, sólo Enter o Espacio
 * sobre el botón.
 */
declare function Badge({ children, tone, size, variant, icon, dot, onRemove, removeLabel, className, ...rest }: BadgeProps): react.JSX.Element;

interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
    /** Etiqueta que se dibuja (`div` por defecto). */
    as?: 'div' | 'section' | 'article' | 'aside' | 'li';
    padding?: 'none' | 'sm' | 'md';
    /** Si se pasa, toda la tarjeta es clickeable (botón con foco, Enter y Espacio). */
    onClick?: () => void;
    /** Fuerza o apaga el comportamiento de botón. Por defecto, es interactiva si tiene `onClick`. */
    interactive?: boolean;
    /** Borde de acción, para destacarla. */
    highlighted?: boolean;
}
/**
 * Tarjeta: superficie con borde y sombra suave (Card de MUI y de shadcn). Estática por defecto; con `onClick` se
 * comporta como un botón (`role="button"`, foco visible, Enter y Espacio). Para dividirla en partes usá
 * `CardHeader`, `CardContent` y `CardFooter` con `padding="none"`.
 */
declare function Card({ as, padding, onClick, interactive, highlighted, className, onKeyDown, children, ...rest }: CardProps): react.JSX.Element;
interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    title: ReactNode;
    description?: ReactNode;
    /** Algo a la derecha del título (un botón, un menú). */
    action?: ReactNode;
    /** Nivel del encabezado del título (3 por defecto). */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}
/** Cabecera de la tarjeta: título como encabezado, descripción corta y una acción a la derecha. */
declare function CardHeader({ title, description, action, headingLevel, className, ...rest }: CardHeaderProps): react.JSX.Element;
declare function CardContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;

interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** `text` una línea, `rect` un bloque, `circle` un círculo (avatar). */
    variant?: 'text' | 'rect' | 'circle';
    /** Número = píxeles; texto = cualquier medida CSS («50%», «2rem»). */
    width?: number | string;
    height?: number | string;
}
/**
 * Lugar reservado mientras algo carga (Skeleton de MUI y de shadcn). Es decorativo para lectores de pantalla:
 * para anunciar la carga envolvelo en un `SkeletonGroup`. Pulsa, salvo que la persona pidió menos movimiento.
 */
declare function Skeleton({ variant, width, height, className, style, ...rest }: SkeletonProps): react.JSX.Element;
interface SkeletonTextProps extends HTMLAttributes<HTMLDivElement> {
    /** Cantidad de líneas (3 por defecto). La última es más corta. */
    lines?: number;
}
/** Párrafo de líneas de carga; con más de una, la última es más corta como en un texto real. */
declare function SkeletonText({ lines, className, ...rest }: SkeletonTextProps): react.JSX.Element;
interface SkeletonGroupProps extends HTMLAttributes<HTMLDivElement> {
    /** Lo que lee el lector de pantalla («Cargando…» por defecto). */
    label?: string;
    children?: ReactNode;
}
/** Agrupa esqueletos y anuncia la carga una sola vez (`role="status"` con texto sólo para lectores). */
declare function SkeletonGroup({ label, children, ...rest }: SkeletonGroupProps): react.JSX.Element;

interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    title: ReactNode;
    description?: ReactNode;
    /** Ícono grande y decorativo sobre el título. */
    icon?: ReactNode;
    /** Qué hacer ahora (un botón, un enlace). */
    action?: ReactNode;
    size?: 'sm' | 'md';
    /** Nivel del encabezado del título (3 por defecto). */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}
/**
 * Pantalla o sección sin datos: ícono, título, explicación y la acción para salir de ahí. Es contenido fijo de la
 * página, no un aviso: no usa `role="status"` y no lo anuncian los lectores de pantalla por sí solo.
 */
declare function EmptyState({ title, description, icon, action, size, headingLevel, className, ...rest }: EmptyStateProps): react.JSX.Element;

interface SelectOption {
    /** Id de la opción: es lo que guarda y devuelve el campo. */
    value: string;
    label: string;
    disabled?: boolean;
}
interface SelectProps {
    /** Etiqueta flotante, como la de `TextField`. */
    label: string;
    options: readonly SelectOption[];
    /** Valor (id) de la opción elegida. Controlado: el campo siempre muestra lo que dice `value`. */
    value: string;
    /** Se llama al elegir una opción distinta de la actual. */
    onChange: (value: string) => void;
    /** Texto que se ve mientras no hay nada elegido. */
    placeholder?: string;
    /** Agrega una primera opción «sin valor» (por ejemplo «Todos») que se elige con valor `''`. */
    emptyOption?: string;
    /** Marca el campo con error y muestra `helperText` en rojo. */
    error?: boolean;
    helperText?: ReactNode;
    disabled?: boolean;
    /** Obligatorio: asterisco en la etiqueta y `aria-required`. */
    required?: boolean;
    /** Con nombre, el valor viaja en los formularios (campo oculto). */
    name?: string;
    id?: string;
    /** `md`: 56 px. `sm`: 40 px, con la etiqueta a la vista. */
    size?: FieldSize;
    /** La etiqueta queda sólo para lectores de pantalla. */
    hideLabel?: boolean;
    /** @deprecated Es `size="sm" hideLabel`. */
    compact?: boolean;
    /** Clases del contenedor (ancho, margen). */
    className?: string;
}
/**
 * Campo de selección con lista desplegable, como el Select de MUI que usa DEVA y el de Radix/shadcn de Nexus. Es un
 * botón (`role="combobox"`) y una lista en un portal fijo que ninguna tabla ni diálogo recorta.
 *
 * - Teclado: Enter, Espacio y las flechas abren; flechas, Inicio/Fin y RePág/AvPág mueven (saltean las
 *   deshabilitadas, las flechas dan la vuelta); Enter o Espacio eligen; escribir letras busca; Escape cierra sin
 *   cerrar el diálogo de afuera; Tab cierra.
 * - El foco queda siempre en el botón (la opción resaltada va en `aria-activedescendant`).
 */
declare function Select({ label, options, value, onChange, placeholder, emptyOption, error, helperText, disabled, name, id, required, size: sizeProp, hideLabel: hideLabelProp, compact, className, }: SelectProps): react.JSX.Element;

interface TabItem {
    id: string;
    label: string;
    disabled?: boolean;
    /** Ícono decorativo antes del nombre. */
    icon?: ReactNode;
    /** Insignia al lado del nombre (por ejemplo la cantidad de pendientes). El cero se muestra, salvo con `boxed`. */
    badge?: ReactNode;
    /** Contador de pendientes; con 0 no se ve. */
    count?: number;
}
interface TabsProps {
    /** Nombre del grupo de pestañas para lectores de pantalla («Paciente»). */
    label: string;
    tabs: readonly TabItem[];
    /** Id de la pestaña elegida. Controlado. */
    value: string;
    onChange: (id: string) => void;
    /**
     * `auto`: las flechas eligen la pestaña a la que llegan (el valor por defecto de Radix y MUI).
     * `manual`: las flechas sólo mueven el foco y se elige con Enter o Espacio.
     */
    activation?: 'auto' | 'manual';
    orientation?: 'horizontal' | 'vertical';
    /** `boxed`: el recuadro de Configuraciones y Facturación de DEVA, con la elegida llena. */
    variant?: 'line' | 'boxed';
    /** Contenido de la pestaña elegida (dentro de su `tabpanel`). Alternativa a los hijos `TabPanel`. */
    renderPanel?: (tab: TabItem) => ReactNode;
    /** Paneles como hijos: `<TabPanel value="id">…</TabPanel>`. */
    children?: ReactNode;
    /** Clases del contenedor (ancho, margen). */
    className?: string;
}
/** Panel de una pestaña, para usar como hijo de `Tabs`: sólo se dibuja el de la pestaña elegida. */
declare function TabPanel({ value, children, className }: {
    value: string;
    children?: ReactNode;
    className?: string;
}): react.JSX.Element | null;
/**
 * Pestañas de la familia DEVA, con el patrón WAI-ARIA que siguen las de MUI (DEVA) y Radix (Nexus): `tablist`,
 * `tab` y `tabpanel` enlazados, una sola pestaña en el orden del Tab (roving tabindex), flechas, Inicio y Fin que
 * saltean las deshabilitadas y dan la vuelta, y activación automática (o manual con `activation="manual"`).
 */
declare function Tabs({ label, tabs, value, onChange, activation, orientation, variant, renderPanel, children, className, }: TabsProps): react.JSX.Element;

interface MenuItem {
    id: string;
    label: string;
    /** Ícono decorativo antes del texto. */
    icon?: ReactNode;
    /** Se llama al elegir la acción; el menú ya se cerró y el foco ya volvió a donde estaba. */
    onSelect: () => void;
    disabled?: boolean;
    /** `danger`: acción destructiva (ícono y texto). `warn` y `ok` sólo pintan el ícono. */
    tone?: 'danger' | 'warn' | 'ok';
    /** Segunda línea chica: un detalle, o por qué está apagada. */
    description?: string;
    /** Atajo a la derecha. Sólo se muestra y se anuncia: la tecla la maneja la app. */
    shortcut?: string;
    /** La vuelve una opción marcable; `true` lleva tilde. */
    selected?: boolean;
}
/** Título de un grupo: las acciones que siguen, hasta otro título o un separador, quedan en ese grupo. */
interface MenuLabel {
    type: 'label';
    label: string;
}
/** Un elemento del menú: una acción, el título de un grupo o la línea `'separator'`. */
type MenuEntry = MenuItem | MenuLabel | 'separator';

/** Lo que hay que ponerle al botón propio de `renderTrigger`. */
interface MenuTriggerProps {
    ref: Ref<HTMLButtonElement>;
    id: string;
    'aria-haspopup': 'menu';
    'aria-expanded': boolean;
    'aria-controls': string | undefined;
    disabled: boolean;
    onClick: (event: MouseEvent) => void;
    onKeyDown: (event: KeyboardEvent) => void;
    onKeyUp: (event: KeyboardEvent) => void;
}
interface MenuProps {
    /** Lo que se ve en el botón que abre el menú («Más», un ícono). Se pasa esto o `renderTrigger`. */
    trigger?: ReactNode;
    /** Para abrirlo con un `Button` o un `IconButton`. */
    renderTrigger?: (props: MenuTriggerProps) => ReactElement;
    /** Nombre del botón para lectores de pantalla; hace falta si el botón sólo tiene un ícono. */
    triggerLabel?: string;
    items: readonly MenuEntry[];
    /** Cabecera fija arriba: sobre qué se está actuando («Orden 245»). */
    header?: ReactNode;
    /** Con qué borde del botón se alinea la lista. */
    align?: 'start' | 'end';
    /** Ancho de la lista en px; sin él, el del contenido. */
    width?: number;
    disabled?: boolean;
    /** Clases del botón. */
    triggerClassName?: string;
}
/**
 * Menú desplegable de acciones, como el Menu de MUI que usa DEVA y el DropdownMenu de Radix/shadcn de Nexus. La
 * lista cuelga del body en una posición fija (ninguna tabla ni diálogo la recorta).
 *
 * - Abre con clic, Enter, Espacio o ArrowDown (ArrowUp abre en la última acción). El foco entra a la lista.
 * - Flechas (dan la vuelta), Inicio/Fin y escribir letras mueven el foco y saltean separadores y deshabilitadas.
 * - Enter, Espacio o un clic ejecutan y cierran; el foco vuelve al botón antes de correr la acción.
 * - Escape cierra (sin cerrar el diálogo de afuera) y devuelve el foco al botón; Tab cierra y sigue desde el botón;
 *   un clic afuera cierra.
 */
declare function Menu({ trigger, renderTrigger, triggerLabel, items, header, align, width, disabled, triggerClassName, }: MenuProps): react.JSX.Element;

interface ContextMenuProps {
    items: readonly MenuEntry[];
    /** Nombre accesible del menú («Pacientes»). */
    label: string;
    header?: ReactNode;
    /** Ancho de la lista en px. */
    width?: number;
    /** Apagado: queda el menú del navegador. */
    disabled?: boolean;
    /** Avisa cuando se abre y se cierra (el menú lateral no se pliega mientras está abierto). */
    onOpenChange?: (open: boolean) => void;
    /** Sobre qué se hace clic derecho (un link del menú lateral). */
    children: ReactNode;
}
/**
 * Menú de clic derecho (también con la tecla Menú o Mayús+F10), con la misma lista que `Menu`. Se abre en el punto del
 * mouse, o junto al elemento si vino del teclado, sin salirse de la ventana.
 */
declare function ContextMenu({ items, label, header, width, disabled, onOpenChange, children, }: ContextMenuProps): react.JSX.Element;

interface PaginationProps {
    /** Página actual, desde 1. Controlado. */
    page: number;
    /** Sin esto sale de `total` y `pageSize`. */
    pageCount?: number;
    onChange: (page: number) => void;
    /** `pages`: con los números. `simple`: sólo flechas y resumen, como las tablas de DEVA. */
    variant?: 'pages' | 'simple';
    /** Botones «Primera página» y «Última página». */
    showFirstLast?: boolean;
    /** Páginas vecinas de la actual a cada lado. */
    siblingCount?: number;
    /** Páginas que se muestran siempre en cada punta. */
    boundaryCount?: number;
    /** Con `pageSize` y `total` se muestra el resumen «1–25 de 130». */
    pageSize?: number;
    /** `-1`: no se sabe cuántos hay («1–25 de más de 25», sin números ni «Última»). */
    total?: number;
    /** Sin `total` ni `pageCount`: si hay una página siguiente. */
    hasNext?: boolean;
    /** Con dos o más (y `onPageSizeChange`) se puede elegir cuántas filas se ven. */
    pageSizeOptions?: readonly number[];
    onPageSizeChange?: (size: number) => void;
    /** Apaga todos los botones (mientras carga). */
    disabled?: boolean;
    /** Clases del `nav`. */
    className?: string;
}
/**
 * Paginador de la familia DEVA: el de MUI y shadcn (con números) y el pie de las tablas (`simple`), dentro de un
 * `nav` «Paginación». La página actual lleva `aria-current="page"` y tocarla no avisa. El resumen se anuncia al
 * cambiar.
 */
declare function Pagination({ page, pageCount, onChange, variant, showFirstLast, siblingCount, boundaryCount, pageSize, total, hasNext, pageSizeOptions, onPageSizeChange, disabled, className, }: PaginationProps): react.JSX.Element;

interface DividerProps extends HTMLAttributes<HTMLElement> {
    /** `vertical`: en una fila flex se estira solo. No lleva texto. */
    orientation?: 'horizontal' | 'vertical';
    /** Con texto, el texto es un encabezado de ese nivel (título de sección de un formulario). */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    /** `start`: el texto va al principio, con una sola línea a la derecha. */
    align?: 'center' | 'start';
}
/** Línea divisoria, sola o con un texto en el medio. Sin márgenes propios. */
declare function Divider({ orientation, headingLevel, align, className, children, ...props }: DividerProps): react.JSX.Element;

interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
    /** Nombre accesible de la barra (y título, con `showLabel`). */
    label: string;
    /** Muestra `label` arriba a la izquierda. */
    showLabel?: boolean;
    /** Sin valor la barra es indeterminada. */
    value?: number;
    max?: number;
    /** Texto del avance («12/40 cargados»): se ve a la derecha y lo lee el lector de pantalla. */
    valueText?: string;
    tone?: 'action' | 'ok' | 'warn' | 'danger';
    /** Alto: 2, 4 u 8 px. */
    size?: 'xs' | 'sm' | 'md';
}
/** Barra de avance, con valor o indeterminada. */
declare function ProgressBar({ label, showLabel, value, max, valueText, tone, size, className, ...props }: ProgressBarProps): react.JSX.Element;

interface CounterBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    count: number | null | undefined;
    /** De acá para arriba se muestra «99+». */
    max?: number;
    showZero?: boolean;
    tone?: 'danger' | 'action' | 'warn' | 'neutral';
    /** Puntito sin número. */
    dot?: boolean;
    /** Lo que lee el lector de pantalla en lugar del número («3 comunicados sin leer»). */
    label?: string;
    /** El botón de adentro ya dice el número: no se anuncia. */
    decorative?: boolean;
    /** Con hijos, la cuenta va montada en la esquina de arriba a la derecha. */
    children?: ReactNode;
}
/** Cuenta de pendientes (el `Badge` de MUI): sobre un botón, o suelta en un menú o una pestaña. */
declare function CounterBadge({ count, max, showZero, tone, dot, label, decorative, children, className, ...props }: CounterBadgeProps): react.JSX.Element | null;

interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
    /** Nombre completo: de acá salen las iniciales, el color y el nombre accesible. */
    name: string;
    src?: string;
    /** 28, 36 o 48 px. */
    size?: 'sm' | 'md' | 'lg';
    /** El nombre ya está escrito al lado: no se anuncia. */
    decorative?: boolean;
}
/** Círculo de una persona: foto o iniciales, con un color estable según el nombre. */
declare function Avatar({ name, src, size, decorative, className, ...props }: AvatarProps): react.JSX.Element;

interface KbdProps extends HTMLAttributes<HTMLElement> {
    /** Combinación de teclas, en orden («Ctrl», «K»). Sin esto se muestra `children`. */
    keys?: readonly string[];
}
/** Tecla de un atajo. En un botón va en `endIcon`, que es decorativo: el nombre del botón sigue siendo la acción. */
declare const Kbd: react.ForwardRefExoticComponent<KbdProps & react.RefAttributes<HTMLElement>>;

interface DevaLoaderProps extends HTMLAttributes<HTMLSpanElement> {
    /** Lado en px del círculo de carga que reemplaza. Hasta 24, sólo los puntos. */
    size?: number;
    /** `inherit`: el color del texto (adentro de un botón lleno). */
    tone?: 'action' | 'ok' | 'warn' | 'danger' | 'inherit';
    /** Nombre accesible. */
    label?: string;
    /** Imágenes del logo (la librería no las trae): se importan de `deva-design/assets`. */
    logos?: {
        blue: string;
        white: string;
    };
}
/** Indicador de carga de DEVA: tres puntos que laten y, si es grande, el logo. */
declare const DevaLoader: react.ForwardRefExoticComponent<DevaLoaderProps & react.RefAttributes<HTMLSpanElement>>;

interface LoadingOverlayProps extends HTMLAttributes<HTMLDivElement> {
    active: boolean;
    /** Qué se está haciendo («Cargando órdenes»). */
    label?: string;
    logos?: DevaLoaderProps['logos'];
    /** Espera antes de mostrarlo, en ms: una carga corta no parpadea. */
    delay?: number;
    /** Tapa toda la ventana; `children` va adentro del panel, debajo del indicador. */
    fullScreen?: boolean;
    children?: ReactNode;
}
/**
 * Carga sobre una parte de la pantalla: el contenido se queda a la vista, atenuado, y no se puede tocar ni enfocar.
 * Con `fullScreen` tapa toda la ventana.
 */
declare function LoadingOverlay({ active, label, logos, delay, fullScreen, className, children, ...props }: LoadingOverlayProps): react.JSX.Element | null;

/** Por qué se pidió cerrar: Escape, un clic afuera o el foco que se fue (Tab). */
type PopoverCloseReason = 'escape' | 'outside' | 'blur';
interface PopoverProps {
    open: boolean;
    onClose: (reason: PopoverCloseReason) => void;
    /** El botón (o lo que sea) del que cuelga. */
    anchorRef: {
        current: HTMLElement | null;
    };
    /** Nombre accesible; o `labelledBy` con el id de un título de adentro. */
    label?: string;
    labelledBy?: string;
    side?: FloatingSide;
    align?: FloatingAlign;
    /** Separación con el botón, en px. */
    offset?: number;
    /** Ancho en px; sin él, el del contenido hasta 380. Nunca más que la ventana. */
    width?: number;
    /** Qué toma el foco al abrir: lo primero que lo reciba, la ventanita o un elemento. */
    initialFocus?: 'first' | 'panel' | {
        current: HTMLElement | null;
    };
    /** Sin animación (abierta con el teclado). */
    instant?: boolean;
    id?: string;
    className?: string;
    children?: ReactNode;
}
/**
 * Ventanita anclada a un botón, con cualquier contenido (el `Popover` de MUI). Es un diálogo **no modal**: se cierra
 * con Escape, con un clic afuera o cuando el foco se va a otro lado, y devuelve el foco al botón.
 *
 * Antes de abrir un `Dialog` desde su contenido hay que cerrarla: queda en una capa más alta y lo taparía.
 */
declare function Popover({ open, onClose, anchorRef, label, labelledBy, side, align, offset, width, initialFocus, instant, id, className, children, }: PopoverProps): react.ReactPortal | null;
/** Estado de una ventanita y lo que hay que ponerle al botón y a la `Popover`. */
declare function usePopover({ defaultOpen }?: {
    defaultOpen?: boolean;
}): {
    open: boolean;
    setOpen: (open: boolean) => void;
    triggerProps: {
        ref: react.RefObject<HTMLButtonElement>;
        onClick: (event: MouseEvent) => void;
        'aria-haspopup': "dialog";
        'aria-expanded': boolean;
        'aria-controls': string | undefined;
    };
    popoverProps: {
        id: string;
        open: boolean;
        onClose: (_reason?: PopoverCloseReason) => void;
        anchorRef: react.RefObject<HTMLButtonElement>;
        instant: boolean;
    };
};

interface SplitButtonOption {
    id: string;
    label: string;
    onAction: () => void;
    disabled?: boolean;
    /** Por qué está apagada: se ve en el menú y, si es la elegida, sobre el botón. */
    disabledReason?: string;
    /** Sólo se muestra: la tecla la maneja la app. */
    shortcut?: string;
}
interface SplitButtonProps {
    /** Nombre del conjunto («Formas de guardar»). */
    label: string;
    options: readonly SplitButtonOption[];
    /** `id` de la opción elegida, para controlarla desde afuera. */
    value?: string;
    onValueChange?: (id: string) => void;
    loading?: boolean;
    loadingLabel?: string;
    disabled?: boolean;
    variant?: ButtonVariant;
    tone?: ButtonTone;
    size?: ButtonSize;
    /** Para ubicarlo. */
    className?: string;
}
/** Botón partido: el grande ejecuta la opción elegida y la flecha abre el menú para elegir otra (no la ejecuta). */
declare function SplitButton({ label, options, value, onValueChange, loading, loadingLabel, disabled, variant, tone, size, className, }: SplitButtonProps): react.JSX.Element | null;

interface VariationProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    value: number | null | undefined;
    unit?: '%' | 'pts';
    /** Subir es malo (órdenes anuladas). */
    invert?: boolean;
    /** Contra qué se compara («vs. mes anterior»). */
    label?: string;
    decimals?: number;
}
/** Cuánto subió o bajó algo, con flecha y color; el lector de pantalla lo oye en palabras. */
declare function Variation({ value, unit, invert, label, decimals, className, ...props }: VariationProps): react.JSX.Element;

interface StatCardProps extends Omit<CardProps, 'title' | 'padding' | 'as' | 'interactive' | 'highlighted'> {
    title: string;
    value: ReactNode;
    /** Aclaración debajo del número. */
    hint?: ReactNode;
    /** Letra chica al final. */
    footnote?: ReactNode;
    variations?: readonly VariationProps[];
    icon?: ReactNode;
    /** Color del cuadradito del ícono. */
    tone?: 'action' | 'ok' | 'warn' | 'danger' | 'neutral';
    /** Borde de acción: el número principal (el total de la caja). */
    highlighted?: boolean;
    /** Número de 20 o 28 px. */
    size?: 'sm' | 'md';
    loading?: boolean;
    /** Texto en lugar del número. */
    error?: string;
}
/** Tarjeta de un número, con su variación contra otro período. Con `onClick`, toda la tarjeta es un botón. */
declare function StatCard({ title, value, hint, footnote, variations, icon, tone, size, highlighted, loading, error, onClick, className, children, ...props }: StatCardProps): react.JSX.Element;

interface StatGridProps extends HTMLAttributes<HTMLDivElement> {
    /** Nombre del conjunto («Caja del día»). */
    label?: string;
    /** Ancho mínimo de cada tarjeta, en px. */
    minWidth?: number;
}
/** Grilla que acomoda sola las tarjetas de números según el ancho disponible. */
declare function StatGrid({ label, minWidth, className, style, ...props }: StatGridProps): react.JSX.Element;

interface SettingsCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
    icon?: ReactNode;
    title: string;
    description?: ReactNode;
    /** Con esto aparece el lápiz mientras no se está editando. */
    onStartEdit?: () => void;
    editing?: boolean;
    /** Otra cosa a la derecha del título. */
    actions?: ReactNode;
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    children?: ReactNode;
}
/** Tarjeta de una sección de Configuraciones, con su lápiz para editar. */
declare function SettingsCard({ icon, title, description, onStartEdit, editing, actions, headingLevel, children, ...props }: SettingsCardProps): react.JSX.Element;

interface ListProps extends HTMLAttributes<HTMLUListElement> {
    /** Nombre accesible de la lista. */
    label: string;
    /** Filas más bajas. */
    dense?: boolean;
    /** Línea entre filas. */
    dividers?: boolean;
    /** Qué se ve sin ítems. */
    empty?: ReactNode;
    /** Alto máximo, con scroll propio. */
    maxHeight?: number | string;
    children?: ReactNode;
}
/** Lista de filas (`ListItem`), sueltas o en grupos (`ListGroup`). */
declare function List({ label, dense, dividers, empty, maxHeight, children, className, style, ...props }: ListProps): react.JSX.Element;

interface ListItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'onClick'> {
    primary: ReactNode;
    secondary?: ReactNode;
    /** Ícono, `Avatar` o miniatura. */
    start?: ReactNode;
    /** Texto o insignia al final; forma parte de la fila. */
    end?: ReactNode;
    /** Botones al final, al lado de la fila (no adentro). */
    actions?: ReactNode;
    selected?: boolean;
    disabled?: boolean;
    /** Toda la fila es un botón. */
    onClick?: (event: MouseEvent) => void;
    /** Toda la fila es un link. */
    href?: string;
    /** Para dibujar el link con el router de la app: hay que pasarle todas las props. */
    renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactElement;
    /** Con esto y `onCheckedChange`, toda la fila es la etiqueta de una casilla. */
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    indeterminate?: boolean;
    /** Corta el texto largo con puntos en lugar de bajar de renglón. */
    noWrap?: boolean;
}
declare function ListItem({ primary, secondary, start, end, actions, selected, disabled, onClick, href, renderLink, checked, onCheckedChange, indeterminate, noWrap, className, ...props }: ListItemProps): react.JSX.Element;

interface ListGroupProps extends LiHTMLAttributes<HTMLLIElement> {
    /** Título del grupo; queda pegado arriba al scrollear. */
    label: string;
    children?: ReactNode;
}
/** Grupo de filas con título, adentro de un `List`. */
declare function ListGroup({ label, children, ...props }: ListGroupProps): react.JSX.Element;

interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    title: ReactNode;
    /** Al lado del título, apagada. */
    description?: ReactNode;
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** `card`: recuadro. `plain`: sólo un botón de texto. */
    variant?: 'card' | 'plain';
    /** El contenido queda montado (oculto) al cerrar: no se pierde lo escrito. */
    keepMounted?: boolean;
    /** Pone el botón adentro de un encabezado de ese nivel. */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    disabled?: boolean;
    children?: ReactNode;
}
/** Bloque que se pliega. */
declare function Accordion({ title, description, defaultOpen, open, onOpenChange, variant, keepMounted, headingLevel, disabled, children, className, ...props }: AccordionProps): react.JSX.Element;

/** Varios `Accordion` en un solo recuadro, con líneas entre medio. Cada uno se abre por su cuenta. */
declare function AccordionGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;

interface StepperStep {
    id: string;
    label: string;
    /** Reemplaza al número del círculo. */
    icon?: ReactNode;
    description?: string;
    error?: boolean;
}
interface StepperProps extends HTMLAttributes<HTMLDivElement> {
    steps: readonly StepperStep[];
    /** Índice del paso actual; igual a la cantidad de pasos: todos hechos. */
    active: number;
    /** Nombre de la lista («Pasos para enviar a BIOSIES»). */
    label: string;
}
/** Muestra en qué paso se está. No se navega con él. En menos de 480 px queda «Paso 2 de 4». */
declare function Stepper({ steps, active, label, className, ...props }: StepperProps): react.JSX.Element;

interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** `error` se anuncia como alerta; el resto, sin interrumpir. */
    tone?: AlertProps['tone'];
    /** Por defecto `soft`; flotante, `solid`. */
    variant?: AlertProps['variant'];
    title?: ReactNode;
    children: ReactNode;
    /** Botones a la derecha. */
    actions?: ReactNode;
    onClose?: () => void;
    closeLabel?: string;
    /** `top`: en la página. `bottom`: fijo abajo. `floating`: fijo abajo al centro. */
    placement?: 'top' | 'bottom' | 'floating';
    /** Barra fina de avance pegada al borde; sin `value`, indeterminada. */
    progress?: {
        value?: number;
        label: string;
    };
}
/** Aviso de toda la aplicación (licencia vencida, versión distinta, descarga de una actualización). */
declare function Banner({ tone, variant, title, children, actions, onClose, closeLabel, placement, progress, className, ...props }: BannerProps): react.JSX.Element;

interface PageHeaderBackLink {
    /** A dónde vuelve («Volver a Órdenes»). */
    label: string;
    href?: string;
    onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}
interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title: string;
    subtitle?: ReactNode;
    /** Acciones principales de la pantalla (arriba a la derecha). */
    actions?: ReactNode;
    backLink?: PageHeaderBackLink;
    /** Para dibujar el link de volver con el router de la app: hay que pasarle todas las props. */
    renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => ReactElement;
    /** Al lado del título (una insignia). */
    titleAdornment?: ReactNode;
    /** `sm`: menos margen, para pantallas de trabajo de alto fijo. */
    size?: 'md' | 'sm';
}
/** Cabecera de una pantalla: el título sobre el fondo, una línea de apoyo y las acciones a la derecha. */
declare function PageHeader({ title, subtitle, actions, backLink, renderLink, titleAdornment, size, className, ...props }: PageHeaderProps): react.JSX.Element;

interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title?: ReactNode;
    description?: ReactNode;
    /** Botones a la derecha del título. */
    actions?: ReactNode;
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    /** Relleno: 24 px (`md`), 16 px (`sm`) o ninguno (una tabla de borde a borde). */
    padding?: 'none' | 'sm' | 'md';
    children?: ReactNode;
}
/** Superficie de un formulario o de un bloque de trabajo, con un título chico alineado a la izquierda. */
declare function Section({ title, description, actions, headingLevel, padding, className, children, ...props }: SectionProps): react.JSX.Element;

interface FilterBarProps extends Omit<HTMLAttributes<HTMLElement>, 'onSubmit'> {
    /** Los filtros. En tamaño `sm` (40 px), que es el alto al que se acomodan los botones. */
    children: ReactNode;
    /** Cuántos filtros no están en su valor inicial (sin esto no hay «Limpiar»). */
    changedFilters?: number;
    /** Vuelve todos los filtros a sus valores iniciales. */
    onClear?: () => void;
    /** «Consultar», «Calcular» o «Actualizar». Con `onSubmit`, va con `type="submit"`. */
    primaryAction?: ReactNode;
    /** Acciones de la pantalla (exportar), a la derecha. */
    actions?: ReactNode;
    /** Con esto es un formulario de búsqueda y Enter en cualquier campo consulta. */
    onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}
/** Barra de filtros que son la consulta (Estadísticas, Facturación): quedan siempre a la vista. */
declare function FilterBar({ children, changedFilters, onClear, primaryAction, actions, onSubmit, onKeyDown, className, ...props }: FilterBarProps): react.JSX.Element;

interface ErrorStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    message: ReactNode;
    onRetry?: () => void;
    /** Mientras vuelve a pedir: el botón muestra el spinner y no se puede apretar. */
    retrying?: boolean;
    /** `sm` es más bajo (adentro de una ficha o de una tarjeta). */
    size?: 'md' | 'sm';
}
/** No se pudo cargar: el motivo y «Reintentar». */
declare function ErrorState({ message, onRetry, retrying, size, ...props }: ErrorStateProps): react.JSX.Element;

interface DetailHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title: ReactNode;
    subtitle?: ReactNode;
    /** Junto al título (un chip, una marca). */
    titleAdornment?: ReactNode;
    /** Botones de texto («Editar», «Historia clínica»), en una fila debajo del nombre. */
    actions?: ReactNode;
    /** Íconos propios antes de «Cerrar». */
    navigation?: ReactNode;
    /** Con cualquiera de los dos aparecen ‹ ›; el que falta queda apagado (es la punta de la lista). */
    onPrevious?: () => void;
    onNext?: () => void;
    onClose?: () => void;
    /** Para llevar el foco al título al abrir la ficha. */
    titleRef?: Ref<HTMLHeadingElement>;
    /** `id` del título, para nombrar con él a la ficha. */
    titleId?: string;
}
/** Cabecera de la ficha lateral: título, una línea de apoyo, acciones, ‹ › y «Cerrar». */
declare function DetailHeader({ title, subtitle, titleAdornment, actions, navigation, onPrevious, onNext, onClose, titleRef, titleId, className, ...props }: DetailHeaderProps): react.JSX.Element;

type DetailDrawerProps = Pick<DetailHeaderProps, 'title' | 'subtitle' | 'titleAdornment' | 'actions' | 'navigation' | 'onPrevious' | 'onNext' | 'titleRef'> & {
    open: boolean;
    /** Se llama cuando la persona pide cerrar, con el motivo. Cerrarlo de verdad es cosa del padre. */
    onClose: (reason: ModalCloseReason) => void;
    /**
     * `temporary`: con fondo oscuro, el foco adentro y clic afuera cierra. `persistent`: sin fondo, la lista de atrás
     * sigue usable y otro clic cambia de ficha.
     */
    variant?: 'temporary' | 'persistent';
    /** Sólo `persistent`: píxeles libres arriba (la barra de la aplicación; en DEVA, 60). */
    topOffset?: number;
    /** En píxeles; nunca más que la ventana, y en menos de 640 px ocupa todo. */
    width?: number;
    /** Con la cabecera a la vista, un esqueleto en lugar del contenido. */
    loading?: boolean;
    /** Fijo abajo. */
    footer?: ReactNode;
    /** Qué ficha se ve (su id): al cambiar, el contenido vuelve arriba. */
    contentKey?: string | number;
    children?: ReactNode;
    className?: string;
};
/** Ficha lateral de detalle: 460 px a la derecha, la cabecera común y el contenido con su propio scroll. */
declare function DetailDrawer({ open, variant, ...props }: DetailDrawerProps): react.JSX.Element | null;

interface DetailSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title: ReactNode;
    /** Botón chico a la derecha del título. */
    action?: ReactNode;
    children: ReactNode;
}
/** Sección de la ficha lateral: título chico y su contenido. */
declare function DetailSection({ title, action, children, className, ...props }: DetailSectionProps): react.JSX.Element;

interface DetailItem {
    label: string;
    /** Sin valor (o vacío) se ve «—». */
    value?: ReactNode;
    /** Ocupa las dos columnas (una dirección, un comentario). */
    wide?: boolean;
}
interface DetailListProps extends HTMLAttributes<HTMLDListElement> {
    items: readonly DetailItem[];
    columns?: 1 | 2;
}
/** Los datos de una ficha: el nombre del dato chico y el valor debajo. */
declare function DetailList({ items, columns, className, ...props }: DetailListProps): react.JSX.Element;

interface NavItem {
    id: string;
    label: string;
    href: string;
    icon?: ReactNode;
    badge?: number;
    /** Qué cuenta el aviso: «3 pedidos por resolver». */
    badgeLabel?: string;
    /** Menú de clic derecho (sólo en `SideNav`). */
    menu?: MenuEntry[];
}
interface NavGroup {
    id: string;
    label: string;
    icon?: ReactNode;
    items: NavItem[];
}
type NavEntry = NavItem | NavGroup | 'separator';
/** Todo lo que hay que ponerle al link propio de `renderLink`. */
interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    className: string;
    children: ReactNode;
    'data-nav-id': string;
}
/** Cómo dibuja cada app un link (su `NavLink`, o el que avisa si hay trabajo sin guardar). */
type RenderLink = (item: NavItem, props: NavLinkProps) => ReactElement;

/** `header` y `footer`: un nodo, o una función que sabe si el menú está angosto. */
type NavSlot = ReactNode | ((state: {
    collapsed: boolean;
}) => ReactNode);
interface SideNavProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** Nombre de la navegación («Menú principal»). */
    label: string;
    entries: readonly NavEntry[];
    activeId?: string;
    renderLink?: RenderLink;
    header?: NavSlot;
    footer?: NavSlot;
    /**
     * `hover` (DEVA): angosto, y se despliega al pasar el mouse o al entrar con el teclado. `fixed` (Nexus): siempre
     * abierto. `collapsed`: siempre angosto.
     */
    mode?: 'hover' | 'fixed' | 'collapsed';
    /** Ancho en px del modo `fixed`. */
    width?: number;
    pinned?: boolean;
    onPinnedChange?: (pinned: boolean) => void;
    /** Fijado, empuja el contenido. Sin esto queda flotando por encima, como en DEVA. */
    pinnedPushes?: boolean;
    openGroups?: readonly string[];
    onOpenGroupsChange?: (ids: string[]) => void;
}
/** Menú lateral de la familia DEVA. Sin router: la app dice cuál es el activo y cómo se dibuja un link. */
declare const SideNav: react.ForwardRefExoticComponent<SideNavProps & react.RefAttributes<HTMLElement>>;

interface MobileNavProps {
    open: boolean;
    /** Con `select` la persona eligió un ítem. */
    onClose: (reason: SheetCloseReason | 'select') => void;
    /** Título del panel y nombre de la navegación. */
    label?: string;
    entries: readonly NavEntry[];
    activeId?: string;
    renderLink?: RenderLink;
    header?: NavSlot;
    footer?: NavSlot;
}
/** El mismo menú de `SideNav` para pantallas angostas: un panel que entra desde la izquierda. */
declare function MobileNav({ open, onClose, label, entries, activeId, renderLink, header, footer, }: MobileNavProps): react.JSX.Element;

interface NavTabsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** Nombre de la navegación («Secciones»). */
    label: string;
    items: readonly NavItem[];
    activeId?: string;
    renderLink?: RenderLink;
    /** `mobile`: en el celular sólo el ícono, con el nombre para lectores de pantalla. */
    collapseLabels?: 'never' | 'mobile';
    variant?: 'pill' | 'underline';
    /** `vertical`: con el aspecto de las pestañas de Configuraciones de DEVA. */
    orientation?: 'horizontal' | 'vertical';
}
/** Secciones como links, en fila (la segunda barra del portal) o en columna. Es navegación, no un `tablist`. */
declare function NavTabs({ label, items, activeId, renderLink, collapseLabels, variant, orientation, className, ...rest }: NavTabsProps): react.JSX.Element;

interface TopBarProps extends HTMLAttributes<HTMLElement> {
    /** El `BrandLockup` de la app. */
    brand?: ReactNode;
    /** El centro. */
    children?: ReactNode;
    /** A la derecha. Sobre la barra azul: íconos, o `TopBarButton`; el texto chico blanco no llega al contraste. */
    actions?: ReactNode;
    /** Con esto aparece la hamburguesa en pantallas angostas. */
    onMenuClick?: () => void;
    /** Alto en px (DEVA usa 60). */
    height?: number;
    tone?: 'brand' | 'surface';
}
/** La barra de arriba de la familia DEVA. */
declare const TopBar: react.ForwardRefExoticComponent<TopBarProps & react.RefAttributes<HTMLElement>>;
interface TopBarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Ícono decorativo antes del texto. */
    startIcon?: ReactNode;
}
/** El botón blanco de la barra azul («Cerrar sesión»). */
declare const TopBarButton: react.ForwardRefExoticComponent<TopBarButtonProps & react.RefAttributes<HTMLButtonElement>>;

/** El nombre a mostrar de una cuenta: el primer dato que no esté vacío. */
declare function userLabel({ name, lastName, username, email, }: {
    name?: string;
    lastName?: string;
    username?: string;
    email?: string;
}): string;
interface UserBadgeProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick' | 'children'> {
    name: string;
    role?: string;
    /** Foto. */
    src?: string;
    onClick?: () => void;
    /** «Mi perfil», «Cerrar sesión». Con menú no se usa `onClick`. */
    menu?: MenuEntry[];
    /** `bar`: la pastilla blanca, para la barra azul. */
    tone?: 'bar' | 'surface';
    /** Sólo el avatar, con el nombre en un globito. */
    compact?: boolean;
}
/** Quién está usando la aplicación: en una PC compartida del laboratorio tiene que estar siempre a la vista. */
declare const UserBadge: react.ForwardRefExoticComponent<UserBadgeProps & react.RefAttributes<HTMLElement>>;

interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
    /** El `TopBar`. */
    topBar?: ReactNode;
    /** Aviso general, debajo de la barra. */
    banner?: ReactNode;
    secondaryBar?: ReactNode;
    /** El `SideNav`; en pantallas de menos de 768 px no se ve. */
    sideNav?: ReactNode;
    mobileNav?: ReactNode;
    /** Columna a la derecha. */
    aside?: ReactNode;
    footer?: ReactNode;
    /** `content` (DEVA): alto de la ventana y scrollea sólo `main`. `page` (Nexus, portal): scrollea la página. */
    scroll?: 'content' | 'page';
    mainRef?: Ref<HTMLElement>;
    mainId?: string;
    /** Cuando cambia (la ruta), vuelve arriba. */
    resetScrollKey?: unknown;
    /** Relleno de `main`: px o una medida CSS. */
    contentPadding?: number | string;
    /** Ancho máximo del contenido, centrado. */
    maxWidth?: number | string;
}
/** El marco de una aplicación de la familia DEVA: barras, menú, contenido y pie. */
declare const AppShell: react.ForwardRefExoticComponent<AppShellProps & react.RefAttributes<HTMLDivElement>>;

/**
 * Colores de categoría (series y tipos), aparte de los de estado. Validados en claro y oscuro, también para
 * daltonismo, **en este orden**: no cambiarlo ni sumar colores. Es la única excepción a «nada de hex».
 * No importa nada: lo usan el calendario y los gráficos.
 */
declare const CATEGORY_TONES: readonly ["blue", "orange", "teal", "amber", "violet", "pink"];
type CategoryTone = (typeof CATEGORY_TONES)[number];
/** Define `--deva-chart-1` a `--deva-chart-6`: va en el contenedor que las usa (la librería no trae hoja). */
declare const chartVars: string;
/** Color de la serie `i` (desde 0). De la séptima en adelante, el gris de «Otros»: nunca se repite un color. */
declare function chartColor(i: number): string;
/** Fondo suave (mezclado con la superficie) para texto en `deva-ink`. */
declare const CATEGORY_SOFT: Record<CategoryTone, string>;
/** Color de borde. */
declare const CATEGORY_BORDER: Record<CategoryTone, string>;
/** Relleno pleno: puntos y marcas, sin texto encima. */
declare const CATEGORY_SOLID: Record<CategoryTone, string>;

interface CalendarEvent {
    id: string;
    /** Día local, `YYYY-MM-DD`. */
    date: string;
    /** Último día (incluido), si dura más de uno. */
    end?: string;
    title: string;
    /** `id` de una de las categorías. */
    category: string;
    detail?: string;
    /** Todavía sin aprobar. */
    pending?: boolean;
}
interface CalendarCategory {
    id: string;
    /** Nombre en la leyenda y en el título del grupo («Feriados»). */
    label: string;
    /** Nombre delante de cada evento («Feriado: Navidad»). Sin él se usa `label`. */
    singular?: string;
    tone: CategoryTone;
    icon?: ReactNode;
}
/** Lo que hay en un día, contando los eventos de varios días que lo abarcan. */
declare function eventsOnDay<E extends CalendarEvent>(events: readonly E[], day: string): E[];

type CalendarView = 'month' | 'week';
interface RenderEventInfo {
    category: CalendarCategory | undefined;
    view: CalendarView;
    /** El día en el que se está dibujando. */
    date: string;
}

interface EventCalendarProps<E extends CalendarEvent> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    view: CalendarView;
    onViewChange: (view: CalendarView) => void;
    /** Día de referencia del período que se ve, `YYYY-MM-DD`. */
    date: string;
    onDateChange: (date: string) => void;
    events: readonly E[];
    /** El orden vale para la leyenda y para los eventos de un día. */
    categories: readonly CalendarCategory[];
    /** Clic, Enter o Espacio en un día. */
    onSelectDay?: (date: string) => void;
    selectedDay?: string;
    /** Los días quedan a la vista, atenuados, hasta que llega lo nuevo. */
    loading?: boolean;
    /** Se muestra en lugar de la grilla. */
    error?: ReactNode;
    onRetry?: () => void;
    /** Cuántos eventos se ven por día en el mes. */
    maxPerDay?: number;
    /** Para juntar los de un día («3 guardias»). */
    collapse?: (events: E[]) => E[];
    /** Con `onActiveCategoriesChange`, la leyenda además filtra. */
    activeCategories?: readonly string[];
    onActiveCategoriesChange?: (categories: string[]) => void;
    /** Botones de la app, a la derecha del título. */
    headerActions?: ReactNode;
    renderEvent?: (event: E, info: RenderEventInfo) => ReactNode;
}
/** Calendario de mes o semana con los eventos de la app. No sabe qué es cada categoría. */
declare function EventCalendar<E extends CalendarEvent>({ view, onViewChange, date, onDateChange, events, categories, onSelectDay, selectedDay, loading, error, onRetry, maxPerDay, collapse, activeCategories, onActiveCategoriesChange, headerActions, renderEvent, className, ...rest }: EventCalendarProps<E>): react.JSX.Element;

interface EventListProps<E extends CalendarEvent> extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Lo de un día (ver `eventsOnDay`). */
    events: readonly E[];
    categories: readonly CalendarCategory[];
    /** Nombre accesible de la lista. */
    label?: string;
    /** Botones de cada evento, al final de la fila. */
    renderActions?: (event: E) => ReactNode;
    emptyTitle?: ReactNode;
    emptyDescription?: ReactNode;
    emptyAction?: ReactNode;
}
/** Lo que hay en un día, agrupado por categoría. */
declare function EventList<E extends CalendarEvent>({ events, categories, label, renderActions, emptyTitle, emptyDescription, emptyAction, className, ...rest }: EventListProps<E>): react.JSX.Element;

interface BarListItem {
    id: string;
    label: string;
    value: number;
    /** Segunda línea, chica. */
    detail?: ReactNode;
    /** El renglón es un link. */
    href?: string;
}
interface BarListProps<T extends BarListItem = BarListItem> extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
    /** Nombre de la lista para lectores de pantalla. */
    label: string;
    /** En el orden en que se ven: la lista no los reordena. */
    items: readonly T[];
    format?: (value: number) => string;
    /** El valor que llena la barra. Por defecto, el mayor. */
    max?: number;
    /** Cuántos se ven antes de «Ver los N restantes». */
    limit?: number;
    color?: CategoryTone;
    /** El renglón entero es un botón. */
    onSelect?: (item: T) => void;
    empty?: string;
}
/** Ranking en renglones: nombre, barra y número. Sin recharts. */
declare function BarList<T extends BarListItem = BarListItem>({ label, items, format, max, limit, color, onSelect, empty, className, ...rest }: BarListProps<T>): react.JSX.Element;

export { Accordion, AccordionGroup, type AccordionProps, Alert, type AlertProps, AppShell, type AppShellProps, ArrowLeftIcon, AuthLayout, type AuthLayoutProps, Avatar, type AvatarProps, Badge, type BadgeProps, type BadgeTone, Banner, type BannerProps, BarList, type BarListItem, type BarListProps, BellIcon, BiochemistAutocomplete, type BiochemistAutocompleteProps, BrandLockup, type BrandLockupProps, Button, type ButtonProps, type ButtonSize, type ButtonStyleOptions, type ButtonTone, type ButtonVariant, CATEGORY_BORDER, CATEGORY_SOFT, CATEGORY_SOLID, CATEGORY_TONES, Calendar, type CalendarCategory, type CalendarEvent, CalendarIcon, type CalendarProps, type CalendarView, Card, CardContent, CardFooter, CardHeader, type CardHeaderProps, type CardProps, type CategoryTone, Cell, CheckCircleIcon, CheckIcon, Checkbox, type CheckboxProps, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon, ClockIcon, CloseIcon, type ColorMode, ColorModeSwitch, type ColorModeSwitchProps, Combobox, type ComboboxFieldProps, type ComboboxProps, type ComboboxSearch, ConfirmDialog, type ConfirmDialogProps, ContextMenu, type ContextMenuProps, CounterBadge, type CounterBadgeProps, DataTable, DataTableProps, type DateLimits, DatePicker, type DatePickerProps, DateRangeField, type DateRangeFieldProps, type DateRangeValue, DetailDrawer, type DetailDrawerProps, DetailHeader, type DetailHeaderProps, type DetailItem, DetailList, type DetailListProps, DetailSection, type DetailSectionProps, DevaLoader, type DevaLoaderProps, DiagnosisAutocomplete, type DiagnosisAutocompleteProps, Dialog, type DialogCloseReason, type DialogProps, Divider, type DividerProps, DoctorAutocomplete, type DoctorAutocompleteProps, DownloadIcon, EditIcon, EditableCell, type EditableCellProps, EmptyState, type EmptyStateProps, ErrorIcon, ErrorState, type ErrorStateProps, EventCalendar, type EventCalendarProps, EventList, type EventListProps, EyeIcon, FieldGroup, type FieldGroupProps, type FieldSize, FileDropzone, type FileDropzoneProps, FilterBar, type FilterBarProps, FilterIcon, FilterToolbar, type FilterToolbarProps, FirstPageIcon, type Holiday, IconButton, type IconButtonProps, InfoIcon, type InputChangeReason, InsuranceAutocomplete, type InsuranceAutocompleteProps, InsuranceMultiAutocomplete, type InsuranceMultiAutocompleteProps, Kbd, type KbdProps, LastPageIcon, List, ListGroup, type ListGroupProps, ListItem, type ListItemProps, ListPage, type ListPageProps, type ListProps, LoadingOverlay, type LoadingOverlayProps, LockIcon, type LoginCredentials, LoginForm, type LoginFormProps, Menu, type MenuEntry, MenuIcon, type MenuItem, type MenuLabel, type MenuProps, type MenuTriggerProps, MinusIcon, MobileNav, type MobileNavProps, MoneyField, type MoneyFieldProps, MonthField, type MonthFieldProps, type MonthLimits, MonthRangeField, type MonthRangeFieldProps, type MonthRangeValue, MoreIcon, MultiCombobox, type MultiComboboxProps, type NavEntry, type NavGroup, type NavItem, type NavLinkProps, type NavSlot, NavTabs, type NavTabsProps, NumberField, type NumberFieldProps, PageHeader, type PageHeaderBackLink, type PageHeaderProps, Pagination, type PaginationProps, PasswordField, type PasswordFieldProps, PasswordInput, type PasswordInputProps, PatientDniAutocomplete, type PatientDniAutocompleteProps, PlusIcon, Popover, type PopoverCloseReason, type PopoverProps, PrintIcon, ProgressBar, type ProgressBarProps, RadioGroup, type RadioGroupProps, type RadioOption, type RangePreset, RefreshIcon, type RenderEventInfo, type RenderLink, RowActions, type RowActionsProps, SearchField, type SearchFieldProps, SearchIcon, Section, type SectionProps, SegmentedControl, type SegmentedControlProps, type SegmentedOption, Select, type SelectOption, type SelectProps, SettingsCard, type SettingsCardProps, Sheet, type SheetCloseReason, type SheetProps, SideNav, type SideNavProps, Skeleton, SkeletonGroup, type SkeletonGroupProps, type SkeletonProps, SkeletonText, type SkeletonTextProps, Spinner, type SpinnerProps, SplitButton, type SplitButtonOption, type SplitButtonProps, StatCard, type StatCardProps, StatGrid, type StatGridProps, StatusDot, type StatusDotProps, Stepper, type StepperProps, type StepperStep, StudyAutocomplete, type StudyAutocompleteProps, type StudyEnterTools, StudyMultiAutocomplete, type StudyMultiAutocompleteProps, Switch, type SwitchProps, type TabItem, TabPanel, Tabs, type TabsProps, TextField, type TextFieldProps, Textarea, type TextareaProps, TimeField, type TimeFieldProps, type TimeLimits, TimeRangeField, type TimeRangeFieldProps, type TimeRangeValue, Tip, type TipProps, type ToastApi, type ToastOptions, type ToastPlacement, ToastProvider, type ToastProviderProps, type ToastTone, ToggleButton, type ToggleButtonProps, ToggleGroup, type ToggleGroupProps, type ToggleOption, Tooltip, type TooltipProps, TopBar, TopBarButton, type TopBarButtonProps, type TopBarProps, TrashIcon, UploadIcon, UserBadge, type UserBadgeProps, UserIcon, Variation, type VariationProps, WarnIcon, WorksheetAutocomplete, type WorksheetAutocompleteProps, type WorksheetEnterTools, WorksheetMultiAutocomplete, type WorksheetMultiAutocompleteProps, type Ymd, buttonClasses, chartColor, chartVars, dateError, dateRangeError, eventsOnDay, monthError, monthRangeError, timeError, timeRangeInfo, useComboboxText, usePopover, useToast, userLabel };
