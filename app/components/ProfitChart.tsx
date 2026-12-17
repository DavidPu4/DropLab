import { type PointerEvent, useId } from 'react';
import { TrendingDown, TrendingUp, Target } from 'lucide-react';
import type { Scenario, Simulation } from '../../lib/simulation.js';

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
export const cash = (amount: number) =>
  dollars.format(Math.abs(amount) < 0.005 ? 0 : amount);
const compact = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
});
const short = (amount: number) =>
  (amount < 0 ? '−' : '') + '$' + compact.format(Math.abs(amount));

type Props = {
  values: Scenario;
  result: Simulation;
  onOrders: (n: number) => void;
};
export default function ProfitChart({ values, result, onOrders }: Props) {
  const id = useId().replace(/:/g, '');
  const { orders, ads } = values;
  const { profit, unit, revenue, margin, breakEven, breakEvenPrice } = result;
  const loss = profit < 0;
  const maxOrders = 50;
  const final = unit * maxOrders - ads;
  const high = Math.max(0, final, 1);
  const low = Math.min(-ads, final, 0);
  const y = (amount: number) => 10 + (80 * (high - amount)) / (high - low);
  const start = y(-ads),
    end = y(final),
    zero = y(0);
  const x = (orders / maxOrders) * 100;
  const touch = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width),
    );
    onOrders(Math.round(ratio * maxOrders));
  };
  const reach = breakEven != null && breakEven <= maxOrders && breakEven > 0;
  const indicator = loss ? (
    <TrendingDown size={16} />
  ) : (
    <TrendingUp size={16} />
  );
  return (
    <section
      className={'pl-chart' + (loss ? ' pl-loss' : '')}
      aria-label="Campaign projection"
    >
      <div className="pl-chart-heading">
        <span>Projected profit</span>
        {margin != null && (
          <span className="pl-badge">
            {indicator}
            {Math.abs(margin) > 9999
              ? compact.format(margin)
              : margin.toFixed(1)}
            % margin
          </span>
        )}
      </div>
      <div className="pl-total" aria-live="polite" data-testid="profit">
        {cash(profit)}
      </div>
      <div className="pl-profit-caption">
        {cash(revenue)} revenue from {orders}{' '}
        {orders === 1 ? 'order' : 'orders'}
      </div>
      <div className="pl-graph">
        <div
          className="pl-plot"
          aria-label="Profit by order count. Drag to change the number of orders."
          role="slider"
          tabIndex={0}
          aria-valuemin={0}
          aria-valuemax={maxOrders}
          aria-valuenow={orders}
          aria-valuetext={
            orders + ' orders, ' + cash(profit) + ' projected profit'
          }
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            touch(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId))
              touch(event);
          }}
          onKeyDown={(event) => {
            const options: Record<string, number> = {
              ArrowLeft: orders - 1,
              ArrowRight: orders + 1,
              ArrowDown: orders - 1,
              ArrowUp: orders + 1,
              Home: 0,
              End: maxOrders,
            };
            if (Object.hasOwn(options, event.key)) {
              event.preventDefault();
              onOrders(Math.max(0, Math.min(maxOrders, options[event.key])));
            }
          }}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={id + 'fade'}
                x1="0%"
                x2="0%"
                y1="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="currentColor" stopOpacity=".37" />
                <stop
                  offset="100%"
                  stopColor="currentColor"
                  stopOpacity=".025"
                />
              </linearGradient>
            </defs>
            {[10, 30, 50, 70, 90].map((a) => (
              <line
                key={a}
                x1="0"
                x2="100"
                y1={a}
                y2={a}
                stroke="#ffffff19"
                vectorEffect="non-scaling-stroke"
                strokeDasharray="3 4"
              />
            ))}
            {[0, 20, 40, 60, 80, 100].map((a) => (
              <line
                key={a}
                y1="10"
                y2="90"
                x1={a}
                x2={a}
                stroke="#ffffff0d"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <path
              d={['M 0', start, 'L', x, y(profit), 'V 90 H 0 Z'].join(' ')}
              fill={'url(#' + id + 'fade)'}
            />
            <line
              x1="0"
              x2="100"
              y1={zero}
              y2={zero}
              stroke="#fafaff77"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              x2={x}
              y1={start}
              y2={y(profit)}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={x}
              x2="100"
              y1={y(profit)}
              y2={end}
              stroke="currentColor"
              opacity=".65"
              strokeDasharray="4 5"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={x}
              x2={x}
              y1={y(profit)}
              y2={90}
              stroke="currentColor"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="pl-y" style={{ top: zero + '%' }}>
            $0
          </span>
          {zero > 25 && (
            <span className="pl-y" style={{ top: '10%' }}>
              {short(high)}
            </span>
          )}
          {zero < 75 && (
            <span className="pl-y" style={{ top: '90%' }}>
              {short(low)}
            </span>
          )}
          {unit > 0 && ads > 0 && final >= 0 && (
            <span
              title="Break-even point"
              className="pl-target"
              style={{
                left: (ads / unit / maxOrders) * 100 + '%',
                top: zero + '%',
              }}
            />
          )}
          <span
            className="pl-cursor"
            style={{ top: y(profit) + '%', left: x + '%' }}
          />
          {[0, 10, 20, 30, 40, 50].map((n) => (
            <span
              key={n}
              className={'pl-x' + (n === 50 ? ' pl-last' : '')}
              style={{ left: 2 * n + '%' }}
            >
              {n}
              {n === 50 ? ' orders' : ''}
            </span>
          ))}
        </div>
      </div>
      <div className="pl-chart-bottom">
        <div>
          <span>Break-even</span>
          <strong>
            {breakEven == null
              ? 'Unreachable'
              : breakEven.toLocaleString('en-US') +
                ' ' +
                (breakEven === 1 ? 'order' : 'orders')}
          </strong>
        </div>
        <div>
          <span>
            Min. price at {orders} {orders === 1 ? 'sale' : 'sales'}
          </span>
          <strong>
            {breakEvenPrice === null ? '—' : cash(breakEvenPrice)}
          </strong>
        </div>
        {reach && (
          <button
            type="button"
            title="Set orders to the break-even threshold"
            aria-label="Set orders to break-even"
            onClick={() => onOrders(breakEven)}
          >
            <Target size={19} />
          </button>
        )}
      </div>
    </section>
  );
}
