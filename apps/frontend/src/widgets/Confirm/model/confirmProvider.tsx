import { createContext, isValidElement, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { ConfirmHandler, ConfirmOptions, registerConfirmHandler } from './confirmService';

type ConfirmContextValue = {
  confirm: ConfirmHandler;
};

type ConfirmState = Required<ConfirmOptions> & {
  open: boolean;
};

const initialState: ConfirmState = {
  open: false,
  title: 'Подтверждение',
  message: 'Подтвердите действие.',
  confirmText: 'Подтвердить',
  cancelText: 'Отмена',
  confirmColor: 'primary',
};

const ConfirmContext = createContext<ConfirmContextValue | null>(null);

type ConfirmProviderProps = {
  children: ReactNode;
};

const isConfirmOptions = (options?: ConfirmOptions | ReactNode): options is ConfirmOptions => {
  if (options == null || typeof options !== 'object' || Array.isArray(options) || isValidElement(options)) {
    return false;
  }

  return (
    'title' in options ||
    'message' in options ||
    'confirmText' in options ||
    'cancelText' in options ||
    'confirmColor' in options
  );
};

const normalizeOptions = (options?: ConfirmOptions | ReactNode): Required<ConfirmOptions> => {
  if (!isConfirmOptions(options)) {
    return {
      title: initialState.title,
      message: options ?? initialState.message,
      confirmText: initialState.confirmText,
      cancelText: initialState.cancelText,
      confirmColor: initialState.confirmColor,
    };
  }

  return {
    title: options?.title ?? initialState.title,
    message: options?.message ?? initialState.message,
    confirmText: options?.confirmText ?? initialState.confirmText,
    cancelText: options?.cancelText ?? initialState.cancelText,
    confirmColor: options?.confirmColor ?? initialState.confirmColor,
  };
};

export const ConfirmProvider = ({ children }: ConfirmProviderProps) => {
  const [state, setState] = useState<ConfirmState>(initialState);
  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const closeConfirm = useCallback((result: boolean) => {
    resolverRef.current?.(result);
    resolverRef.current = null;
    setState(prev => ({
      ...prev,
      open: false,
    }));
  }, []);

  const confirm = useCallback<ConfirmHandler>((options) => {
    resolverRef.current?.(false);

    return new Promise<boolean>(resolve => {
      resolverRef.current = resolve;
      setState({
        open: true,
        ...normalizeOptions(options),
      });
    });
  }, []);

  useEffect(() => {
    registerConfirmHandler(confirm);

    return () => {
      registerConfirmHandler(null);
      resolverRef.current?.(false);
      resolverRef.current = null;
    };
  }, [confirm]);

  const contextValue = useMemo<ConfirmContextValue>(
    () => ({
      confirm,
    }),
    [confirm],
  );

  return (
    <ConfirmContext.Provider value={contextValue}>
      {children}
      <ConfirmDialog
        open={state.open}
        title={state.title}
        message={state.message}
        confirmText={state.confirmText}
        cancelText={state.cancelText}
        confirmColor={state.confirmColor}
        onCancel={() => closeConfirm(false)}
        onConfirm={() => closeConfirm(true)}
      />
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);

  if (!context) {
    throw new Error('useConfirm must be used inside ConfirmProvider');
  }

  return context.confirm;
};
