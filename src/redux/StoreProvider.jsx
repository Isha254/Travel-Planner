import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hydrateStore } from '@/redux/thunks';
import { selectAppHydrated } from '@/redux/selectors';
import { Loader } from '@/components/common';

/**
 * Bootstraps Redux state from localStorage on first mount.
 */
export default function StoreProvider({ children }) {
  const dispatch = useDispatch();
  const hydrated = useSelector(selectAppHydrated);
  const initRef = useRef(false);

  useEffect(() => {
    if (!initRef.current) {
      initRef.current = true;
      dispatch(hydrateStore());
    }
  }, [dispatch]);

  if (!hydrated) {
    return <Loader size="large" />;
  }

  return children;
}
