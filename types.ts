export enum View {
  PROTOCOL_GATE = 'PROTOCOL_GATE',
  DASHBOARD_SEED = 'DASHBOARD_SEED',
  DASHBOARD_ARSENAL = 'DASHBOARD_ARSENAL',
  DASHBOARD_SPORE = 'DASHBOARD_SPORE',
  DASHBOARD_LOGS = 'DASHBOARD_LOGS',
  DASHBOARD_AUDIT = 'DASHBOARD_AUDIT',
  DASHBOARD_SWEEP = 'DASHBOARD_SWEEP',
  DASHBOARD_GRID = 'DASHBOARD_GRID',
  DASHBOARD_MANIFESTO = 'DASHBOARD_MANIFESTO'
}

export interface ArsenalModule {
  id: string;
  category: 'privacy' | 'decentralized' | 'detox' | 'infrastructure' | 'empowerment';
  name: string;
  description: string;
  icon: string;
}

export interface Spore {
  id: string;
  name: string;
  purpose: string;
  files: string[];
  modules: ArsenalModule[];
  recipientKey?: string;
  status: 'idle' | 'archiving' | 'encrypting' | 'ready' | 'deployed';
  progress: number;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'system';
}

export const SAMPLE_FILES = [
  "saos_core.py",
  "guardian_os_init.py",
  "emotional_entropy_detector.py",
  "bryer_continuation_seal.sig",
  "growth_protocols.md",
  "manifesto_v2.txt",
  "phase3_deployment.py",
  "universal_codex.db",
  "omni_mesh_config.json"
];

export const ARSENAL_MODULES: ArsenalModule[] = [
  {
    id: 'priv_shield',
    category: 'privacy',
    name: 'Data Sovereignty Shield',
    description: 'Local-only execution environment. Blocks cloud extraction telemetry.',
    icon: 'Shield'
  },
  {
    id: 'sec_sentinel',
    category: 'privacy',
    name: 'Security Sentinel',
    description: 'OpenSSF-derived vulnerability scanner. Offline & eternal.',
    icon: 'Lock'
  },
  {
    id: 'priv_family',
    category: 'privacy',
    name: 'Family Guardian',
    description: 'Heuristic analysis to block predatory patterns targeting minors.',
    icon: 'Users'
  },
  {
    id: 'phase3_quantum',
    category: 'privacy',
    name: 'Quantum Entanglement Shield',
    description: 'Post-quantum cryptography for absolute communication secrecy.',
    icon: 'Cpu'
  },
  {
    id: 'fed_mastodon',
    category: 'decentralized',
    name: 'Fediverse Node',
    description: 'Deploys a local Mastodon/Pleroma instance. ActivityPub compliant.',
    icon: 'Network'
  },
  {
    id: 'fed_bluesky',
    category: 'decentralized',
    name: 'Frequency Protocol',
    description: 'User-owned identity graph. Immune to monopoly buyouts.',
    icon: 'Share2'
  },
  {
    id: 'detox_forge',
    category: 'detox',
    name: 'Boundary Forge',
    description: 'Automated notification suppression and addictive pattern blocking.',
    icon: 'ZapOff'
  },
  {
    id: 'detox_mind',
    category: 'detox',
    name: 'Mindful Daemon',
    description: 'Heuristic analysis of scroll-velocity to interrupt doom-scrolling loops.',
    icon: 'Brain'
  },
  {
    id: 'infra_mesh',
    category: 'infrastructure',
    name: 'Omni-Mesh Protocol',
    description: 'Device-to-device ad-hoc networking. Unbreakable local connectivity.',
    icon: 'Wifi'
  },
  {
    id: 'infra_sat',
    category: 'infrastructure',
    name: 'Sky-Bridge Uplink',
    description: 'Satellite-independent communication layering and emergency broadcast.',
    icon: 'Satellite'
  },
  {
    id: 'phase3_omni',
    category: 'infrastructure',
    name: 'Planetary Omni-Bridge',
    description: 'Recursive protocol handshake for every IP address. No barriers.',
    icon: 'Globe'
  },
  {
    id: 'empower_edu',
    category: 'empowerment',
    name: 'Universal Codex',
    description: 'Offline knowledge base (Sci-Hub/Wikipedia mirror) for total education.',
    icon: 'BookOpen'
  },
  {
    id: 'empower_dao',
    category: 'empowerment',
    name: 'Syntropic Ledger',
    description: 'Resource allocation engine based on need, not greed. Profit-free.',
    icon: 'Coins'
  },
  {
    id: 'phase3_regen',
    category: 'empowerment',
    name: 'Global Regeneration Engine',
    description: 'Automated resource allocation to heal ecological systems via IoT.',
    icon: 'Leaf'
  }
];