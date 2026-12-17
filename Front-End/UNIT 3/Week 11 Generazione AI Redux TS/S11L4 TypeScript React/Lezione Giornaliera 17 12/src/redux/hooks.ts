import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// Hook già tipizzati, nei component saranno usati al posto di useSelector e di useDispatch
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();