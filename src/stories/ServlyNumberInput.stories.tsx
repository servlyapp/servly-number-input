import { useState } from 'react';
import { Ruler } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ServlyNumberInput,
  type ServlyNumberInputDesignSystem,
  type ServlyNumberInputProps,
  type ServlyNumberInputSize,
  type ServlyNumberInputSuffixOption,
  type ServlyNumberInputTheme,
  type ServlyNumberInputValue,
} from '../index';

const metricSuffixes: ServlyNumberInputSuffixOption[] = [
  { value: 'px', type: 'metric', label: 'Pixels' },
  { value: 'rem', type: 'metric', label: 'REM' },
  { value: 'em', type: 'metric', label: 'EM' },
  { value: '%', type: 'metric', label: 'Percent' },
];

const designSystem: ServlyNumberInputDesignSystem = {
  id: 'servly-space',
  label: 'Servly spacing',
  presetMap: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 32,
    xl: 48,
    hero: 72,
  },
  defaultPreset: 'md',
  marker: 'S',
  metaLabel: 'Spacing token',
  libraries: [
    {
      id: 'servly-foundations',
      label: 'Servly foundations',
      symbol: 'spacing',
      groups: [
        {
          id: 'spacing',
          label: 'Spacing',
          tokens: [
            { value: 'xs', label: 'Extra small', numericValue: 4, metaLabel: '4', symbol: 'spacing' },
            { value: 'sm', label: 'Small', numericValue: 8, metaLabel: '8', symbol: 'spacing' },
            { value: 'md', label: 'Medium', numericValue: 16, metaLabel: '16', symbol: 'spacing' },
            { value: 'lg', label: 'Large', numericValue: 32, metaLabel: '32', symbol: 'spacing' },
          ],
        },
        {
          id: 'layout',
          label: 'Layout',
          tokens: [
            { value: 'xl', label: 'Section gap', numericValue: 48, metaLabel: '48', symbol: 'size' },
            { value: 'hero', label: 'Hero gap', numericValue: 72, metaLabel: '72', symbol: 'size' },
          ],
        },
      ],
    },
  ],
};

const designSystemSuffixes: ServlyNumberInputSuffixOption[] = [
  ...metricSuffixes,
  {
    value: designSystem.id,
    type: 'design-system',
    label: designSystem.label,
    marker: designSystem.marker,
    metaLabel: designSystem.metaLabel,
  },
];

const customTheme: ServlyNumberInputTheme = {
  mode: 'light',
  className: 'servly-storybook-custom-theme',
  tokens: {
    background: '#f7fbfa',
    backgroundHover: '#edf6f3',
    text: '#10231f',
    mutedText: '#5d716c',
    fieldBorder: '#a8bdb7',
    activeBorder: '#087f5b',
    accent: '#087f5b',
    tokenValueText: '#08634a',
    tokenIcon: '#087f5b',
    tokenIconHover: '#075f46',
    overlayBackground: '#ffffff',
    overlayBorder: '#c8d8d3',
    optionBackground: '#ffffff',
    optionHoverBackground: '#edf6f3',
    pickerRowHoverBackground: '#e5f4ef',
    selectedRing: '#087f5b',
  },
};

function ControlledNumberInput(props: ServlyNumberInputProps) {
  const [value, setValue] = useState<ServlyNumberInputValue | ''>(props.value ?? props.defaultValue ?? 0);

  return (
    <ServlyNumberInput
      {...props}
      value={value}
      onChange={(event) => {
        setValue(event.value);
        props.onChange?.(event);
      }}
    />
  );
}

function SizeScaleExample(props: ServlyNumberInputProps) {
  const sizes: ServlyNumberInputSize[] = ['xs', 'sm', 'md', 'lg'];
  const [values, setValues] = useState<Record<ServlyNumberInputSize, ServlyNumberInputValue>>({
    xs: 16,
    sm: 16,
    md: 16,
    lg: 16,
  });

  return (
    <div className="servly-storybook-size-grid">
      {sizes.map((size) => (
        <label className="servly-storybook-size-item" key={size}>
          <span className="servly-storybook-size-label">{size}</span>
          <ServlyNumberInput
            {...props}
            aria-label={`${size} number input`}
            size={size}
            value={values[size]}
            styles={{ ...props.styles, root: { ...props.styles?.root, width: '100%' } }}
            onChange={(event) => {
              setValues((current) => ({ ...current, [size]: event.value }));
            }}
          />
        </label>
      ))}
    </div>
  );
}

function StateExamples(props: ServlyNumberInputProps) {
  return (
    <div className="servly-storybook-stack">
      <section className="servly-storybook-example">
        <h3>Disabled</h3>
        <ServlyNumberInput {...props} aria-label="Disabled number input" value={24} disabled />
      </section>
      <section className="servly-storybook-example">
        <h3>Read only</h3>
        <ServlyNumberInput {...props} aria-label="Read-only number input" value={24} readOnly />
      </section>
    </div>
  );
}

const meta = {
  title: 'Components/ServlyNumberInput',
  component: ServlyNumberInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A numeric input for direct entry, prefix dragging, CSS units, linked design-system tokens, and optional audio haptics. Use the Controls panel to inspect its public props.',
      },
    },
  },
  args: {
    'aria-label': 'Width',
    value: 16,
    prefixLabelText: 'W',
    min: 0,
    max: 1000,
    step: 1,
    unitOfMeasurement: 'px',
    suffixOptionList: metricSuffixes,
    alwaysShowSuffix: true,
    theme: 'light',
    size: 'sm',
    numberMode: 'any',
    haptics: true,
    styles: { root: { width: 360 } },
  },
  argTypes: {
    theme: {
      control: 'inline-radio',
      options: ['dark', 'light'],
    },
    size: {
      control: 'inline-radio',
      options: ['xs', 'sm', 'md', 'lg'],
    },
    numberMode: {
      control: 'inline-radio',
      options: ['any', 'integer', 'decimal'],
    },
    haptics: {
      control: 'boolean',
    },
    designSystem: { control: false },
    suffixOptionList: { control: false },
    adapters: { control: false },
    classNames: { control: false },
    styles: { control: false },
    layoutPolicy: { control: false },
    renderDisplayValue: { control: false },
    renderTokenPicker: { control: false },
    prefixIcon: { control: false },
    prefixNode: { control: false },
    suffixNode: { control: false },
  },
  render: (args) => <ControlledNumberInput key={String(args.value)} {...args} />,
} satisfies Meta<ServlyNumberInputProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    value: 947,
    max: 2000,
  },
};

export const LinkedDesignToken: Story = {
  args: {
    value: 'md',
    unitOfMeasurement: designSystem.id,
    suffixOptionList: designSystemSuffixes,
    designSystem,
    tokenPicker: {
      closeBehavior: 'explicit',
      createVariable: true,
    },
  },
};

export const ManualValueWithTokenPicker: Story = {
  args: {
    value: 27,
    suffixOptionList: designSystemSuffixes,
    designSystem,
    showTokenTrigger: true,
    tokenPicker: {
      closeBehavior: 'explicit',
      createVariable: true,
    },
  },
};

export const SizeScale: Story = {
  render: (args) => <SizeScaleExample {...args} />,
};

export const CompactWidths: Story = {
  render: (args) => (
    <div className="servly-storybook-compact-row">
      <div className="servly-storybook-compact-case">
        <span className="servly-storybook-size-label">160px / sm</span>
        <ControlledNumberInput
          {...args}
          aria-label="Compact 160 pixel input"
          prefixIcon={<Ruler aria-hidden="true" size={14} />}
          prefixLabelText={undefined}
          value={120}
          suffixOptionList={designSystemSuffixes}
          designSystem={designSystem}
          showTokenTrigger
          styles={{ root: { width: 160 } }}
        />
      </div>
      <div className="servly-storybook-compact-case">
        <span className="servly-storybook-size-label">180px / lg</span>
        <ControlledNumberInput
          {...args}
          aria-label="Compact 180 pixel large input"
          size="lg"
          value={72}
          suffixOptionList={designSystemSuffixes}
          designSystem={designSystem}
          showTokenTrigger
          styles={{ root: { width: 180 } }}
        />
      </div>
    </div>
  ),
};

export const CustomTheme: Story = {
  args: {
    theme: customTheme,
    value: 'lg',
    unitOfMeasurement: designSystem.id,
    suffixOptionList: designSystemSuffixes,
    designSystem,
    styles: { root: { width: 420 } },
  },
};

export const BoundedInteger: Story = {
  args: {
    value: 95,
    min: 0,
    max: 100,
    step: 5,
    numberMode: 'integer',
    prefixLabelText: '#',
    unitOfMeasurement: 'px',
  },
};

export const DisabledAndReadOnly: Story = {
  render: (args) => <StateExamples {...args} />,
};
