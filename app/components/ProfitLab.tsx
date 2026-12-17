import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgePercent,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  DollarSign,
  Plus,
  RotateCcw,
  Save,
  ShoppingBag,
  SlidersHorizontal,
  TrendingDown,
  X,
  Zap,
} from 'lucide-react';
import { simulate, type Scenario } from '../../lib/simulation.js';
import { campaign, catalog, photoPosition, type Listing } from '../catalog';
import ProfitChart, { cash } from './ProfitChart';

type Knob = 'price' | 'cost' | 'ads' | 'orders';
type Settings = 'shipping' | 'feePercent' | 'feeFixed' | 'refundRate';
type Props = {
  onSave: (listing: Listing, values: Scenario) => void;
  editable: boolean;
};
type ProductState = {
  active: string;
  custom?: Listing;
  drafts: Record<string, Scenario>;
};
const initial: ProductState = { active: catalog[0].id, drafts: {} };
const round = (n: number) => Math.round(n * 100) / 100;
const controls: {
  field: Knob;
  label: string;
  min: number;
  max: number;
  step: number;
}[] = [
  { field: 'price', label: 'Selling price', min: 1, max: 150, step: 0.01 },
  { field: 'cost', label: 'Cost per item', min: 0, max: 100, step: 0.01 },
  { field: 'ads', label: 'Ad spend', min: 0, max: 1000, step: 1 },
  { field: 'orders', label: 'Orders', min: 0, max: 50, step: 1 },
];
const settings: { field: Settings; label: string; max: number }[] = [
  { field: 'shipping', label: 'Shipping per item ($)', max: 1000 },
  { field: 'feePercent', label: 'Payment fee (%)', max: 100 },
  { field: 'feeFixed', label: 'Fixed fee per sale ($)', max: 100 },
  { field: 'refundRate', label: 'Refund allowance (%)', max: 100 },
];

function Param({
  field,
  label,
  min,
  max,
  step,
  value,
  onChange,
}: (typeof controls)[number] & {
  value: number;
  onChange: (v: number) => void;
}) {
  const [text, setText] = useState<string | null>(null);
  const currency = field !== 'orders';
  const cap = field === 'orders' ? 50 : field === 'ads' ? 50000 : 5000;
  const extent = Math.max(max, Math.ceil(value / max) * max);
  const current = currency && step < 1 ? value.toFixed(2) : String(value);
  return (
    <div className="pl-param">
      <div className="pl-param-head">
        <label htmlFor={'amount-' + field}>{label}</label>
        <div className="pl-entry">
          {currency && <DollarSign size={13} />}
          <input
            id={'amount-' + field}
            type="number"
            inputMode={step < 1 ? 'decimal' : 'numeric'}
            value={text ?? current}
            min={min}
            max={cap}
            step={step}
            onFocus={(e) => e.currentTarget.select()}
            onBlur={() => setText(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
            onChange={(event) => {
              const raw = event.currentTarget.value;
              setText(raw);
              if (raw !== '')
                onChange(
                  Math.min(
                    cap,
                    Math.max(min, step === 1 ? Math.round(+raw) : round(+raw)),
                  ),
                );
            }}
          />
        </div>
      </div>
      <input
        aria-label={'Adjust ' + label.toLowerCase()}
        type="range"
        value={value}
        min={min}
        max={extent}
        step={step}
        style={{
          backgroundSize:
            ((value - min) / (extent - min)) * 100 + '% 5px, 100% 5px',
        }}
        onChange={(event) => onChange(+event.currentTarget.value)}
      />
    </div>
  );
}

export default function ProfitLab({ onSave, editable }: Props) {
  const [state, setState] = useState<ProductState>(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState<'product' | 'fees' | 'how'>('product');
  const all = state.custom ? [...catalog, state.custom] : catalog;
  const index = all.findIndex((item) => item.id === state.active);
  const listing = all[index];
  const base = listing.base;
  const values = state.drafts[listing.id] ?? base;
  const result = simulate(values);
  const diff = round(result.profit - simulate(base).profit);
  function change(patch: Partial<Scenario>) {
    setState((prev) => ({
      ...prev,
      drafts: { ...prev.drafts, [listing.id]: { ...values, ...patch } },
    }));
  }
  function choose(item: Listing, scroll = false) {
    setState((prev) => ({ ...prev, active: item.id }));
    if (scroll)
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
  }
  function next(direction: number) {
    choose(all[(index + direction + all.length) % all.length]);
  }
  function open(type: typeof form) {
    setForm(type);
    dialog.current?.showModal();
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const n = (name: string) => Number(data.get(name));
    if (form === 'fees') {
      change({
        shipping: n('shipping'),
        feePercent: n('feePercent'),
        feeFixed: n('feeFixed'),
        refundRate: n('refundRate'),
      });
    } else if (form === 'product') {
      const model = String(data.get('name')).trim();
      if (!model) return;
      const custom: Listing = {
        id: 'custom',
        model,
        brand: '',
        category: 'Custom',
        base: campaign(
          n('price'),
          n('cost'),
          n('shipping'),
          n('ads'),
          n('orders'),
        ),
      };
      setState((prev) => ({
        ...prev,
        active: custom.id,
        custom,
        drafts: { ...prev.drafts, custom: custom.base },
      }));
    }
    dialog.current?.close();
  }
  const impact =
    diff === 0
      ? ''
      : (diff > 0 ? '+' : '') + cash(diff) + ' vs. starting profit';
  const preset = [
    {
      name: '20% off',
      icon: BadgePercent,
      patch: { price: Math.max(1, round(base.price * 0.8)) },
    },
    {
      name: 'Double ad spend',
      icon: Zap,
      patch: { ads: Math.min(50000, base.ads * 2) },
    },
    {
      name: 'Half the orders',
      icon: TrendingDown,
      patch: { orders: Math.floor(base.orders / 2) },
    },
  ];
  return (
    <div className="pl-lab">
      <div className="pl-head">
        <div>
          <h1>Profit simulator</h1>
          <p>
            Adjust the sliders or drag the chart to find your break-even point.
          </p>
        </div>
        <div className="pl-tools">
          <button
            type="button"
            className="pl-btn"
            onClick={() => open('product')}
          >
            <Plus size={17} />
            Custom product
          </button>
          <button
            type="button"
            disabled={!editable}
            className="pl-btn pl-primary"
            onClick={() => onSave(listing, values)}
          >
            <Save size={16} />
            Save to research
          </button>
        </div>
      </div>
      <div className="pl-workbench">
        <div className="pl-feature">
          <div className="pl-cover" key={listing.id}>
            {listing.tile != null ? (
              <div
                role="img"
                aria-label={
                  'Illustration of ' + listing.brand + ' ' + listing.model
                }
                className="catalog-photo"
                style={photoPosition(listing.tile)}
              />
            ) : (
              <div className="pl-own">
                <ShoppingBag size={88} />
              </div>
            )}
            <div className="pl-image-nav">
              <button aria-label="Previous product" onClick={() => next(-1)}>
                <ChevronLeft size={17} />
              </button>
              <button aria-label="Next product" onClick={() => next(1)}>
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
          <div className="pl-description">
            <span>{listing.category}</span>
            <h2>
              {listing.brand} {listing.model}
            </h2>
            {listing.source ? (
              <a target="_blank" rel="noreferrer" href={listing.source}>
                {listing.basis} · {cash(base.price)} <ArrowUpRight size={14} />
              </a>
            ) : (
              <button onClick={() => open('product')}>
                Edit your product <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
        <section className="pl-inputs" aria-label="Campaign inputs">
          <div className="pl-section-heading">
            <h2>Campaign inputs</h2>
            <button className="pl-reset" onClick={() => change(base)}>
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
          {controls.map((item) => (
            <Param
              key={listing.id + item.field}
              {...item}
              value={values[item.field]}
              onChange={(v) => change({ [item.field]: v })}
            />
          ))}
          <button className="pl-fees" onClick={() => open('fees')}>
            <SlidersHorizontal size={15} />
            Shipping, fees & refunds
            <ChevronRight size={15} />
          </button>
        </section>
        <ProfitChart
          values={values}
          result={result}
          onOrders={(orders) => change({ orders })}
        />
      </div>
      <div className="pl-what">
        <div className="pl-presets">
          <strong>What if?</strong>
          {preset.map(({ name, icon: Icon, patch }) => {
            const scenario = { ...base, ...patch };
            const selected = Object.entries(scenario).every(
              ([key, value]) => values[key as keyof Scenario] === value,
            );
            return (
              <button
                key={name}
                aria-pressed={selected}
                onClick={() => change(selected ? base : scenario)}
              >
                <Icon size={15} />
                {name}
              </button>
            );
          })}
        </div>
        {impact ? (
          <div
            className={'pl-impact ' + (diff < 0 ? 'negative' : 'positive')}
            role="status"
          >
            {impact}
          </div>
        ) : (
          <button className="pl-about" onClick={() => open('how')}>
            <CircleHelp size={15} />
            How it works
          </button>
        )}
      </div>
      <section className="pl-catalog" aria-label="Product selection">
        <div className="pl-section-heading">
          <h2>Switch products</h2>
          <span>USD · Reference prices</span>
        </div>
        <div className="pl-gallery">
          {catalog.map((item) => (
            <button
              key={item.id}
              className="pl-product"
              aria-pressed={item.id === listing.id}
              onClick={() => choose(item, true)}
            >
              <span className="pl-thumb">
                <span
                  className="catalog-photo"
                  style={photoPosition(item.tile!)}
                />
                {item.id === listing.id && (
                  <span className="pl-selected">
                    <Check size={15} strokeWidth={3} />
                  </span>
                )}
              </span>
              <span className="pl-name">
                {item.brand} {item.model}
              </span>
              <span className="pl-price">{cash(item.base.price)}</span>
            </button>
          ))}
        </div>
        <p className="pl-disclosure">
          Product images are illustrations. Manufacturer prices are references.
          Costs, ad spend and orders are simulated.{' '}
          <button onClick={() => open('how')}>View assumptions</button>
        </p>
      </section>
      <dialog
        ref={dialog}
        className="pl-dialog"
        aria-label={
          form === 'how'
            ? 'How profit is calculated'
            : form === 'fees'
              ? 'Shipping and fees'
              : 'Your own product'
        }
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <form key={form} onSubmit={submit}>
          <div className="pl-section-heading">
            <h2>
              {form === 'fees'
                ? 'Shipping, fees & refunds'
                : form === 'product'
                  ? 'Your own product'
                  : 'How profit is calculated'}
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X size={19} />
            </button>
          </div>
          {form === 'how' ? (
            <>
              <p>
                Each order contains one item. At the current selling price of{' '}
                {cash(values.price)}, you keep{' '}
                <strong>{cash(result.unit)}</strong> per order after item cost,
                shipping, payment fees and expected refunds.
              </p>
              <p>
                Multiply that amount by {values.orders} orders, then subtract{' '}
                {cash(values.ads)} in advertising. Your projected profit is{' '}
                <strong>{cash(result.profit)}</strong> before taxes and fixed
                overhead.
              </p>
              <p>
                Drag the point on the chart to change the number of orders. The
                dotted line shows what happens if you sell more. The target
                button sets the minimum whole orders needed to cover ad spend
                when that number is within range.
              </p>
              <p>
                Each shortcut uses the product’s starting numbers. Reset
                restores them. Saved projections go to My research in this tab.
                They are separate from recorded experiments.
              </p>
              <button
                className="pl-btn pl-primary"
                type="button"
                onClick={() => dialog.current?.close()}
              >
                Got it
              </button>
            </>
          ) : (
            <>
              {form === 'fees' ? (
                <p>
                  These estimates apply to the selected product. Payment fees
                  are charged on the full selling price.
                </p>
              ) : (
                <>
                  <p>
                    Try your own price and costs. Change the estimates whenever
                    you like.
                  </p>
                  <label>
                    Product name
                    <input
                      name="name"
                      placeholder="e.g. Portable desk lamp"
                      defaultValue={state.custom?.model}
                      required
                      maxLength={65}
                      pattern=".*\S.*"
                    />
                  </label>
                </>
              )}
              <div className="pl-fields">
                {form === 'fees'
                  ? settings.map(({ field, label, max }) => (
                      <label key={field}>
                        {label}
                        <input
                          type="number"
                          min={0}
                          step=".01"
                          max={max}
                          name={field}
                          required
                          defaultValue={values[field]}
                        />
                      </label>
                    ))
                  : controls.map(({ field, label, min, step }) => (
                      <label key={field}>
                        {label}
                        {field !== 'orders' ? ' ($)' : ''}
                        <input
                          name={field}
                          type="number"
                          min={min}
                          max={
                            field === 'orders'
                              ? 50
                              : field === 'ads'
                                ? 25000
                                : 5000
                          }
                          step={step}
                          defaultValue={
                            (state.drafts.custom ??
                              campaign(49, 20, 4, 250, 20))[field]
                          }
                          required
                        />
                      </label>
                    ))}
                {form === 'product' && (
                  <label>
                    Shipping per item ($)
                    <input
                      name="shipping"
                      type="number"
                      min={0}
                      max={1000}
                      step=".01"
                      defaultValue={state.drafts.custom?.shipping ?? 4}
                      required
                    />
                  </label>
                )}
              </div>
              <button type="submit" className="pl-btn pl-primary">
                {form === 'fees' ? 'Apply costs' : 'Run simulation'}{' '}
                <ArrowRight size={16} />
              </button>
            </>
          )}
        </form>
      </dialog>
    </div>
  );
}
