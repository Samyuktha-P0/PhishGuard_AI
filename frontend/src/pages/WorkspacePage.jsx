import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FiAlertCircle,
  FiDatabase,
  FiLink,
  FiLoader,
  FiRotateCcw,
  FiSearch,
  FiShield,
  FiTrash2,
  FiUser,
} from 'react-icons/fi';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import ScanResultCard from '../components/ScanResultCard';
import { useAuth } from '../context/AuthContext';
import {
  clearUserScans,
  createUserScan,
  deleteUserScan,
  fetchUserScans,
} from '../utils/api';
import { validateUrl } from '../utils/urlValidator';

export default function WorkspacePage() {
  const { username: routeUsername } = useParams();
  const { user, token, authLoading, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('intercept'); // 'intercept' | 'dataset'
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [activeResult, setActiveResult] = useState(null);

  const [datasetLoading, setDatasetLoading] = useState(true);
  const [scans, setScans] = useState([]);
  const [stats, setStats] = useState({
    totalScans: 0,
    legitimateCount: 0,
    phishingCount: 0,
  });

  const [datasetFilter, setDatasetFilter] = useState('all'); // 'all' | 'legitimate' | 'phishing'
  const [datasetSearch, setDatasetSearch] = useState('');

  const pendingHandledRef = useRef(false);

  const loadDataset = useCallback(async () => {
    if (!token) return;
    setDatasetLoading(true);
    try {
      const data = await fetchUserScans(token);
      setScans(data.scans || []);
      setStats(
        data.stats || {
          totalScans: 0,
          legitimateCount: 0,
          phishingCount: 0,
        }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setDatasetLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (isAuthenticated && token) {
      loadDataset();
    }
  }, [isAuthenticated, token, loadDataset]);

  const executeInterceptScan = useCallback(
    async (candidateUrl) => {
      const validation = validateUrl(candidateUrl);
      if (!validation.valid) {
        setError(validation.error);
        return;
      }

      setError('');
      setIsScanning(true);

      try {
        // Brief transition for responsive scan feedback while persisting to user's backend dataset
        const [data] = await Promise.all([
          createUserScan(token, candidateUrl.trim()),
          new Promise((resolve) => setTimeout(resolve, 650)),
        ]);
        setActiveResult(data.scan);
        setScans((prev) => [data.scan, ...prev]);
        if (data.stats) {
          setStats(data.stats);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsScanning(false);
      }
    },
    [token]
  );

  // If navigated from Hero quick-scan bar with a pendingUrl, run it automatically into this user's dataset
  useEffect(() => {
    const pendingUrl = location.state?.pendingUrl;
    if (
      pendingUrl &&
      !pendingHandledRef.current &&
      isAuthenticated &&
      user &&
      token
    ) {
      pendingHandledRef.current = true;
      setUrlInput(pendingUrl);
      setActiveTab('intercept');
      executeInterceptScan(pendingUrl);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [executeInterceptScan, isAuthenticated, location.pathname, location.state, navigate, token, user]);

  const filteredScans = useMemo(() => {
    const term = datasetSearch.trim().toLowerCase();
    return scans.filter((item) => {
      const matchesFilter =
        datasetFilter === 'all' ? true : item.status === datasetFilter;
      const matchesSearch =
        !term ||
        item.scannedUrl.toLowerCase().includes(term) ||
        item.hostname.toLowerCase().includes(term);
      return matchesFilter && matchesSearch;
    });
  }, [datasetFilter, datasetSearch, scans]);

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-cyan-300">
          <FiLoader className="h-5 w-5 animate-spin" />
          <span>Loading your workspace...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/auth" replace />;
  }

  // Enforce per-user workspace isolation at the route level as well
  if (decodeURIComponent(routeUsername || '') !== user.username) {
    return <Navigate to={`/workspace/${encodeURIComponent(user.username)}`} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    executeInterceptScan(urlInput);
  };

  const handleDeleteRecord = async (scanId) => {
    try {
      const data = await deleteUserScan(token, scanId);
      setScans((prev) => prev.filter((item) => item.id !== scanId));
      if (data.stats) setStats(data.stats);
      if (activeResult?.id === scanId) {
        setActiveResult(null);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleClearDataset = async () => {
    try {
      const data = await clearUserScans(token);
      setScans([]);
      setActiveResult(null);
      if (data.stats) setStats(data.stats);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Per-User Personalized Header Card */}
        <div className="glass-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                <FiShield className="h-3.5 w-3.5" />
                <span>Private Workspace • User #{user.id}</span>
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {user.username}&apos;s URL Testing &amp; Interception Workspace
              </h1>
              <p className="mt-1.5 text-sm text-slate-400">
                All websites you test and intercept here are stored strictly in{' '}
                <span className="text-slate-200 font-medium">{user.username}&apos;s</span>{' '}
                isolated dataset.
              </p>
            </div>

            {/* Corner User Identity Card */}
            <div className="flex items-center gap-3.5 self-start rounded-2xl border border-slate-700/80 bg-navy-950/90 px-4 py-3 md:self-auto">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/25 to-blue-600/25 text-cyan-300 border border-cyan-500/30">
                <FiUser className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">{user.username}</p>
                <p className="truncate text-xs text-cyan-300">
                  {user.profession} • Age {user.age}
                </p>
                <p className="truncate font-mono text-[11px] text-slate-400">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Per-User Dataset Summary Counters */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-navy-950/75 p-4">
              <p className="text-xs font-medium text-slate-400">
                Total Tested by {user.username}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-white">{stats.totalScans}</p>
            </div>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
              <p className="text-xs font-medium text-emerald-300">Legitimate Websites</p>
              <p className="mt-1 font-mono text-2xl font-bold text-emerald-400">
                {stats.legitimateCount}
              </p>
            </div>
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
              <p className="text-xs font-medium text-rose-300">Potential Phishing</p>
              <p className="mt-1 font-mono text-2xl font-bold text-rose-400">
                {stats.phishingCount}
              </p>
            </div>
          </div>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('intercept')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'intercept'
                ? 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-200'
                : 'border border-slate-800 bg-navy-900 text-slate-400 hover:text-white'
            }`}
          >
            <FiSearch className="h-4 w-4" />
            Test &amp; Intercept Website
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dataset')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === 'dataset'
                ? 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-200'
                : 'border border-slate-800 bg-navy-900 text-slate-400 hover:text-white'
            }`}
          >
            <FiDatabase className="h-4 w-4" />
            {user.username}&apos;s Dataset ({stats.totalScans})
          </button>
        </div>

        {/* TAB 1: Test & Intercept Website (NO sample example buttons below) */}
        {activeTab === 'intercept' && (
          <div className="glass-card mt-5 rounded-2xl p-5 shadow-glow sm:p-8">
            <h2 className="text-lg font-semibold text-white">
              Test &amp; Intercept Website URL
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Enter any website URL below to inspect its structure and save the result to{' '}
              {user.username}&apos;s dataset.
            </p>

            <form onSubmit={handleSubmit} className="mt-5" noValidate>
              <label
                htmlFor="workspace-url-input"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
              >
                Website URL
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <FiLink className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="workspace-url-input"
                    type="url"
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value);
                      if (error) setError('');
                    }}
                    disabled={isScanning}
                    placeholder="https://example.com"
                    className={`w-full rounded-xl border bg-navy-950/90 py-3.5 pl-10 pr-4 font-mono text-sm text-white placeholder-slate-500 transition-colors focus:outline-none disabled:opacity-60 ${
                      error
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-cyan-400/70'
                    }`}
                  />
                </div>

                <div className="flex gap-2.5">
                  <button
                    type="submit"
                    disabled={isScanning}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-all hover:from-cyan-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                  >
                    {isScanning ? (
                      <>
                        <FiLoader className="h-4 w-4 animate-spin" />
                        Intercepting...
                      </>
                    ) : (
                      <>
                        <FiSearch className="h-4 w-4" />
                        Scan URL
                      </>
                    )}
                  </button>

                  {(urlInput || activeResult) && !isScanning && (
                    <button
                      type="button"
                      onClick={() => {
                        setUrlInput('');
                        setError('');
                        setActiveResult(null);
                      }}
                      title="Clear current input and result"
                      className="inline-flex items-center justify-center rounded-xl border border-slate-700/80 bg-navy-950 px-3.5 py-3.5 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                      aria-label="Reset input"
                    >
                      <FiRotateCcw className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-3 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300"
                >
                  <FiAlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}
            </form>

            {isScanning && (
              <div className="mt-6 rounded-2xl border border-cyan-500/25 bg-navy-950/90 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <FiShield className="h-5 w-5 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Intercepting &amp; Analysing URL...
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-cyan-300">
                      Extracting URL features and saving to {user.username}&apos;s dataset
                    </p>
                  </div>
                </div>
                <div className="relative mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="animate-scan-line absolute inset-y-0 w-1/2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400" />
                </div>
              </div>
            )}

            {!isScanning && activeResult && <ScanResultCard result={activeResult} />}
          </div>
        )}

        {/* TAB 2: User's Isolated Dataset */}
        {activeTab === 'dataset' && (
          <div className="glass-card mt-5 rounded-2xl p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {user.username}&apos;s Scanned Website Dataset
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Private record list belonging exclusively to {user.username} ({user.email}).
                </p>
              </div>

              {scans.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearDataset}
                  className="inline-flex items-center gap-1.5 self-start rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20 sm:self-auto"
                >
                  <FiTrash2 className="h-3.5 w-3.5" />
                  Clear My Dataset
                </button>
              )}
            </div>

            {/* Filters */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: `All (${stats.totalScans})` },
                  { id: 'legitimate', label: `Legitimate (${stats.legitimateCount})` },
                  { id: 'phishing', label: `Potential Phishing (${stats.phishingCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setDatasetFilter(f.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      datasetFilter === f.id
                        ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35'
                        : 'bg-navy-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="relative sm:w-64">
                <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={datasetSearch}
                  onChange={(e) => setDatasetSearch(e.target.value)}
                  placeholder="Filter by domain or URL..."
                  className="w-full rounded-xl border border-slate-800 bg-navy-950 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>
            </div>

            {/* Dataset Rows */}
            {datasetLoading ? (
              <div className="py-12 text-center text-sm text-slate-400">
                Loading {user.username}&apos;s dataset...
              </div>
            ) : filteredScans.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-800 bg-navy-950/50 p-8 text-center">
                <p className="text-sm text-slate-300">
                  {scans.length === 0
                    ? `No websites in ${user.username}'s dataset yet.`
                    : 'No dataset entries match your current filter.'}
                </p>
                {scans.length === 0 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('intercept')}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Test Your First Website
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {filteredScans.map((item) => {
                  const isPhish = item.status === 'phishing';
                  const isSelected = activeResult?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        isSelected
                          ? 'border-cyan-500/50 bg-cyan-500/10'
                          : 'border-slate-800 bg-navy-950/75 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                isPhish
                                  ? 'bg-rose-500/15 text-rose-300'
                                  : 'bg-emerald-500/15 text-emerald-300'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isPhish ? 'bg-rose-400' : 'bg-emerald-400'
                                }`}
                              />
                              {item.statusLabel}
                            </span>
                            <span className="font-mono text-xs text-slate-400">
                              {item.confidence}% confidence
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {new Date(item.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="mt-1.5 truncate font-mono text-sm text-white">
                            {item.scannedUrl}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveResult(item);
                              setUrlInput(item.scannedUrl);
                              setActiveTab('intercept');
                            }}
                            className="rounded-lg border border-slate-700 bg-navy-900 px-3 py-1.5 text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-500/50"
                          >
                            View Report
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRecord(item.id)}
                            className="rounded-lg border border-slate-800 bg-navy-900 p-2 text-slate-400 transition-colors hover:border-rose-500/40 hover:text-rose-300"
                            aria-label="Delete scan record"
                          >
                            <FiTrash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
