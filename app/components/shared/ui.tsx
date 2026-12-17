'use client';

/*
 * GymStitch shared UI layer — built on Untitled UI React (untitledui.com/react).
 * Thin, app-friendly wrappers around the installed Untitled UI base components
 * so every screen uses the Untitled UI design system consistently.
 */

import type { ComponentType, HTMLAttributes, ReactNode } from 'react';
import { AlertTriangle, CheckCircle, InfoCircle, XClose } from '@untitled-ui/icons-react';
import { Button as UUButton, type ButtonProps as UUButtonProps } from '@/components/base/buttons/button';
import { ButtonUtility } from '@/components/base/buttons/button-utility';
import { TextField, InputBase } from '@/components/base/input/input';
import { HintText } from '@/components/base/input/hint-text';
import { Label } from '@/components/base/input/label';
import { Checkbox } from '@/components/base/checkbox/checkbox';
import { Toggle } from '@/components/base/toggle/toggle';
import { Badge, BadgeWithIcon, BadgeWithDot } from '@/components/base/badges/badges';
import type { BadgeColors } from '@/components/base/badges/badge-types';
import { Avatar } from '@/components/base/avatar/avatar';
import { Dropdown } from '@/components/base/dropdown/dropdown';
import { Tabs, TabList, Tab, TabPanel } from '@/components/application/tabs/tabs';
import { cx } from '@/utils/cx';

/* ------------------------------------------------------------------ */
/* Button                                                              */
/* ------------------------------------------------------------------ */

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'link'
  | 'destructive'
  | 'destructive-secondary'
  | 'destructive-tertiary';

const variantToColor: Record<ButtonVariant, NonNullable<UUButtonProps['color']>> = {
  primary: 'primary',
  secondary: 'secondary',
  tertiary: 'tertiary',
  link: 'link-color',
  destructive: 'primary-destructive',
  'destructive-secondary': 'secondary-destructive',
  'destructive-tertiary': 'tertiary-destructive',
};

export interface ButtonProps extends Omit<UUButtonProps, 'color' | 'isDisabled' | 'isLoading'> {
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  disabled,
  loading,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <UUButton
      color={variantToColor[variant]}
      isDisabled={disabled}
      isLoading={loading}
      className={cx(fullWidth && 'w-full', className)}
      {...(props as UUButtonProps)}
    >
      {children}
    </UUButton>
  );
}

export { UUButton, ButtonUtility };

/* ------------------------------------------------------------------ */
/* Inputs                                                              */
/* ------------------------------------------------------------------ */

export interface InputFieldProps {
  id?: string;
  name?: string;
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  autoComplete?: string;
  hint?: ReactNode;
  errorMessage?: string;
  icon?: ComponentType<HTMLAttributes<HTMLOrSVGElement>>;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  autoFocus?: boolean;
  inputMode?: 'text' | 'numeric' | 'tel' | 'email' | 'search' | 'url';
  maxLength?: number;
}

export function InputField({
  id,
  name,
  label,
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  onKeyDown,
  placeholder,
  type = 'text',
  required,
  disabled,
  readOnly,
  autoComplete,
  hint,
  errorMessage,
  icon,
  size = 'md',
  className,
  autoFocus,
  inputMode,
  maxLength,
}: InputFieldProps) {
  const invalid = Boolean(errorMessage);
  return (
    <TextField
      id={id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onChange={(v) =>
        onChange?.({ target: { value: v } } as React.ChangeEvent<HTMLInputElement>)
      }
      onBlur={() => onBlur?.()}
      onFocus={() => onFocus?.()}
      onKeyDown={(e) =>
        onKeyDown?.(e as unknown as React.KeyboardEvent<HTMLInputElement>)
      }
      type={type}
      isRequired={required}
      isDisabled={disabled}
      isReadOnly={readOnly}
      isInvalid={invalid}
      autoComplete={autoComplete}
      autoFocus={autoFocus}
      className={cx('w-full', className)}
      size={size}
    >
      {label ? <Label>{label}</Label> : null}
      <InputBase placeholder={placeholder} icon={icon} inputMode={inputMode} maxLength={maxLength} />
      {errorMessage ? (
        <HintText isInvalid>{errorMessage}</HintText>
      ) : hint ? (
        <HintText>{hint}</HintText>
      ) : null}
    </TextField>
  );
}

export interface TextareaFieldProps {
  id?: string;
  name?: string;
  label?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  disabled?: boolean;
  hint?: ReactNode;
  className?: string;
}

export function TextareaField({
  id,
  name,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  required,
  disabled,
  hint,
  className,
}: TextareaFieldProps) {
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      {label ? (
        <Label htmlFor={id} isRequired={required}>
          {label}
        </Label>
      ) : null}
      <textarea
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        disabled={disabled}
        className={cx(
          'w-full rounded-lg border border-border-default bg-bg-solid shadow-2xs-skeuomorphic px-3 py-2 text-sm text-primary placeholder:text-placeholder transition duration-100 ease-linear',
          'focus-visible:border-2 focus-visible:outline-none focus-visible:ring-0',
          'disabled:cursor-not-allowed disabled:opacity-70'
        )}
      />
      {hint ? <HintText>{hint}</HintText> : null}
    </div>
  );
}

export { Checkbox, Toggle, InputBase, Label, HintText, TextField };

/* ------------------------------------------------------------------ */
/* Surfaces                                                            */
/* ------------------------------------------------------------------ */

export function Card({
  children,
  className,
  as: As = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'form';
}) {
  return (
    <As
      className={cx(
        'rounded-xl border border-border-default bg-bg-container shadow-xs-skeuomorphic',
        className
      )}
    >
      {children}
    </As>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx('flex items-start justify-between gap-4 border-b border-border p-5', className)}>
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx('p-5', className)}>{children}</div>;
}

export function SectionTitle({
  title,
  subtitle,
  action,
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx('flex flex-wrap items-center justify-between gap-4', className)}>
      <div>
        <h2 className="text-xl font-semibold text-primary">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm text-tertiary">{subtitle}</p> : null}
      </div>
      {action ? <div className="flex items-center gap-2">{action}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Badges / Status                                                     */
/* ------------------------------------------------------------------ */

export type StatusTone = BadgeColors;

export function StatusBadge({
  children,
  tone = 'gray',
  dot = true,
  icon,
  className,
}: {
  children: ReactNode;
  tone?: StatusTone;
  dot?: boolean;
  icon?: ComponentType<{ className?: string }>;
  className?: string;
}) {
  if (icon) {
    return (
      <BadgeWithIcon color={tone} type="outline" iconLeading={icon} className={className}>
        {children}
      </BadgeWithIcon>
    );
  }
  if (dot) {
    return (
      <BadgeWithDot color={tone} type="outline" className={className}>
        {children}
      </BadgeWithDot>
    );
  }
  return (
    <Badge color={tone} type="outline" className={className}>
      {children}
    </Badge>
  );
}

export { Badge, BadgeWithIcon, BadgeWithDot, Avatar, Dropdown };

/* ------------------------------------------------------------------ */
/* Alert                                                               */
/* ------------------------------------------------------------------ */

export function Alert({
  variant = 'info',
  title,
  children,
  onClose,
  className,
}: {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: ReactNode;
  children?: ReactNode;
  onClose?: () => void;
  className?: string;
}) {
  const styles: Record<string, string> = {
    info: 'border-info-subtle_alt bg-info-primary',
    success: 'border-success-subtle_alt bg-success-primary',
    warning: 'border-warning-subtle_alt bg-warning-primary',
    error: 'border-error-subtle_alt bg-error-primary',
  };
  const icons: Record<string, ComponentType<{ className?: string }>> = {
    info: InfoCircle,
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertTriangle,
  };
  const Icon = icons[variant];
  return (
    <div
      role="alert"
      className={cx('relative flex gap-3 rounded-lg border p-4', styles[variant], className)}
    >
      <Icon className="size-5 shrink-0 text-secondary" />
      <div className="min-w-0">
        {title ? <p className="text-sm font-medium text-primary">{title}</p> : null}
        {children ? <div className="text-sm text-secondary">{children}</div> : null}
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 text-quaternary transition hover:text-secondary"
          aria-label="Dismiss"
        >
          <XClose className="size-4" />
        </button>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tabs                                                                */
/* ------------------------------------------------------------------ */

export { Tabs, TabList, Tab, TabPanel };

/* ------------------------------------------------------------------ */
/* Modal                                                               */
/* ------------------------------------------------------------------ */

export {
  DialogTrigger,
  ModalOverlay,
  Modal,
  Dialog,
} from '@/components/application/modals/modal';

/* ------------------------------------------------------------------ */
/* Pagination                                                          */
/* ------------------------------------------------------------------ */

export { PaginationPageDefault } from '@/components/application/pagination/pagination';

/* ------------------------------------------------------------------ */
/* Table helpers                                                       */
/* ------------------------------------------------------------------ */

export function TableShell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('overflow-x-auto rounded-xl border border-border-default bg-bg-container shadow-xs-skeuomorphic', className)}>
      {children}
    </div>
  );
}

export function Th({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <th
      scope="col"
      className={cx(
        'whitespace-nowrap border-b border-border px-4 py-3 text-left align-middle text-xs font-semibold uppercase tracking-wide text-tertiary',
        className
      )}
    >
      {children}
    </th>
  );
}

export function Td({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <td className={cx('border-b border-border px-4 py-3 align-middle text-sm text-primary last:border-r-0', className)}>
      {children}
    </td>
  );
}

/* ------------------------------------------------------------------ */
/* Spinner                                                             */
/* ------------------------------------------------------------------ */

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cx(
        'inline-block size-5 animate-spin rounded-full border-2 border-fg-disabled border-t-brand-solid',
        className
      )}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Empty state                                                         */
/* ------------------------------------------------------------------ */

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx('flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border-strong px-6 py-16 text-center', className)}>
      {Icon ? (
        <span className="flex size-12 items-center justify-center rounded-full border border-border bg-bg-elevated">
          <Icon className="size-6 text-tertiary" />
        </span>
      ) : null}
      <h3 className="text-base font-semibold text-primary">{title}</h3>
      {description ? <p className="max-w-sm text-sm text-tertiary">{description}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
