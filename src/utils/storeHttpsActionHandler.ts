import { AxiosError } from "axios";

export type HandledStoreHttpActionReturn<T> =
  | { success: true; data: T; error: undefined }
  | { success: false; data: undefined; error: unknown };

export function handleStoreHttpActions<T, A>( fn: (...arg: A[]) => Promise<T> ) {
  return async function(...arg: A[]): Promise<HandledStoreHttpActionReturn<T>> {
    try {
      const response = await fn(...arg);
      return { success: true, data: response, error: undefined };
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        return { success: false, data: undefined, error };
      }
      throw error;
    }
  };
}