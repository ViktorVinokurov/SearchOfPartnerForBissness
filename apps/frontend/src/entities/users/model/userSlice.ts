import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '@/entities/users/types';
import { RootState } from '@/shared/store';

interface UserState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
};
export const selectIsAuth = (state: RootState) => !!state.user.user?.id;
export const selectCurrentUser = (state: RootState) => state.user.user;
const userSlice = createSlice({
  name: 'user',
  initialState,

  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.error = null;
    },
    clearUser: state => {
      state.user = null;
      state.error = null;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
