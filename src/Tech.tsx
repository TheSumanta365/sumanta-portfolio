import amazonwebservices from "devicon/icons/amazonwebservices/amazonwebservices-original.svg";
import kubernetes from "devicon/icons/kubernetes/kubernetes-original.svg";
import docker from "devicon/icons/docker/docker-original.svg";
import terraform from "devicon/icons/terraform/terraform-original.svg";
import ansible from "devicon/icons/ansible/ansible-original.svg";
import jenkins from "devicon/icons/jenkins/jenkins-original.svg";
import argocd from "devicon/icons/argocd/argocd-original.svg";
import prometheus from "devicon/icons/prometheus/prometheus-original.svg";
import grafana from "devicon/icons/grafana/grafana-original.svg";
import linux from "devicon/icons/linux/linux-original.svg";
import git from "devicon/icons/git/git-original.svg";
import github from "devicon/icons/github/github-original.svg";
import bash from "devicon/icons/bash/bash-original.svg";
import python from "devicon/icons/python/python-original.svg";
import java from "devicon/icons/java/java-original.svg";
import mysql from "devicon/icons/mysql/mysql-original.svg";
import { useState } from "react";
import { core, groups, tools } from "./data";
import { Pause, Play } from "lucide-react";
const logos: Record<string, string> = {
  amazonwebservices,
  kubernetes,
  docker,
  terraform,
  ansible,
  jenkins,
  argocd,
  prometheus,
  grafana,
  linux,
  git,
  github,
  bash,
  python,
  java,
  mysql,
};
export function Logo({ name }: { name: string }) {
  return (
    <img
      className="techLogo"
      src={logos[tools[name][0]]}
      alt=""
      width="44"
      height="44"
    />
  );
}
function TechLink({
  name,
  full = false,
  duplicate = false,
}: {
  name: string;
  full?: boolean;
  duplicate?: boolean;
}) {
  const [, url, usage] = tools[name];
  return (
    <a
      href={"https://" + url}
      target="_blank"
      rel="noopener noreferrer"
      title={usage}
      tabIndex={duplicate ? -1 : 0}
    >
      <Logo name={name} />
      <strong>{name}</strong>
      {full && <span>{usage}</span>}
    </a>
  );
}
export function Ribbon() {
  const [paused, set] = useState(false);
  return (
    <div className="ribbon">
      <div>
        My
        <br />
        Tech Stack
      </div>
      <div className="viewport">
        <div className={"track " + (paused ? "paused" : "")}>
          {[0, 1].map((i) => (
            <div key={i} aria-hidden={i === 1}>
              {core.map((name) => (
                <TechLink key={name} name={name} duplicate={!!i} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        className="pause"
        aria-label={paused ? "Play ribbon" : "Pause ribbon"}
        onClick={() => set(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
export function Skills() {
  const [category, set] = useState("Core");
  const categories = { Core: core, ...groups } as Record<string, string[]>;
  return (
    <>
      <p>
        Tools from my work, training and personal projects. Select a tool for
        its official site.
      </p>
      <div className="filters">
        {Object.keys(categories).map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => set(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="tools" key={category}>
        {categories[category].map((n) => (
          <TechLink key={n} name={n} full />
        ))}
      </div>
    </>
  );
}
