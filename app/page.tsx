"use client";

import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import Link from "next/link";
import GrinchPortrait from "@/components/GrinchPortrait";
import { actionGetCompetitions } from "./actions";

interface CompetitionSummary {
  id: string;
  name: string;
  createdAt: number;
}

export default function Home() {
  const [competitions, setCompetitions] = useState<CompetitionSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    actionGetCompetitions()
      .then((data) => {
        if (active) setCompetitions(Array.isArray(data) ? data : []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="shell-width">
      <section className="home-hero">
        <div className="hero-copy">
          <h1>Christmas sweaters, judged with a Grinch's eye.</h1>
          <p>
            Upload a photo for an instant score and a very particular catchphrase, or bring the
            whole group to Whoville.
          </p>
          <div className="hero-actions">
            <Button component={Link} href="/evaluate/single" variant="contained" size="large">
              Evaluate a sweater
            </Button>
            <Button
              component={Link}
              href="/competition/new"
              variant="outlined"
              color="secondary"
              size="large"
            >
              Create a competition
            </Button>
          </div>
          <div className="hero-meta">
            <span>One photo, one score</span>
            <span>Competitions for the whole group</span>
          </div>
        </div>
        <GrinchPortrait />
      </section>

      <section className="action-grid" aria-label="Get started">
        <article className="action-panel action-panel-single">
          <div>
            <h2>One sweater, one verdict</h2>
            <p>
              Upload a photo or use your camera. Get a score out of 100 and a catchphrase from the
              judge.
            </p>
          </div>
          <Link className="panel-link" href="/evaluate/single">
            Evaluate a sweater
          </Link>
        </article>
        <article className="action-panel action-panel-competition">
          <div>
            <h2>Bring the whole ugly-sweater party</h2>
            <p>
              Add contestants, evaluate every look, and finalize a ranking worth sharing.
            </p>
          </div>
          <Link className="panel-link" href="/competition/new">
            Create a competition
          </Link>
        </article>
      </section>

      {loading ? (
        <section className="recent-section">
          <div className="section-heading">
            <h2>Recent competitions</h2>
          </div>
          <p className="panel-description">Loading competitions...</p>
        </section>
      ) : competitions.length > 0 ? (
        <section className="recent-section">
          <div className="section-heading">
            <h2>Recent competitions</h2>
            <span>{competitions.length} total</span>
          </div>
          <div className="competition-list">
            {competitions.map((competition) => (
              <Link
                className="competition-row"
                key={competition.id}
                href={`/competition/${competition.id}`}
              >
                <span>
                  <strong>{competition.name}</strong>
                  <small>Created {new Date(competition.createdAt).toLocaleDateString()}</small>
                </span>
                <span className="row-action">Open competition</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
