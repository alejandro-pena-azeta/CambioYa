import { Check, ChevronDown, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CurrencyOption } from "@/features/currency/types";

interface SearchableCurrencySelectProps {
  label: string;
  value: string;
  options: CurrencyOption[];
  disabled?: boolean;
  isLoading?: boolean;
  isError?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  onChange: (value: string) => void;
}

export function SearchableCurrencySelect({
  label,
  value,
  options,
  disabled = false,
  isLoading = false,
  isError = false,
  placeholder = "Selecciona una moneda",
  searchPlaceholder = "Filtrar por código o nombre",
  onChange,
}: SearchableCurrencySelectProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [filterValue, setFilterValue] = useState("");

  const selectedOption = useMemo(
    () => options.find((option) => option.code === value),
    [options, value],
  );

  const filteredOptions = useMemo(() => {
    const normalizedFilter = filterValue.trim().toLowerCase();

    if (normalizedFilter.length === 0) {
      return options;
    }

    return options.filter((option) => {
      return (
        option.code.toLowerCase().includes(normalizedFilter) ||
        option.name.toLowerCase().includes(normalizedFilter)
      );
    });
  }, [filterValue, options]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    if (isOpen) {
      window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setFilterValue("");
    }
  }, [isOpen]);

  const selectDisabled = disabled || isLoading || isError || options.length === 0;
  const displayValue = selectedOption
    ? `${selectedOption.code} - ${selectedOption.name}`
    : placeholder;

  function handleToggle() {
    if (selectDisabled) {
      return;
    }

    setIsOpen((current) => !current);
  }

  function handleSelect(option: CurrencyOption) {
    onChange(option.code);
    setIsOpen(false);
  }

  return (
    <div ref={rootRef} className="space-y-1">
      <span className="text-sm font-medium text-zinc-700">{label}</span>

      <div className="relative">
        <button
          type="button"
          onClick={handleToggle}
          disabled={selectDisabled}
          className="flex h-10 w-full items-center justify-between gap-3 rounded-md border border-zinc-300 bg-white px-3 text-left text-sm outline-none transition hover:bg-zinc-50 focus:border-[#ff5a5f] focus:ring-2 focus:ring-[#ffe5e6] disabled:cursor-not-allowed disabled:bg-zinc-100"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className={selectedOption ? "truncate text-zinc-900" : "text-zinc-400"}>
            {displayValue}
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
        </button>

        {isOpen ? (
          <div className="absolute z-50 mt-2 w-full rounded-md border border-zinc-200 bg-white shadow-lg">
            <div className="border-b border-zinc-100 p-2">
              <label className="flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-3 py-2">
                <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={filterValue}
                  onChange={(event) => setFilterValue(event.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
                />
              </label>
            </div>

            <div className="max-h-60 overflow-auto py-1">
              {isLoading ? (
                <div className="px-3 py-2 text-sm text-zinc-500">Cargando monedas</div>
              ) : null}

              {isError ? (
                <div className="px-3 py-2 text-sm text-zinc-500">No se pudieron cargar las monedas</div>
              ) : null}

              {!isLoading && !isError && filteredOptions.length === 0 ? (
                <div className="px-3 py-2 text-sm text-zinc-500">Sin resultados</div>
              ) : null}

              {!isLoading &&
                !isError &&
                filteredOptions.map((option) => {
                  const isSelected = option.code === value;

                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => handleSelect(option)}
                      className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm hover:bg-[#fff5f5]"
                      role="option"
                      aria-selected={isSelected}
                    >
                      <span className="min-w-0">
                        <span className="block font-medium text-zinc-950">{option.code}</span>
                        <span className="block truncate text-xs text-zinc-500">{option.name}</span>
                      </span>
                      {isSelected ? <Check className="h-4 w-4 shrink-0 text-[#ff5a5f]" aria-hidden="true" /> : null}
                    </button>
                  );
                })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
