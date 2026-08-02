import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Copy, Package, Play, RotateCcw, Ruler } from 'lucide-react';
import { SlotText } from 'slot-text/react';
import { chromatic, type SlotOptions } from 'slot-text';
import {
  ServlyNumberInput,
  type ServlyNumberInputChangeEvent,
  type ServlyNumberInputDesignSystem,
  type ServlyNumberInputDisplayValueContext,
  type ServlyNumberInputNumberMode,
  type ServlyNumberInputSize,
  type ServlyNumberInputSuffixOption,
  type ServlyNumberInputTheme,
} from '@servlyui/number-input';

declare const __SERVLY_VERSION__: string;

type ThemeChoice = 'light' | 'dark' | 'custom';
type ValueMode = 'number' | 'token';

const suffixes: ServlyNumberInputSuffixOption[] = [
  { value: 'px', type: 'metric', label: 'Pixels' },
  { value: 'rem', type: 'metric', label: 'REM' },
  { value: '%', type: 'metric', label: 'Percent' },
  { value: 'servly-space', type: 'design-system', label: 'Servly Space', marker: 'S' },
];

const designSystem: ServlyNumberInputDesignSystem = {
  id: 'servly-space',
  label: 'Servly Space',
  marker: 'S',
  defaultPreset: 'md',
  presetMap: { none: 0, xs: 4, sm: 8, md: 16, lg: 24, xl: 32, hero: 64 },
  libraries: [
    {
      id: 'core-spacing',
      label: 'Core spacing',
      symbol: 'spacing',
      groups: [
        {
          id: 'scale',
          label: 'Scale',
          tokens: [
            { value: 'none', label: 'None', numericValue: 0, metaLabel: '0', symbol: 'spacing' },
            { value: 'xs', label: 'Extra small', numericValue: 4, metaLabel: '4', symbol: 'spacing' },
            { value: 'sm', label: 'Small', numericValue: 8, metaLabel: '8', symbol: 'spacing' },
            { value: 'md', label: 'Medium', numericValue: 16, metaLabel: '16', symbol: 'spacing' },
            { value: 'lg', label: 'Large', numericValue: 24, metaLabel: '24', symbol: 'spacing' },
            { value: 'xl', label: 'Extra large', numericValue: 32, metaLabel: '32', symbol: 'spacing' },
            { value: 'hero', label: 'Hero', numericValue: 64, metaLabel: '64', symbol: 'size' },
          ],
        },
      ],
    },
  ],
};

const customTheme: ServlyNumberInputTheme = {
  mode: 'light',
  tokens: {
    background: '#fff7ed',
    backgroundHover: '#ffedd5',
    filterBackground: '#fed7aa',
    text: '#431407',
    mutedText: '#9a3412',
    fieldBorder: '#fdba74',
    valuePillBackground: '#ffffff',
    valuePillBorder: '#fed7aa',
    selectedTextBackground: '#fed7aa',
    tokenValueText: '#9a3412',
    activeBorder: '#ea580c',
    invalidBorder: '#dc2626',
    accent: '#f97316',
    tokenIcon: '#9a3412',
    tokenIconHover: '#431407',
    overlayBackground: '#fffbeb',
    overlayBorder: '#fdba74',
    overlayShadow: '0 14px 32px rgba(154, 52, 18, 0.18)',
    optionBackground: '#fff7ed',
    optionHoverBackground: '#ffedd5',
    pickerRowHoverBackground: '#ffedd5',
    pickerSectionText: '#7c2d12',
    pickerMutedValueText: '#c2410c',
    selectedRing: '#f97316',
    dangerText: '#b91c1c',
  },
};

const slotColor = chromatic({ from: 28, spread: 28, saturation: 92, lightness: 58 });

function SlotDisplay({ context }: { context: ServlyNumberInputDisplayValueContext }) {
  const previousValue = useRef(context.numericValue);
  const [direction, setDirection] = useState<SlotOptions['direction']>('up');

  useEffect(() => {
    setDirection(context.numericValue < previousValue.current ? 'down' : 'up');
    previousValue.current = context.numericValue;
  }, [context.numericValue]);
  const options = useMemo<SlotOptions>(
    () => ({
      direction,
      duration: context.isPresetMode ? 125 : 145,
      stagger: 7,
      exitOffset: 16,
      bounce: 0.12,
      color: slotColor,
      colorFade: 220,
      interrupt: true,
      skipUnchanged: true,
    }),
    [context.isPresetMode, direction]
  );

  return <SlotText className="lab-slot-value" text={String(context.displayValue)} options={options} />;
}

function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="lab-segments" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          type="button"
          key={option}
          className={option === value ? 'is-active' : undefined}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      className={`lab-toggle${checked ? ' is-active' : ''}`}
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}

function copyText(text: string) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
  return Promise.resolve();
}

export function App() {
  const [valueMode, setValueMode] = useState<ValueMode>('number');
  const [value, setValue] = useState<string | number>(16);
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>('light');
  const [size, setSize] = useState<ServlyNumberInputSize>('md');
  const [numberMode, setNumberMode] = useState<ServlyNumberInputNumberMode>('any');
  const [prefix, setPrefix] = useState('W');
  const [unit, setUnit] = useState('px');
  const [width, setWidth] = useState(420);
  const [minimum, setMinimum] = useState(0);
  const [maximum, setMaximum] = useState(240);
  const [step, setStep] = useState(1);
  const [haptics, setHaptics] = useState(true);
  const [animation, setAnimation] = useState(true);
  const [readOnly, setReadOnly] = useState(false);
  const [alwaysShowSuffix, setAlwaysShowSuffix] = useState(true);
  const [showTokenTrigger, setShowTokenTrigger] = useState(true);
  const [copied, setCopied] = useState(false);
  const [events, setEvents] = useState<ServlyNumberInputChangeEvent[]>([]);

  const theme = themeChoice === 'custom' ? customTheme : themeChoice;
  const displayValue = valueMode === 'token' ? 'md' : value;
  const displayUnit = valueMode === 'token' ? 'servly-space' : unit;

  const generatedCode = useMemo(
    () => `<ServlyNumberInput
  value={${valueMode === 'token' ? "'md'" : JSON.stringify(value)}}
  prefixLabelText="${prefix}"
  unitOfMeasurement="${displayUnit}"
  suffixOptionList={suffixes}
  ${valueMode === 'token' ? 'designSystem={designSystem}\n  ' : ''}theme={${themeChoice === 'custom' ? 'customTheme' : `'${themeChoice}'`}}
  size="${size}"
  numberMode="${numberMode}"
  min={${minimum}}
  max={${maximum}}
  step={${step}}
  haptics={${haptics}}
  readOnly={${readOnly}}
  alwaysShowSuffix={${alwaysShowSuffix}}
  showTokenTrigger={${showTokenTrigger}}
  ${animation ? 'renderDisplayValue={(context) => <SlotDisplay context={context} />}\n  ' : ''}styles={{ root: { width: 'min(${width}px, 100%)' } }}
  onChange={(event) => setValue(event.value)}
/>`,
    [
      alwaysShowSuffix,
      animation,
      displayUnit,
      haptics,
      maximum,
      minimum,
      numberMode,
      prefix,
      readOnly,
      showTokenTrigger,
      size,
      step,
      themeChoice,
      value,
      valueMode,
      width,
    ]
  );

  const renderDisplayValue = useCallback(
    (context: ServlyNumberInputDisplayValueContext) => (animation && context.isDragging ? <SlotDisplay context={context} /> : null),
    [animation]
  );

  const handleModeChange = (mode: ValueMode) => {
    setValueMode(mode);
    setValue(mode === 'token' ? 'md' : 16);
    setEvents([]);
  };

  const handleChange = (event: ServlyNumberInputChangeEvent) => {
    setValue(event.value);
    setEvents((current) => [event, ...current].slice(0, 3));
  };

  const reset = () => {
    setValueMode('number');
    setValue(16);
    setThemeChoice('light');
    setSize('md');
    setNumberMode('any');
    setPrefix('W');
    setUnit('px');
    setWidth(420);
    setMinimum(0);
    setMaximum(240);
    setStep(1);
    setHaptics(true);
    setAnimation(true);
    setReadOnly(false);
    setAlwaysShowSuffix(true);
    setShowTokenTrigger(true);
    setEvents([]);
  };

  const handleCopy = async () => {
    await copyText(generatedCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <main className="lab-shell">
      <header className="lab-header">
        <a className="lab-brand" href="#preview" aria-label="Servly Number Input lab">
          <span className="lab-mark"><Ruler size={16} /></span>
          <span>servly-number-input</span>
          <strong>/ lab</strong>
        </a>
        <nav aria-label="Package links">
          <span>v{__SERVLY_VERSION__}</span>
          <a href="https://www.npmjs.com/package/@servlyui/number-input" target="_blank" rel="noreferrer">
            <Package size={15} /> npm
          </a>
          <a href="https://github.com/servlyapp/servly-number-input" target="_blank" rel="noreferrer">
            <Code2 size={15} /> github
          </a>
        </nav>
      </header>

      <section className="lab-intro">
        <p className="lab-kicker">Interactive documentation</p>
        <h1>Shape the number input, then take the code.</h1>
        <p>Drag the prefix, edit the value, explore tokens, and tune the component against real package behavior.</p>
      </section>

      <section className="lab-workbench" id="preview">
        <div className={`lab-stage lab-stage--${themeChoice}`}>
          <div className="lab-stage__label">
            <span>Preview</span>
            <button type="button" onClick={reset} title="Reset options" aria-label="Reset options"><RotateCcw size={15} /></button>
          </div>
          <div className="lab-stage__canvas">
            <ServlyNumberInput
              key={valueMode}
              value={displayValue}
              prefixLabelText={prefix || undefined}
              suffixOptionList={suffixes}
              unitOfMeasurement={displayUnit}
              designSystem={designSystem}
              theme={theme}
              size={size}
              numberMode={numberMode}
              min={minimum}
              max={maximum}
              step={step}
              haptics={haptics}
              readOnly={readOnly}
              alwaysShowSuffix={alwaysShowSuffix}
              showTokenTrigger={showTokenTrigger}
              hideSuffixWhenTokenLinked={false}
              renderDisplayValue={renderDisplayValue}
              styles={{ root: { width: `min(${width}px, calc(100vw - 56px))` } }}
              onChange={handleChange}
            />
            <p>Press and drag <strong>{prefix || 'the prefix'}</strong> left or right. Click the value to type.</p>
          </div>
        </div>

        <div className="lab-options" aria-label="Component options">
          <div className="lab-options__heading">
            <div><span>Options</span><strong>Live package props</strong></div>
            <Play size={15} />
          </div>

          <div className="lab-option-row">
            <label>Value</label>
            <SegmentedControl label="Value type" options={['number', 'token'] as const} value={valueMode} onChange={handleModeChange} />
          </div>
          <div className="lab-option-row">
            <label>Theme</label>
            <SegmentedControl label="Theme" options={['light', 'dark', 'custom'] as const} value={themeChoice} onChange={setThemeChoice} />
          </div>
          <div className="lab-option-row">
            <label>Size</label>
            <SegmentedControl label="Size" options={['xs', 'sm', 'md', 'lg'] as const} value={size} onChange={setSize} />
          </div>
          <div className="lab-option-row">
            <label>Number mode</label>
            <SegmentedControl label="Number mode" options={['any', 'integer', 'decimal'] as const} value={numberMode} onChange={setNumberMode} />
          </div>
          <div className="lab-option-row lab-option-row--inputs">
            <label htmlFor="prefix">Prefix</label>
            <input id="prefix" value={prefix} maxLength={3} onChange={(event) => setPrefix(event.target.value)} />
            <label htmlFor="unit">Suffix</label>
            <select id="unit" value={unit} disabled={valueMode === 'token'} onChange={(event) => setUnit(event.target.value)}>
              <option value="px">px</option><option value="rem">rem</option><option value="%">%</option>
            </select>
          </div>
          <div className="lab-option-row lab-option-row--slider">
            <label htmlFor="width">Width</label>
            <input id="width" type="range" min="120" max="640" step="10" value={width} onChange={(event) => setWidth(Number(event.target.value))} />
            <output>{width}px</output>
          </div>
          <div className="lab-option-row lab-option-row--triple">
            <label htmlFor="minimum">Range</label>
            <div><span>min</span><input id="minimum" type="number" value={minimum} onChange={(event) => setMinimum(Number(event.target.value))} /></div>
            <div><span>max</span><input type="number" value={maximum} onChange={(event) => setMaximum(Number(event.target.value))} /></div>
            <div><span>step</span><input type="number" min="0.01" step="0.25" value={step} onChange={(event) => setStep(Number(event.target.value))} /></div>
          </div>
          {([
            ['Haptics', haptics, setHaptics],
            ['Slot animation', animation, setAnimation],
            ['Always show suffix', alwaysShowSuffix, setAlwaysShowSuffix],
            ['Token action', showTokenTrigger, setShowTokenTrigger],
            ['Read only', readOnly, setReadOnly],
          ] as const).map(([label, checked, setter]) => (
            <div className="lab-option-row" key={label}>
              <label>{label}</label>
              <Toggle label={label} checked={checked} onChange={setter} />
            </div>
          ))}
        </div>
      </section>

      <section className="lab-code">
        <div className="lab-section-heading">
          <div><p className="lab-kicker">Integration</p><h2>Code</h2></div>
          <button type="button" onClick={handleCopy}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied' : 'Copy'}</button>
        </div>
        <pre><code>{generatedCode}</code></pre>
      </section>

      <section className="lab-events" aria-live="polite">
        <div><p className="lab-kicker">Behavior</p><h2>Recent changes</h2></div>
        {events.length === 0 ? <p>Interact with the preview to inspect emitted values.</p> : (
          <div className="lab-event-list">
            {events.map((event, index) => (
              <code key={`${event.value}-${index}`}>{JSON.stringify({ value: event.value, numericValue: event.numericValue, unit: event.unit, source: event.isDragOperation ? 'drag' : 'input' })}</code>
            ))}
          </div>
        )}
      </section>

      <footer><span>@servlyui/number-input</span><span>Built for inspection, not spectacle.</span></footer>
    </main>
  );
}
