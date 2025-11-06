'use client';

import { useState } from 'react';
import type { AgentPayload, AgentResponse } from '../lib/types';

interface AgentFormProps {
  onResult: (result: AgentResponse) => void;
}

const marketingChannels = [
  { label: 'TikTok', value: 'tiktok' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'Email', value: 'email' },
  { label: 'Paid Ads', value: 'ads' },
  { label: 'SEO', value: 'seo' }
];

const budgets = [
  'Under $1,000',
  '$1,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000+'
];

const tones: AgentPayload['tone'][] = ['analytical', 'pragmatic', 'ambitious'];

const fulfillmentOptions: { label: string; value: AgentPayload['fulfillmentPreference'] }[] = [
  { label: 'AliExpress / CJDropshipping', value: 'aliexpress' },
  { label: 'Spocket (US/EU warehouses)', value: 'spocket' },
  { label: 'Zendrop (fast US shipping)', value: 'zendrop' },
  { label: 'Blended stack', value: 'mixed' }
];

const regions: { label: string; value: AgentPayload['region'] }[] = [
  { label: 'United States / Canada', value: 'us' },
  { label: 'Europe (EU/UK)', value: 'eu' },
  { label: 'Global focus', value: 'global' }
];

export function AgentForm({ onResult }: AgentFormProps) {
  const [businessName, setBusinessName] = useState('');
  const [niche, setNiche] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [budget, setBudget] = useState(budgets[0]);
  const [marketingFocus, setMarketingFocus] = useState<string[]>(['tiktok', 'ads']);
  const [fulfillmentPreference, setFulfillmentPreference] = useState<AgentPayload['fulfillmentPreference']>('aliexpress');
  const [region, setRegion] = useState<AgentPayload['region']>('us');
  const [tone, setTone] = useState<AgentPayload['tone']>('pragmatic');
  const [priorities, setPriorities] = useState('conversion, automation');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleMarketingFocus = (value: string) => {
    setMarketingFocus((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName,
          niche,
          targetAudience,
          budget,
          marketingFocus,
          fulfillmentPreference,
          region,
          tone,
          priorities
        })
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.error ?? 'Agent failed');
      }

      const data = (await response.json()) as AgentResponse;
      onResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.35rem' }} onSubmit={handleSubmit}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div>
          <label htmlFor="businessName">Brand or venture name</label>
          <input
            id="businessName"
            name="businessName"
            placeholder="E.g. NovaGlow Skincare"
            value={businessName}
            onChange={(event) => setBusinessName(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="niche">Product niche / category</label>
          <input
            id="niche"
            name="niche"
            placeholder="E.g. blue light wellness accessories"
            value={niche}
            onChange={(event) => setNiche(event.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="targetAudience">Target audience</label>
          <textarea
            id="targetAudience"
            name="targetAudience"
            placeholder="Describe your ideal customers, lifestyles, and major pain points."
            value={targetAudience}
            onChange={(event) => setTargetAudience(event.target.value)}
            required
          />
        </div>

        <div className="grid" style={{ gap: '1rem' }}>
          <div>
            <label htmlFor="budget">Budget runway</label>
            <select id="budget" value={budget} onChange={(event) => setBudget(event.target.value)}>
              {budgets.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="fulfillmentPreference">Fulfillment stack</label>
            <select
              id="fulfillmentPreference"
              value={fulfillmentPreference}
              onChange={(event) => setFulfillmentPreference(event.target.value as AgentPayload['fulfillmentPreference'])}
            >
              {fulfillmentOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="region">Primary market</label>
            <select id="region" value={region} onChange={(event) => setRegion(event.target.value as AgentPayload['region'])}>
              {regions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="tone">Agent tone</label>
            <select id="tone" value={tone} onChange={(event) => setTone(event.target.value as AgentPayload['tone'])}>
              {tones.map((option) => (
                <option key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label>Marketing focus</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            {marketingChannels.map((channel) => {
              const active = marketingFocus.includes(channel.value);
              return (
                <button
                  key={channel.value}
                  type="button"
                  onClick={() => toggleMarketingFocus(channel.value)}
                  className="badge"
                  style={{
                    borderColor: active ? 'rgba(56, 189, 248, 0.75)' : 'rgba(56, 189, 248, 0.2)',
                    color: active ? '#0f172a' : '#38bdf8',
                    background: active ? 'linear-gradient(135deg, #38bdf8, #818cf8)' : 'rgba(8, 47, 73, 0.35)'
                  }}
                >
                  <strong>{channel.label}</strong>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="priorities">Operator priorities or constraints</label>
          <textarea
            id="priorities"
            name="priorities"
            placeholder="List priorities like conversion, acquisition, automation, retention, branding."
            value={priorities}
            onChange={(event) => setPriorities(event.target.value)}
          />
        </div>
      </div>

      {error ? (
        <div className="badge" style={{ borderColor: 'rgba(248, 113, 113, 0.6)', color: '#fecaca', background: 'rgba(127, 29, 29, 0.35)' }}>
          <strong>Error</strong>
          {error}
        </div>
      ) : null}

      <button className="primary" type="submit" disabled={loading}>
        {loading ? 'Synthesizing launch plan…' : 'Generate launch blueprint'}
      </button>
    </form>
  );
}
