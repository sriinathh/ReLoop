// @reloop/company-dashboard â€” Typed Redux selector hook
import { useSelector, type TypedUseSelectorHook } from 'react-redux';
import type { RootState } from '@/store';

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

