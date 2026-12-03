import { Store, useSelector } from "@tanstack/react-store";
import type { User } from "@/models/User";

type UserState = {
  loggedInUser: User | null;
};

export const userStore = new Store<UserState>({ loggedInUser: null });

export function setLoggedInUser(loggedInUser: User) {
  userStore.setState((state) => ({ ...state, loggedInUser }));
}

export function clearLoggedInUser() {
  userStore.setState((state) => ({ ...state, loggedInUser: null }));
}

export function useLoggedInUser() {
  return useSelector(userStore, (state) => state.loggedInUser);
}
