import { useSearchParams } from 'react-router';
import { parseStatusFilter, type StatusFilterValue } from '../domain/statusFilter';

function parsePage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

export function useTaskListParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = parseStatusFilter(searchParams.get('status'));
  const page = parsePage(searchParams.get('page'));

  function setFilter(value: StatusFilterValue) {
    setSearchParams(current => {
      const next = new URLSearchParams(current);
      if (value === 'All') {
        next.delete('status');
      } else {
        next.set('status', value);
      }
      next.delete('page');
      return next;
    });
  }

  function setPage(value: number) {
    setSearchParams(current => {
      const next = new URLSearchParams(current);
      next.set('page', String(value));
      return next;
    });
  }

  // Wartości i funkcje — jak para z useState, tylko nazwana i z regułami.
  return { filter, page, setFilter, setPage };
}