import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search,
  Ship,
  Globe,
  Boxes,
  X,
  ChevronRight,
  Thermometer,
  Anchor,
  MapPin,
} from 'lucide-react';
import { Vessel, PortFacility, CargoContainer } from '../types';
import { GLOBAL_PORTS, CARGO_CONTAINERS } from '../data/mockMaritimeData';

interface GlobalSearchProps {
  vessels: Vessel[];
  selectedPort: PortFacility;
  onSelectVessel: (vessel: Vessel) => void;
  onSelectPort: (port: PortFacility) => void;
  onSelectContainer: (containerId: string) => void;
  placeholder?: string;
  className?: string;
}

type SearchCategoryFilter = 'all' | 'vessels' | 'ports' | 'containers';

type FlattenedResult =
  | { kind: 'vessel'; id: string; item: Vessel }
  | { kind: 'port'; id: string; item: PortFacility }
  | { kind: 'container'; id: string; item: CargoContainer };

const highlightMatch = (text: string, query: string): React.ReactNode => {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={i} className="bg-[#54D68C]/30 text-[#54D68C] rounded px-0.5 font-semibold">
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
};

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  vessels,
  selectedPort,
  onSelectVessel,
  onSelectPort,
  onSelectContainer,
  placeholder = 'Search vessels, ports, containers...',
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<SearchCategoryFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const containers: CargoContainer[] = CARGO_CONTAINERS;

  const matchedVessels = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return vessels.slice(0, 3);
    return vessels.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.imo.toLowerCase().includes(q) ||
        v.mmsi.toLowerCase().includes(q) ||
        v.destination.toLowerCase().includes(q) ||
        v.type.toLowerCase().includes(q) ||
        v.status.toLowerCase().includes(q)
    );
  }, [query, vessels]);

  const matchedPorts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOBAL_PORTS.slice(0, 3);
    return GLOBAL_PORTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q)
    );
  }, [query]);

  const matchedContainers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return containers.slice(0, 3);
    return containers.filter(
      (c) =>
        c.id.toLowerCase().includes(q) ||
        c.displayId.toLowerCase().includes(q) ||
        c.commodity.toLowerCase().includes(q) ||
        c.origin.toLowerCase().includes(q) ||
        c.destination.toLowerCase().includes(q) ||
        c.vesselName.toLowerCase().includes(q) ||
        c.bolNumber.toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q)
    );
  }, [query, containers]);

  const visibleVessels = categoryFilter === 'all' || categoryFilter === 'vessels' ? matchedVessels : [];
  const visiblePorts = categoryFilter === 'all' || categoryFilter === 'ports' ? matchedPorts : [];
  const visibleContainers = categoryFilter === 'all' || categoryFilter === 'containers' ? matchedContainers : [];

  const flattenedResults: FlattenedResult[] = useMemo(() => {
    const list: FlattenedResult[] = [];
    visibleVessels.forEach((item) => list.push({ kind: 'vessel', id: `ves-${item.id}`, item }));
    visiblePorts.forEach((item) => list.push({ kind: 'port', id: `port-${item.code}`, item }));
    visibleContainers.forEach((item) => list.push({ kind: 'container', id: `cont-${item.id}`, item }));
    return list;
  }, [visibleVessels, visiblePorts, visibleContainers]);

  const totalAllCount = matchedVessels.length + matchedPorts.length + matchedContainers.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [query, categoryFilter]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && optionRefs.current[activeIndex]) {
      optionRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen]);

  const handleSelectResult = (res: FlattenedResult) => {
    if (res.kind === 'vessel') {
      onSelectVessel(res.item);
    } else if (res.kind === 'port') {
      onSelectPort(res.item);
    } else if (res.kind === 'container') {
      onSelectContainer(res.item.id);
    }
    setIsOpen(false);
    setQuery('');
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setIsOpen(true);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (flattenedResults.length > 0) {
        setActiveIndex((prev) => (prev + 1) % flattenedResults.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (flattenedResults.length > 0) {
        setActiveIndex((prev) => (prev - 1 + flattenedResults.length) % flattenedResults.length);
      }
    } else if (e.key === 'Enter' && isOpen && flattenedResults[activeIndex]) {
      e.preventDefault();
      handleSelectResult(flattenedResults[activeIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  let runningIndex = 0;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Combobox Input */}
      <div
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${
          isOpen
            ? 'bg-[#050E16] border-[#54D68C] ring-1 ring-[#54D68C]/30 shadow-lg'
            : 'bg-[#0D202D] hover:bg-[#1677A8]/20 border-[#1677A8]/40 hover:border-[#38BDF8]'
        }`}
      >
        <Search className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          id="global-autocomplete-search"
          type="text"
          role="combobox"
          aria-label="Global maritime search for vessels, ports, and containers"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          aria-controls="global-search-dropdown"
          aria-activedescendant={
            isOpen && flattenedResults[activeIndex]
              ? `global-opt-${flattenedResults[activeIndex].id}`
              : undefined
          }
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full bg-transparent text-xs text-white placeholder:text-[#A8B3BA] outline-none font-sans min-w-0"
        />

        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="p-0.5 rounded text-[#A8B3BA] hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        ) : (
          <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.2 rounded bg-[#050E16] border border-[#1677A8]/30 text-[9px] font-mono text-[#A8B3BA] shrink-0">
            ⌘K
          </kbd>
        )}
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div
          id="global-search-dropdown"
          role="listbox"
          aria-label="Global search autocomplete results"
          className="absolute right-0 mt-2 w-[340px] sm:w-[440px] lg:w-[480px] bg-[#07141F] border border-[#1677A8]/50 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl"
        >
          {/* Category Filter Header */}
          <div className="px-3 py-2.5 bg-[#050E16] border-b border-[#1677A8]/30 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 text-[11px] font-mono">
              {(
                [
                  { id: 'all', label: 'All', count: totalAllCount },
                  { id: 'vessels', label: 'Vessels', count: matchedVessels.length },
                  { id: 'ports', label: 'Ports', count: matchedPorts.length },
                  { id: 'containers', label: 'Containers', count: matchedContainers.length },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                    categoryFilter === tab.id
                      ? 'bg-[#1677A8] text-white font-bold'
                      : 'text-[#A8B3BA] hover:text-white hover:bg-[#0D202D]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-[9px] opacity-80">({tab.count})</span>
                </button>
              ))}
            </div>
            <span className="text-[10px] font-mono text-[#A8B3BA]">
              {query.trim() ? 'Live Filter' : 'Quick Access'}
            </span>
          </div>

          {/* Scrollable Categorized Results */}
          <div className="max-h-[380px] overflow-y-auto p-2 space-y-3">
            {flattenedResults.length === 0 ? (
              <div className="py-8 px-4 text-center space-y-2.5 text-xs font-mono">
                <Search className="w-7 h-7 mx-auto text-slate-600" aria-hidden="true" />
                <p className="text-[#A8B3BA]">
                  No vessels, ports, or containers matching &quot;{query}&quot;.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                  <span className="text-[10px] text-slate-500">Try:</span>
                  {['ATLANTIC', 'NLRTM', 'PFL-48291', 'Singapore', 'Reefer'].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setQuery(chip)}
                      className="px-2 py-0.5 rounded bg-[#0D202D] hover:bg-[#1677A8]/30 border border-[#1677A8]/30 text-[#38BDF8] text-[10px] cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* Vessels Group */}
                {visibleVessels.length > 0 && (
                  <div className="space-y-1">
                    <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] font-bold flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Ship className="w-3 h-3" />
                        <span>Vessels ({visibleVessels.length})</span>
                      </span>
                      <span className="text-[9px] text-[#A8B3BA] font-normal">Opens Vessel Radar</span>
                    </div>
                    {visibleVessels.map((v) => {
                      const idx = runningIndex++;
                      const isActive = idx === activeIndex;
                      const resObj: FlattenedResult = { kind: 'vessel', id: `ves-${v.id}`, item: v };
                      return (
                        <button
                          key={v.id}
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          id={`global-opt-ves-${v.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseDown={(e) => e.preventDefault()}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelectResult(resObj)}
                          className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#1677A8]/30 border border-[#54D68C]/50 text-white'
                              : 'border border-transparent text-[#A8B3BA] hover:bg-[#0D202D]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <div
                              className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                                isActive ? 'bg-[#54D68C] text-black' : 'bg-[#050E16] text-[#38BDF8]'
                              }`}
                            >
                              <Ship className="w-3.5 h-3.5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-bold text-white truncate">
                                  {highlightMatch(v.name, query)}
                                </span>
                                <span className="text-[10px] font-mono text-[#A8B3BA]">
                                  {highlightMatch(v.imo, query)}
                                </span>
                                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#54D68C]/15 text-[#54D68C] border border-[#54D68C]/30">
                                  {v.status}
                                </span>
                              </div>
                              <div className="text-[11px] text-[#A8B3BA] truncate mt-0.5">
                                {highlightMatch(v.destination, query)} • ETA {v.eta} • {v.speedKnots} kts
                              </div>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#54D68C]' : 'text-slate-600'}`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Ports Group */}
                {visiblePorts.length > 0 && (
                  <div className="space-y-1">
                    <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[#54D68C] font-bold flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Globe className="w-3 h-3" />
                        <span>Ports &amp; Terminals ({visiblePorts.length})</span>
                      </span>
                      <span className="text-[9px] text-[#A8B3BA] font-normal">Switches Active Port</span>
                    </div>
                    {visiblePorts.map((p) => {
                      const idx = runningIndex++;
                      const isActive = idx === activeIndex;
                      const isCurrentPort = selectedPort.code === p.code;
                      const resObj: FlattenedResult = { kind: 'port', id: `port-${p.code}`, item: p };
                      return (
                        <button
                          key={p.code}
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          id={`global-opt-port-${p.code}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseDown={(e) => e.preventDefault()}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelectResult(resObj)}
                          className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#1677A8]/30 border border-[#54D68C]/50 text-white'
                              : 'border border-transparent text-[#A8B3BA] hover:bg-[#0D202D]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <div
                              className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                                isActive ? 'bg-[#54D68C] text-black' : 'bg-[#050E16] text-[#54D68C]'
                              }`}
                            >
                              <Anchor className="w-3.5 h-3.5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-bold text-white truncate">
                                  {highlightMatch(p.name, query)}
                                </span>
                                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#050E16] text-[#54D68C] border border-[#54D68C]/30">
                                  {highlightMatch(p.code, query)}
                                </span>
                                {isCurrentPort && (
                                  <span className="text-[9px] font-mono text-[#38BDF8] font-bold">
                                    Active
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#A8B3BA] truncate mt-0.5">
                                {highlightMatch(p.region, query)} • {p.activeVesselsCount} Vessels • {p.berthOccupancyPercent}% Berth Load
                              </div>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#54D68C]' : 'text-slate-600'}`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Cargo Containers Group */}
                {visibleContainers.length > 0 && (
                  <div className="space-y-1">
                    <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Boxes className="w-3 h-3" />
                        <span>Cargo Containers ({visibleContainers.length})</span>
                      </span>
                      <span className="text-[9px] text-[#A8B3BA] font-normal">Opens Cargo Tracker</span>
                    </div>
                    {visibleContainers.map((c) => {
                      const idx = runningIndex++;
                      const isActive = idx === activeIndex;
                      const resObj: FlattenedResult = { kind: 'container', id: `cont-${c.id}`, item: c };
                      return (
                        <button
                          key={c.id}
                          ref={(el) => {
                            optionRefs.current[idx] = el;
                          }}
                          id={`global-opt-cont-${c.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseDown={(e) => e.preventDefault()}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => handleSelectResult(resObj)}
                          className={`w-full flex items-center justify-between gap-2 p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#1677A8]/30 border border-[#54D68C]/50 text-white'
                              : 'border border-transparent text-[#A8B3BA] hover:bg-[#0D202D]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <div
                              className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                                isActive ? 'bg-[#54D68C] text-black' : 'bg-[#050E16] text-amber-300'
                              }`}
                            >
                              <Boxes className="w-3.5 h-3.5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-bold font-mono text-white">
                                  {highlightMatch(c.id, query)}
                                </span>
                                <span className="text-[10px] text-slate-300 truncate">
                                  {highlightMatch(c.commodity, query)}
                                </span>
                                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-sky-500/15 text-[#38BDF8] border border-sky-500/30">
                                  {c.status}
                                </span>
                                {c.isReefer && c.temperatureC !== undefined && (
                                  <span className="text-[9px] font-mono inline-flex items-center gap-0.5 text-[#54D68C]">
                                    <Thermometer className="w-2.5 h-2.5" />
                                    {c.temperatureC}°C
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-[#A8B3BA] truncate mt-0.5 flex items-center gap-1">
                                <MapPin className="w-3 h-3 shrink-0 text-[#38BDF8]" />
                                <span>
                                  {highlightMatch(`${c.origin} → ${c.destination}`, query)} • {highlightMatch(c.vesselName, query)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#54D68C]' : 'text-slate-600'}`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer Shortcuts Bar */}
          <div className="px-3 py-2 bg-[#050E16] border-t border-[#1677A8]/20 flex items-center justify-between text-[10px] font-mono text-[#A8B3BA]">
            <div className="flex items-center gap-2.5">
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span>ESC Close</span>
            </div>
            <span className="text-[#54D68C]">
              {flattenedResults.length} match{flattenedResults.length === 1 ? '' : 'es'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
