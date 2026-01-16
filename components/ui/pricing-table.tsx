import * as React from 'react';
import { Check, X } from 'lucide-react';

// --- Types ---

/**
 * Defines the structure for a single feature in a pricing plan.
 */
interface Feature {
  id: string;
  name: string;
  included: boolean;
}

/**
 * Defines the structure for a single pricing plan.
 */
export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  description: string;
  features: Feature[];
  isRecommended?: boolean;
  buttonText: string;
  disabled?: boolean;
  isLifetime?: boolean; // For lifetime plans
}

/**
 * Defines the valid billing cycles.
 */
export type BillingCycle = 'monthly' | 'annually';

/**
 * Props for the PricingTable component.
 */
export interface PricingTableProps extends Omit<React.ComponentPropsWithoutRef<'div'>, 'onSelect'> {
  /**
   * Array of pricing plans to display.
   */
  plans: PricingPlan[];
  /**
   * The currently selected billing cycle.
   */
  billingCycle: BillingCycle;
  /**
   * Callback function when a plan's button is clicked.
   * @param planId The ID of the selected plan.
   */
  onSelect: (planId: string) => void;
  /**
   * Optional custom label for the billing cycle toggle.
   */
  cycleToggleLabel?: string;
  /**
   * Callback function when the billing cycle is changed.
   * @param cycle The new billing cycle.
   */
  onCycleChange?: (cycle: BillingCycle) => void;
  /**
   * ID of the currently active/selected plan (optional for highlighting).
   */
  activePlanId?: string;
}

// --- Component: BillingCycleToggle (Internal) ---

interface BillingCycleToggleProps {
  billingCycle: BillingCycle;
  onCycleChange: (cycle: BillingCycle) => void;
  label?: string;
}

const BillingCycleToggle: React.FC<BillingCycleToggleProps> = ({
  billingCycle,
  onCycleChange,
  label = 'Billing Cycle',
}) => {
  const isMonthly = billingCycle === 'monthly';

  const toggleCycle = () => {
    onCycleChange(isMonthly ? 'annually' : 'monthly');
  };

  return (
    <div className="flex items-center justify-center space-x-3 p-4">
      <span
        className={`text-sm font-bold transition-colors ${
          isMonthly ? 'text-teal-400' : 'text-slate-400'
        }`}
      >
        Monthly
      </span>
      <button
        onClick={toggleCycle}
        aria-label={label}
        aria-checked={!isMonthly}
        role="switch"
        className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-slate-950 bg-slate-800 data-[state=checked]:bg-teal-500 data-[state=unchecked]:bg-slate-800"
        data-state={!isMonthly ? 'checked' : 'unchecked'}
      >
        <span className="sr-only">{label}</span>
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
            !isMonthly ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
      <span
        className={`text-sm font-bold transition-colors ${
          !isMonthly ? 'text-teal-400' : 'text-slate-400'
        }`}
      >
        Annually (Save 10%)
      </span>
    </div>
  );
};

// --- Component: PlanCard (Internal) ---

interface PlanCardProps {
  plan: PricingPlan;
  billingCycle: BillingCycle;
  onSelect: (planId: string) => void;
  isActive: boolean;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, billingCycle, onSelect, isActive }) => {
  // For lifetime plans, always show the lifetime price
  const price = plan.isLifetime
    ? plan.price
    : billingCycle === 'annually'
      ? Math.round(plan.price * 12 * 0.9) // 10% discount
      : plan.price;

  const cycleLabel = plan.isLifetime
    ? ' one-time'
    : billingCycle === 'annually'
      ? '/yr'
      : '/mo';

  // Base card classes with dark theme
  const baseClasses = 'flex flex-col rounded-2xl border p-6 transition-all duration-300 shadow-lg hover:shadow-2xl h-full relative overflow-hidden';

  // Conditional classes for active/recommended states
  const activeClasses = isActive
    ? 'border-teal-500 ring-2 ring-teal-500 bg-teal-500/10'
    : 'border-slate-700/50 bg-gradient-to-br from-slate-900/80 to-slate-900/40';

  const recommendedClasses = plan.isRecommended && !isActive
    ? 'border-teal-500/50'
    : '';

  // Button classes with teal theme
  const buttonClasses = `w-full mt-auto rounded-xl py-3 px-4 text-sm font-bold transition-all duration-300 ${
    isActive || plan.isRecommended
      ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white hover:from-teal-400 hover:to-teal-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 shadow-lg shadow-teal-500/30'
      : 'bg-slate-800 text-white border border-slate-700 hover:border-teal-500/50 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950'
  } ${
    plan.disabled
      ? 'opacity-50 cursor-not-allowed'
      : ''
  }`;

  return (
    <div className={`${baseClasses} ${activeClasses} ${recommendedClasses} group`}>
      {/* Gradient overlay for recommended */}
      {plan.isRecommended && (
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-teal-600/5 pointer-events-none" />
      )}

      {plan.isRecommended && (
        <div className="mb-4 self-start rounded-full bg-gradient-to-r from-teal-500 to-teal-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-teal-500/30">
          Recommended
        </div>
      )}

      <h3 className="text-2xl font-black text-white mb-2">{plan.name}</h3>
      <p className="mt-2 text-sm text-slate-400 mb-6 font-medium">{plan.description}</p>

      <div className="my-6">
        {plan.price === 0 ? (
          <div>
            <span className="text-4xl font-black text-white">Free</span>
          </div>
        ) : (
          <>
            <span className="text-4xl font-black text-white">
              ${price}
            </span>
            <span className="text-lg font-bold text-slate-400 ml-2">{cycleLabel}</span>
            {billingCycle === 'annually' && !plan.isLifetime && plan.price !== price && (
              <p className="mt-2 text-xs text-slate-500 line-through font-medium">
                ${plan.price * 12}/yr
              </p>
            )}
            {plan.isLifetime && (
              <p className="mt-2 text-xs text-teal-400 font-bold">
                Lifetime access
              </p>
            )}
          </>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-grow">
        {plan.features.map((feature) => (
          <li key={feature.id} className="flex items-start">
            {feature.included ? (
              <Check className="h-5 w-5 text-teal-400 mr-3 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <X className="h-5 w-5 text-slate-600 mr-3 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span
              className={`text-sm font-medium ${
                feature.included ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {feature.name}
            </span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => !plan.disabled && onSelect(plan.id)}
        className={buttonClasses}
        disabled={plan.disabled}
        aria-label={`Select ${plan.name} plan`}
      >
        {plan.buttonText}
      </button>
    </div>
  );
};

// --- Component: PricingTable (Main) ---

/**
 * A responsive, enterprise-ready pricing comparison table component.
 */
const PricingTable: React.FC<PricingTableProps> = ({
  plans,
  billingCycle,
  onSelect,
  onCycleChange,
  cycleToggleLabel,
  activePlanId,
  className,
  ...props
}) => {
  // Filter out lifetime plans from billing cycle toggle
  const hasNonLifetimePlans = plans.some(plan => !plan.isLifetime);

  return (
    <div className={`container mx-auto py-8 md:py-12 ${className}`} {...props}>
      {onCycleChange && hasNonLifetimePlans && (
        <BillingCycleToggle
          billingCycle={billingCycle}
          onCycleChange={onCycleChange}
          label={cycleToggleLabel}
        />
      )}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3 md:grid-cols-2">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            billingCycle={plan.isLifetime ? 'monthly' : billingCycle}
            onSelect={onSelect}
            isActive={plan.id === activePlanId}
          />
        ))}
      </div>
    </div>
  );
};

export default PricingTable;
