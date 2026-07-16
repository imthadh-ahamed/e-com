import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UiState {
  isMobileNavOpen: boolean;
  isCartDrawerOpen: boolean;
  isSearchOverlayOpen: boolean;
  isFilterDrawerOpen: boolean;
}

const initialState: UiState = {
  isMobileNavOpen: false,
  isCartDrawerOpen: false,
  isSearchOverlayOpen: false,
  isFilterDrawerOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setMobileNavOpen(state, action: PayloadAction<boolean>) {
      state.isMobileNavOpen = action.payload;
    },
    setCartDrawerOpen(state, action: PayloadAction<boolean>) {
      state.isCartDrawerOpen = action.payload;
    },
    setSearchOverlayOpen(state, action: PayloadAction<boolean>) {
      state.isSearchOverlayOpen = action.payload;
    },
    setFilterDrawerOpen(state, action: PayloadAction<boolean>) {
      state.isFilterDrawerOpen = action.payload;
    },
  },
});

export const {
  setMobileNavOpen,
  setCartDrawerOpen,
  setSearchOverlayOpen,
  setFilterDrawerOpen,
} = uiSlice.actions;
export default uiSlice.reducer;
