// @reloop/mobile-app — Typed Redux dispatch hook
import { useDispatch } from 'react-redux';

import type { AppDispatch } from '@/store';

export const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();
