const SUSPICIOUS_KEYWORDS = [
  'login',
  'verify',
  'secure',
  'update',
  'account',
  'signin',
  'banking',
  'paypal',
  'wallet',
  'confirm',
  'suspended',
  'unlock',
  'auth',
  'credential',
];

const HIGH_RISK_SAMPLE_TLDS = [
  '.xyz',
  '.top',
  '.tk',
  '.ml',
  '.ga',
  '.cf',
  '.gq',
  '.click',
  '.zip',
  '.work',
  '.support',
];

const IPV4_REGEX =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

/**
 * Validates raw user input and normalizes it into a URL object when valid.
 * Rejects unsupported protocols, whitespace, and malformed hostnames.
 */
export function validateUrl(rawInput) {
  const trimmed = (rawInput || '').trim();

  if (!trimmed) {
    return {
      valid: false,
      error: 'Please enter a website URL before scanning.',
    };
  }

  if (/\s/.test(trimmed)) {
    return {
      valid: false,
      error: 'URLs cannot contain spaces. Please remove any spaces and try again.',
    };
  }

  const schemeMatch = trimmed.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):\/\//);
  const inlineSchemeMatch = trimmed.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);

  if (schemeMatch) {
    const scheme = schemeMatch[1].toLowerCase();
    if (scheme !== 'http' && scheme !== 'https') {
      return {
        valid: false,
        error: `Unsupported protocol "${scheme}://". Please enter an http:// or https:// URL.`,
      };
    }
  } else if (inlineSchemeMatch && !trimmed.includes('.')) {
    return {
      valid: false,
      error: 'Unsupported URL format. Please enter a valid http:// or https:// website URL.',
    };
  }

  const normalizedString = schemeMatch ? trimmed : `https://${trimmed}`;

  let parsed;
  try {
    parsed = new URL(normalizedString);
  } catch {
    return {
      valid: false,
      error: 'Invalid URL syntax. Example of a valid URL: https://example.com',
    };
  }

  const hostname = parsed.hostname;
  if (!hostname || hostname.startsWith('.') || hostname.endsWith('.') || hostname.includes('..')) {
    return {
      valid: false,
      error: 'Please enter a valid domain name (e.g., https://example.com).',
    };
  }

  const isIp = IPV4_REGEX.test(hostname);
  const hasValidDomainShape =
    hostname.includes('.') &&
    hostname.split('.').every((label) => /^[a-zA-Z0-9-]{1,63}$/.test(label)) &&
    hostname.split('.').pop().length >= 2;

  if (!isIp && !hasValidDomainShape) {
    return {
      valid: false,
      error: 'Please enter a complete domain or IP address (e.g., https://example.com).',
    };
  }

  return {
    valid: true,
    parsedUrl: parsed,
    normalizedUrl: parsed.href,
    protocolExplicit: Boolean(schemeMatch),
  };
}

/**
 * Generates clearly labelled DEMO analysis results based on observable syntactic URL traits.
 * This is temporary frontend placeholder logic until the ML backend API is connected.
 */
export function analyzeUrlDemo(parsedUrl, originalInput = '') {
  const href = parsedUrl.href;
  const hostname = parsedUrl.hostname.toLowerCase();
  const pathname = parsedUrl.pathname.toLowerCase();
  const isHttps = parsedUrl.protocol === 'https:';
  const isIpAddress = IPV4_REGEX.test(hostname);
  const hasAtSymbol = href.includes('@');
  const hasPunycode = hostname.includes('xn--');
  const hyphenCount = (hostname.match(/-/g) || []).length;
  const urlLength = href.length;
  const queryParamCount = Array.from(parsedUrl.searchParams.keys()).length;

  const hostParts = hostname.split('.');
  const subdomainCount = isIpAddress ? 0 : Math.max(0, hostParts.length - 2);
  const tld = isIpAddress ? 'IPv4 Host' : `.${hostParts[hostParts.length - 1]}`;

  const matchedHostKeywords = SUSPICIOUS_KEYWORDS.filter((kw) => hostname.includes(kw));
  const matchedPathKeywords = SUSPICIOUS_KEYWORDS.filter(
    (kw) => !hostname.includes(kw) && pathname.includes(kw)
  );
  const hasSuspiciousTld = HIGH_RISK_SAMPLE_TLDS.includes(tld);

  let riskScore = 0;
  const checks = [];

  // 1. Protocol Check
  if (!isHttps) {
    riskScore += 20;
    checks.push({
      label: 'Transport Protocol',
      value: 'HTTP (Unencrypted)',
      status: 'danger',
      detail: 'Uses unencrypted HTTP instead of HTTPS, a common trait in hastily deployed phishing pages.',
    });
  } else {
    checks.push({
      label: 'Transport Protocol',
      value: 'HTTPS Enabled',
      status: 'safe',
      detail: 'Uses encrypted HTTPS transport (note: HTTPS alone does not guarantee site safety).',
    });
  }

  // 2. Host Type (IP vs Domain)
  if (isIpAddress) {
    riskScore += 35;
    checks.push({
      label: 'Host Format',
      value: `Raw IP Address (${hostname})`,
      status: 'danger',
      detail: 'Legitimate public services rarely ask users to log in via a raw IP address.',
    });
  } else {
    checks.push({
      label: 'Host Format',
      value: `Domain (${hostname})`,
      status: 'safe',
      detail: 'Standard domain name structure detected rather than a direct numeric IP.',
    });
  }

  // 3. Special Characters (@ / Punycode)
  if (hasAtSymbol) {
    riskScore += 30;
    checks.push({
      label: 'Special Characters',
      value: '"@" Symbol Present',
      status: 'danger',
      detail: 'The "@" symbol in a URL can obscure the real destination host before it.',
    });
  } else if (hasPunycode) {
    riskScore += 25;
    checks.push({
      label: 'Domain Encoding',
      value: 'Punycode (xn--)',
      status: 'warn',
      detail: 'Internationalized punycode domain detected, which can occasionally be used in lookalike attacks.',
    });
  } else {
    checks.push({
      label: 'Special Obfuscation Tokens',
      value: 'None Detected',
      status: 'safe',
      detail: 'No "@" redirection characters or punycode spoofing prefixes found.',
    });
  }

  // 4. Hyphens & Subdomain Depth
  if (hyphenCount >= 2 || subdomainCount >= 2) {
    riskScore += hyphenCount >= 2 ? 15 : 0;
    riskScore += subdomainCount >= 2 ? 15 : 0;
    checks.push({
      label: 'Domain Complexity',
      value: `${subdomainCount} subdomain(s), ${hyphenCount} hyphen(s)`,
      status: 'warn',
      detail: 'Multiple subdomains or hyphens are frequently used to mimic trusted brand names.',
    });
  } else {
    checks.push({
      label: 'Domain Complexity',
      value: `${subdomainCount} subdomain(s), ${hyphenCount} hyphen(s)`,
      status: 'safe',
      detail: 'Compact domain hierarchy with minimal hyphenation.',
    });
  }

  // 5. Suspicious Keywords
  if (matchedHostKeywords.length > 0) {
    riskScore += 25;
    checks.push({
      label: 'Sensitive Domain Keywords',
      value: matchedHostKeywords.slice(0, 4).join(', '),
      status: 'danger',
      detail: 'Security/account lure keywords appear directly inside the hostname.',
    });
  } else if (matchedPathKeywords.length > 0) {
    riskScore += 8;
    checks.push({
      label: 'Path Keywords',
      value: matchedPathKeywords.slice(0, 3).join(', '),
      status: 'warn',
      detail: 'Authentication terms appear in the URL path; normal on login routes but worth verifying.',
    });
  } else {
    checks.push({
      label: 'Keyword Screening',
      value: 'No Lure Terms',
      status: 'safe',
      detail: 'No common phishing urgency or credential keywords detected in the URL.',
    });
  }

  // 6. TLD & URL Length
  if (hasSuspiciousTld) {
    riskScore += 20;
  }
  if (urlLength > 75) {
    riskScore += 12;
  }

  checks.push({
    label: 'URL Length & TLD',
    value: `${urlLength} chars • ${tld}`,
    status: hasSuspiciousTld || urlLength > 75 ? 'warn' : 'safe',
    detail: hasSuspiciousTld
      ? `Top-level domain "${tld}" is often flagged for higher abuse rates in demo heuristics.`
      : urlLength > 75
        ? 'Long URLs can hide suspicious parameters or deceptive domain segments.'
        : 'URL length and top-level domain fall within typical baseline ranges.',
  });

  const clampedRisk = Math.min(98, Math.max(4, riskScore));
  const isPhishing = clampedRisk >= 40;

  const sampleConfidence = isPhishing
    ? Math.min(96, Math.max(74, 62 + Math.round(clampedRisk * 0.35)))
    : Math.min(97, Math.max(82, 98 - Math.round(clampedRisk * 0.4)));

  return {
    isDemo: true,
    status: isPhishing ? 'phishing' : 'legitimate',
    statusLabel: isPhishing ? 'Potential Phishing Website' : 'Legitimate Website',
    confidence: sampleConfidence,
    demoRiskScore: clampedRisk,
    scannedUrl: href,
    originalInput: originalInput.trim() || href,
    hostname,
    protocol: parsedUrl.protocol.replace(':', '').toUpperCase(),
    queryParamCount,
    urlLength,
    checks,
    summary: isPhishing
      ? 'Demo heuristic checks detected multiple suspicious URL characteristics commonly associated with phishing attempts.'
      : 'Demo heuristic checks did not find major structural phishing indicators in this URL syntax.',
    analyzedAt: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };
}
