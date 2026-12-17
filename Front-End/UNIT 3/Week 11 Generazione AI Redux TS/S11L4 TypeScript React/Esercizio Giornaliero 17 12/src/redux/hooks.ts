import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// Hook gia' tipizzati, nei componenti vanno usati al posto di useSelector e useDispatch
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();