import { useState, useEffect, useRef } from 'react';
import { CACHE_EXPIRY_TIME } from '../utils/constants.js';

export const useFetch = (fetchFn, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const cacheRef = useRef(new Map());

  useEffect(() => {
    if (!fetchFn) return;

    const abortController = new AbortController();
    let isMounted = true;

    const fetchData = async () => {
      const cacheKey = JSON.stringify([fetchFn.toString(), ...dependencies]);
      const cachedData = cacheRef.current.get(cacheKey);

      if (cachedData && Date.now() - cachedData.timestamp < CACHE_EXPIRY_TIME) {
        setData(cachedData.data);
        setLoading(false);
        setError(null);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const result = await fetchFn(abortController.signal);

        if (isMounted && result) {
          setData(result);
          cacheRef.current.set(cacheKey, {
            data: result,
            timestamp: Date.now()
          });
        }
      } catch (err) {
        if (isMounted && err.name !== 'AbortError') {
          setError(err.message || 'An error occurred');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      abortController.abort();
    };
  }, [fetchFn, ...dependencies]);

  return { data, loading, error };
};
