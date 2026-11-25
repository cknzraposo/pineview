import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { initialJourneyState, journeyReducer, type JourneyAction, type JourneyState } from '../journey';

interface JourneyContextValue {
  state: JourneyState;
  dispatch: Dispatch<JourneyAction>;
}

const JourneyContext = createContext<JourneyContextValue | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(journeyReducer, initialJourneyState);
  return <JourneyContext.Provider value={{ state, dispatch }}>{children}</JourneyContext.Provider>;
}

export function useJourney(): JourneyContextValue {
  const context = useContext(JourneyContext);
  if (!context) throw new Error('Journey state must be read inside JourneyProvider.');
  return context;
}
