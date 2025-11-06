'use client';

import { useState } from 'react';
import { AgentForm } from '../components/AgentForm';
import type { AgentResponse } from '../lib/types';

export default function Home() {
  const [result, setResult] = useState<AgentResponse | null>(null);

  return (
    <main>
      <div className="container">
        <header>
          <div className="badge">
            <strong>Agentic Operator</strong>
            Dropshipping launch blueprints in under 60 seconds
          </div>
          <h1>Launch a defensible dropshipping brand with an AI operator in the loop.</h1>
          <p>
            Paste your concept, set your runway, and the agent reverse-engineers product selections, supplier stacks,
            marketing sprints, and operational checklists. Ship smarter, reduce guesswork, and enter the market with traction.
          </p>
        </header>

        <div className="grid">
          <AgentForm onResult={setResult} />

          <section className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {result ? (
              <>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span>Confidence Score</span>
                    <strong>{result.summary.confidenceScore}/100</strong>
                  </div>
                  <div className="summary-item">
                    <span>Launch Horizon</span>
                    <strong>{result.summary.launchTimeline}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Stage</span>
                    <strong>{result.summary.stage.toUpperCase()}</strong>
                  </div>
                </div>

                <div className="result-section">
                  <h3>Strategic Headline</h3>
                  <p className="section-body">{result.summary.headline}</p>
                </div>

                <div className="result-section">
                  <h3>Quick Stats</h3>
                  <ul>
                    {result.quickStats.map((stat) => (
                      <li key={stat.metric}>
                        <strong>{stat.metric}:</strong> {stat.value}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="result-section">
                  <h3>Opportunity Stack</h3>
                  <div className="results">
                    {result.opportunities.map((opportunity) => (
                      <div key={opportunity.title} className="card" style={{ gap: '0.75rem' }}>
                        <h2>{opportunity.title}</h2>
                        <p>{opportunity.description}</p>
                        <p>
                          <strong>Price band:</strong> {opportunity.priceBand}
                        </p>
                        <div>
                          <strong>Differentiators</strong>
                          <ul>
                            {opportunity.differentiators.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong>Supplier targets</strong>
                          <ul>
                            {opportunity.suppliers.map((supplier) => (
                              <li key={supplier.name}>
                                <a href={supplier.link} target="_blank" rel="noreferrer">
                                  {supplier.name}
                                </a>{' '}
                                — {supplier.note}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="result-section">
                  <h3>Marketing Engine</h3>
                  <div className="results">
                    {result.marketing.map((channel) => (
                      <div key={channel.channel} className="card" style={{ gap: '0.75rem' }}>
                        <h2>{channel.channel}</h2>
                        <p>{channel.angle}</p>
                        <div>
                          <strong>Creative direction</strong>
                          <p>{channel.creative}</p>
                        </div>
                        <div>
                          <strong>Cadence</strong>
                          <p>{channel.cadence}</p>
                        </div>
                        <div>
                          <strong>Watch metrics</strong>
                          <ul>
                            {channel.metrics.map((metric) => (
                              <li key={metric}>{metric}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="result-section">
                  <h3>Operations Sprint</h3>
                  <div className="results">
                    {result.operations.map((item) => (
                      <div key={item.title} className="card" style={{ gap: '0.75rem' }}>
                        <h2>{item.title}</h2>
                        <p>
                          <strong>Owner:</strong> {item.owner}
                        </p>
                        <p>
                          <strong>Due in:</strong> {item.dueInDays} days
                        </p>
                        <div>
                          <strong>Actions</strong>
                          <ul>
                            {item.actions.map((action) => (
                              <li key={action}>{action}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="result-section">
                  <h3>Analytics Ops</h3>
                  <p>
                    <strong>North star metric:</strong> {result.analytics.northStarMetric}
                  </p>
                  <div>
                    <strong>Instrumentation priorities</strong>
                    <ul>
                      {result.analytics.instrumentation.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <p>
                    <strong>Contingency:</strong> {result.analytics.contingencyPlan}
                  </p>
                </div>

                <div className="result-section">
                  <h3>Next experiments</h3>
                  <ul>
                    {result.followUps.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h2>Drop-in operator co-pilot</h2>
                <p>
                  Feed the agent with your niche, audience, and runway and receive a manufacturing-ready offer stack, go-to-market cadences,
                  and operational playbooks to launch with confidence.
                </p>
                <ul>
                  <li>Curated supplier recommendations matched to your fulfillment priorities.</li>
                  <li>Channel-specific growth plays with cadence and metric guardrails.</li>
                  <li>Operations checklist primed for rapid validation and scale.</li>
                </ul>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
