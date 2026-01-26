// /src/config/app-config.ts - Protocol Persona (Web3)

interface AppConfig {
  version: 'web3';
  name: string;
  tagline: string;
  domain: string;
  branding: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
  roles: Array<{
    name: string;
    icon: string;
    description: string;
    questionBank: string;
  }>;
  terminology: {
    roleLabel: string;
    rolePrompt: string;
    scanButton: string;
    reportTitle: string;
  };
}

export const APP_CONFIG: AppConfig = {
  version: 'web3',
  name: 'Protocol Persona',
  tagline: 'Decode your team\'s cognitive protocol',
  domain: 'protocolpersona.com',
  branding: {
    primaryColor: '#6366F1', // Indigo
    secondaryColor: '#10B981', // Emerald
    accentColor: '#F59E0B', // Amber
  },
  roles: [
    { name: 'Developer', icon: 'Terminal', description: 'Smart contracts & dApps', questionBank: 'developer.json' },
    { name: 'Security Auditor', icon: 'ShieldCheck', description: 'Code security & audits', questionBank: 'security-auditor.json' },
    { name: 'AI/Web3 Engineer', icon: 'Cpu', description: 'AI integration & ML', questionBank: 'ai-web3-engineer.json' },
    { name: 'Project/Programme Manager', icon: 'Target', description: 'Project leadership', questionBank: 'project-programme-manager.json' },
    { name: 'Community Manager', icon: 'Users', description: 'Community building', questionBank: 'community-manager.json' },
    { name: 'Marketing/Growth Specialist', icon: 'TrendingUp', description: 'Growth & marketing', questionBank: 'marketing-growth-specialist.json' },
    { name: 'Legal/Compliance Officer', icon: 'FileText', description: 'Legal & compliance', questionBank: 'legal-compliance-officer.json' },
    { name: 'Product Manager', icon: 'BarChart', description: 'Product strategy', questionBank: 'product-manager.json' },
    { name: 'KOL', icon: 'Radio', description: 'Thought leadership', questionBank: 'kol.json' },
    { name: 'Content Creator', icon: 'Sparkles', description: 'Content & media', questionBank: 'content-creator.json' },
    { name: 'Writer/Copywriter', icon: 'FileText', description: 'Writing & copy', questionBank: 'writer-copywriter.json' },
  ],
  terminology: {
    roleLabel: 'WEB3 ROLE',
    rolePrompt: 'Choose the role that best describes your primary activity in Web3',
    scanButton: 'Initiate Scan',
    reportTitle: 'Strategic Report',
  },
};

export default APP_CONFIG;
